/** Publicación del db.json desde el panel: escribe el archivo en el repositorio con la API de GitHub. */
export const REPO = { owner: 'alobuuls', name: 'universo-coleccionista', pagesBranch: 'gh-pages' };

const API = 'https://api.github.com';

export class GithubError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

type Fetcher = typeof fetch;

const headers = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
});

export function toBase64(text: string) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

export function explain(status: number) {
  if (status === 401) return 'El token no es válido o venció. Crea uno nuevo y vuelve a conectarlo.';
  if (status === 403 || status === 404) return 'El token no tiene permiso para escribir en este repositorio (necesita "Contents: Read and write"), o la rama está protegida y no deja guardar directo.';
  if (status === 409 || status === 422) return 'GitHub rechazó el cambio porque el archivo cambió a la vez. Vuelve a intentarlo.';
  return `GitHub respondió con error ${status}.`;
}

/** Escribe un archivo en una rama; si el archivo cambió mientras tanto, lo intenta una vez más. */
export async function putFile(token: string, branch: string, path: string, content: string, message: string, fetcher: Fetcher = fetch) {
  const url = `${API}/repos/${REPO.owner}/${REPO.name}/contents/${path}`;
  for (let attempt = 0; ; attempt++) {
    const current = await fetcher(`${url}?ref=${encodeURIComponent(branch)}`, { headers: headers(token), cache: 'no-store' });
    if (!current.ok && current.status !== 404) throw new GithubError(current.status, explain(current.status));
    const sha: string | undefined = current.ok ? ((await current.json()) as { sha?: string }).sha : undefined;
    const res = await fetcher(url, {
      method: 'PUT',
      headers: { ...headers(token), 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, content: toBase64(content), branch, ...(sha ? { sha } : {}) }),
    });
    if (res.ok) return;
    if (attempt === 0 && (res.status === 409 || res.status === 422)) continue;
    throw new GithubError(res.status, explain(res.status));
  }
}

export interface PublishResult {
  /** La tienda publicada (gh-pages) ya tiene el archivo nuevo. */
  pages: true;
  /** Texto de error si no se pudo guardar también en el código fuente (rama principal). */
  sourceError: string | null;
  /** Rama principal donde se guardó (por ejemplo "main"), si se pudo. */
  sourceBranch: string | null;
}

/**
 * 1) gh-pages: es lo que ven los clientes (se actualiza en 1-2 minutos).
 * 2) rama principal: para que el próximo "build:pages" no vuelva a publicar un db.json viejo.
 */
export async function publishDb(token: string, file: string, fetcher: Fetcher = fetch): Promise<PublishResult> {
  return publishData(token, 'db.json', file, 'Actualiza db.json desde el panel admin', fetcher);
}

/** Igual que publishDb pero para cualquier archivo de la carpeta data (por ejemplo ofertas.json). */
export async function publishData(token: string, name: string, file: string, message: string, fetcher: Fetcher = fetch): Promise<PublishResult> {
  await putFile(token, REPO.pagesBranch, `data/${name}`, file, message, fetcher);
  try {
    const repo = await fetcher(`${API}/repos/${REPO.owner}/${REPO.name}`, { headers: headers(token), cache: 'no-store' });
    if (!repo.ok) throw new GithubError(repo.status, explain(repo.status));
    const { default_branch } = (await repo.json()) as { default_branch: string };
    await putFile(token, default_branch, `public/data/${name}`, file, message, fetcher);
    return { pages: true, sourceError: null, sourceBranch: default_branch };
  } catch (e) {
    return { pages: true, sourceError: e instanceof Error ? e.message : 'No se pudo guardar en la rama principal.', sourceBranch: null };
  }
}
