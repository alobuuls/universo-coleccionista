import { describe, expect, it, vi } from 'vitest';
import { publishDb, toBase64 } from './github';

const json = (status: number, body: unknown = {}) => new Response(JSON.stringify(body), { status });

describe('github', () => {
  it('codifica tildes y emojis', () => {
    expect(atob(toBase64('Añá 😀'))).toBe(String.fromCharCode(...new TextEncoder().encode('Añá 😀')));
  });

  it('publica en gh-pages y luego en la rama principal, con el sha actual', async () => {
    const calls: { url: string; method: string; body?: any }[] = [];
    const fetcher = vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url, method: init?.method ?? 'GET', body: init?.body ? JSON.parse(init.body as string) : undefined });
      if (url.endsWith('/repos/alobuuls/universo-coleccionista')) return json(200, { default_branch: 'main' });
      if (!init?.method) return json(200, { sha: 'abc' });
      return json(200);
    }) as unknown as typeof fetch;
    const r = await publishDb('tok', '[]', fetcher);
    expect(r).toEqual({ pages: true, sourceError: null, sourceBranch: 'main' });
    const puts = calls.filter((c) => c.method === 'PUT');
    expect(puts.map((c) => [c.body.branch, c.url.split('/contents/')[1]])).toEqual([['gh-pages', 'data/db.json'], ['main', 'public/data/db.json']]);
    expect(puts[0].body.sha).toBe('abc');
  });

  it('si falla la rama principal avisa pero gh-pages queda publicado', async () => {
    const fetcher = vi.fn(async (url: string, init?: RequestInit) => {
      if (url.endsWith('/universo-coleccionista')) return json(200, { default_branch: 'main' });
      if (url.includes('contents/public')) return json(403);
      return init?.method ? json(200) : json(404);
    }) as unknown as typeof fetch;
    const r = await publishDb('tok', '[]', fetcher);
    expect(r.pages).toBe(true);
    expect(r.sourceError).toContain('permiso');
  });

  it('un token sin permiso falla antes de tocar nada más', async () => {
    const fetcher = vi.fn(async () => json(401)) as unknown as typeof fetch;
    await expect(publishDb('mal', '[]', fetcher)).rejects.toThrow('no es válido');
  });
});
