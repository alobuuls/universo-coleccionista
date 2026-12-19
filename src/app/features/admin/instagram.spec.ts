import { WHATSAPP_BOT as WHATSAPP } from '../../core/contact';
import { Row } from './admin.utils';
import { captionFor, cleanToken, hookFor, explain, InstagramError, isFacebookToken, notJpeg, publishPhotos, refreshToken, whoAmI } from './instagram';

type Call = { method: string; url: URL; body: URLSearchParams | null };

function fake(handler: (c: Call) => unknown, calls: Call[] = []) {
  const fetcher = (async (input: URL | string, init?: RequestInit) => {
    const url = new URL(String(input));
    const call: Call = { method: init?.method ?? 'GET', url, body: init?.body instanceof URLSearchParams ? init.body : null };
    calls.push(call);
    const out = handler(call);
    const failed = typeof out === 'object' && out !== null && 'error' in out;
    return new Response(JSON.stringify(out), { status: failed ? 400 : 200 });
  }) as typeof fetch;
  return { fetcher, calls };
}

const account = { id: '17841', token: 'TKN' };
const noWait = async () => {};

describe('instagram', () => {
  const item = (extra: Partial<Row> = {}) =>
    ({ id: 'seed-109', name: 'Llavero grinch 3d (bufanda)', price: 30000, store: 'Miniso', category: 'Llavero', collection: 'Grinch', weight: null, images: [], ...extra }) as Row;
  const dec = new Date(2026, 11, 18);

  it('el texto lleva nombre sin paréntesis, frase, precio, enlace, WhatsApp y hashtags', () => {
    const t = captionFor(item(), dec);
    expect(t).toContain('🔥🎄 ¡OFERTAS ESPECIALES DE DICIEMBRE! 🎄🔥');
    expect(t).toContain('✨ Llavero grinch 3d ✨');
    expect(t).not.toContain('bufanda');
    expect(t).toContain('🎁 Lleva a tu favorito de Grinch contigo a todas partes.');
    expect(t).toContain('https://alobuuls.github.io/universo-coleccionista/producto/seed-109');
    expect(t).toContain(WHATSAPP.label);
    expect(t).toContain(`https://wa.me/${WHATSAPP.number}`);
    expect(t).toContain('#ucshop');
    expect(t).toContain('#OfertasDiciembre');
    expect(t).not.toMatch(/#\S*\./); // un hashtag con punto se corta en el punto
    expect(t.length).toBeLessThan(2200);
  });

  it('sin oferta muestra solo el precio; con oferta, el de antes y el que queda', () => {
    expect(captionFor(item(), dec)).toContain('💥 PRECIO: $30.000 💥');
    expect(captionFor(item(), dec)).not.toContain('ANTES');
    const sale = captionFor(item({ sale: 20 }), dec);
    expect(sale).toContain('💥 ¡OFERTA! ANTES: $30.000 ➜ AHORA: $24.000 (-20%) 💥');
  });

  it('fuera de diciembre usa un tono neutro, sin Navidad', () => {
    const t = captionFor(item(), new Date(2026, 5, 10));
    expect(t).not.toMatch(/DICIEMBRE|Navidad|navidad|🎄/);
    expect(t).toContain('🔥 ¡ENCUENTRA TU PRÓXIMO TESORO! 🔥');
  });

  it('la frase cambia según la categoría', () => {
    expect(hookFor('Cajas sorpresa', 'Marvel')).toContain('Marvel');
    expect(hookFor('Imán', null)).toContain('nevera');
    expect(hookFor('Algo nuevo', 'Naruto')).toBe('Perfecto para los fans de Naruto.');
  });

  it('avisa de formatos que no son JPG', () => {
    expect([notJpeg('https://a.com/x.png'), notJpeg('https://a.com/x.webp?v=1'), notJpeg('https://a.com/x.jpg'), notJpeg('https://a.com/x?id=1')]).toEqual([true, true, false, false]);
  });

  it('publica una foto: contenedor, espera y publicación', async () => {
    const { fetcher, calls } = fake((c) => {
      if (c.url.pathname === '/17841/media') return { id: 'C1' };
      if (c.url.pathname === '/C1') return { status_code: 'FINISHED' };
      if (c.url.pathname === '/17841/media_publish') return { id: 'M1' };
      if (c.url.pathname === '/M1') return { permalink: 'https://www.instagram.com/p/abc/' };
      return { error: { message: 'inesperado', code: 1 } };
    });
    const r = await publishPhotos(account, ['https://x.com/a.jpg'], 'Hola', { fetcher, sleep: noWait });
    expect(r).toEqual({ id: 'M1', url: 'https://www.instagram.com/p/abc/' });
    const first = calls[0];
    expect(first.method).toBe('POST');
    expect(first.body?.get('image_url')).toBe('https://x.com/a.jpg');
    expect(first.body?.get('caption')).toBe('Hola');
    expect(first.body?.get('access_token')).toBe('TKN');
    expect(calls.find((c) => c.url.pathname.endsWith('media_publish'))?.body?.get('creation_id')).toBe('C1');
  });

  it('con varias fotos arma un carrusel', async () => {
    let n = 0;
    const { fetcher, calls } = fake((c) => {
      if (c.url.pathname === '/17841/media') return { id: c.body?.get('media_type') === 'CAROUSEL' ? 'CAR' : `K${++n}` };
      if (c.url.pathname.startsWith('/K') || c.url.pathname === '/CAR') return { status_code: 'FINISHED' };
      if (c.url.pathname.endsWith('media_publish')) return { id: 'M2' };
      return {};
    });
    const r = await publishPhotos(account, ['https://x.com/1.jpg', 'https://x.com/2.jpg'], 'T', { fetcher, sleep: noWait });
    expect(r.id).toBe('M2');
    const children = calls.filter((c) => c.body?.get('is_carousel_item') === 'true');
    expect(children).toHaveLength(2);
    expect(children[0].body?.has('caption')).toBe(false);
    const car = calls.find((c) => c.body?.get('media_type') === 'CAROUSEL');
    expect(car?.body?.get('children')).toBe('K1,K2');
    expect(car?.body?.get('caption')).toBe('T');
  });

  it('espera mientras Instagram procesa y falla si hay error', async () => {
    let polls = 0;
    const slow = fake((c) => {
      if (c.url.pathname.endsWith('/media')) return { id: 'C' };
      if (c.url.pathname === '/C') return { status_code: ++polls < 3 ? 'IN_PROGRESS' : 'FINISHED' };
      return { id: 'M' };
    });
    await publishPhotos(account, ['https://x.com/a.jpg'], '', { fetcher: slow.fetcher, sleep: noWait });
    expect(polls).toBe(3);

    const broken = fake((c) => (c.url.pathname.endsWith('/media') ? { id: 'C' } : { status_code: 'ERROR' }));
    await expect(publishPhotos(account, ['https://x.com/a.jpg'], '', { fetcher: broken.fetcher, sleep: noWait })).rejects.toThrow(/no pudo procesar/);
  });

  it('traduce los errores de Instagram', async () => {
    const { fetcher } = fake(() => ({ error: { message: 'Media download has failed', code: 9004, error_subcode: 2207052 } }));
    await expect(publishPhotos(account, ['https://x.com/a.jpg'], '', { fetcher, sleep: noWait })).rejects.toThrow(/no pudo descargar la foto/);
    expect(explain(190)).toMatch(/no acepta este token/);
    expect(explain(undefined, 2207009)).toMatch(/proporción/);
  });

  it('rechaza fotos sin https público, sin fotos o demasiadas', async () => {
    await expect(publishPhotos(account, ['img/sin-foto.svg'], '')).rejects.toBeInstanceOf(InstagramError);
    await expect(publishPhotos(account, [], '')).rejects.toThrow(/al menos una/);
    await expect(publishPhotos(account, Array(11).fill('https://x.com/a.jpg'), '')).rejects.toThrow(/10 fotos/);
  });

  it('si el navegador bloquea la conexión lo explica', async () => {
    const fetcher = (async () => { throw new TypeError('Failed to fetch'); }) as typeof fetch;
    await expect(whoAmI('T', fetcher)).rejects.toThrow(/Copiar texto/);
  });

  it('whoAmI devuelve id y usuario', async () => {
    const { fetcher } = fake(() => ({ user_id: '123', username: 'uc.shop.col' }));
    expect(await whoAmI('T', fetcher)).toEqual({ id: '123', username: 'uc.shop.col' });
  });

  it('un token de Facebook (EAA…) usa graph.facebook.com y busca la cuenta en sus Páginas', async () => {
    const hosts: string[] = [];
    const { fetcher } = fake((c) => {
      hosts.push(c.url.host);
      if (c.url.pathname.endsWith('/me')) return { error: { message: 'nonexisting field', code: 100 } };
      return { data: [{ instagram_business_account: { id: '1', username: 'otra' } }, { instagram_business_account: { id: '2', username: 'uc.shop.col' } }] };
    });
    expect(isFacebookToken('EAAQS8hV')).toBe(true);
    expect(await whoAmI('EAAQS8hV', fetcher)).toEqual({ id: '2', username: 'uc.shop.col' });
    expect(new Set(hosts)).toEqual(new Set(['graph.facebook.com']));
    await expect(refreshToken('EAAQS8hV', fetcher)).rejects.toThrow(/no se renuevan/);
  });

  it('un token de Página trae la cuenta directo en /me', async () => {
    const { fetcher } = fake(() => ({ instagram_business_account: { id: '9', username: 'uc.shop.col' } }));
    expect(await whoAmI('EAAxyz', fetcher)).toEqual({ id: '9', username: 'uc.shop.col' });
  });

  it('sin cuenta de Instagram vinculada explica qué falta', async () => {
    const { fetcher } = fake((c) => (c.url.pathname.endsWith('/me') ? { id: '5' } : { data: [{}] }));
    await expect(whoAmI('EAAxyz', fetcher)).rejects.toThrow(/ID numérico/);
  });

  it('el mensaje de token inválido incluye lo que dice Meta y el de vencido lo dice claro', () => {
    expect(explain(190, 463, 'Error validating access token: Session has expired')).toMatch(/venció/);
    expect(explain(190, undefined, 'Cannot parse access token')).toMatch(/Cannot parse access token/);
    expect(cleanToken('  "EAAB c\nd"  ')).toBe('EAABcd');
  });

  it('token de Facebook sin Páginas: toma la cuenta de los permisos que dio el usuario al autorizar', async () => {
    const { fetcher } = fake((c) => {
      const path = c.url.pathname.replace('/v23.0', '');
      if (path === '/me' && c.url.searchParams.get('fields')?.startsWith('instagram_business_account')) return { error: { message: 'nonexisting field', code: 100 } };
      if (path === '/me/accounts') return { data: [] };
      if (path === '/debug_token') {
        expect(c.url.searchParams.get('input_token')).toBe('EAAtoken');
        return { data: { granular_scopes: [{ scope: 'ads_management', target_ids: ['x'] }, { scope: 'instagram_content_publish', target_ids: ['1784'] }] } };
      }
      if (path === '/1784') return { username: 'uc.shop.col' };
      return { error: { message: 'inesperado', code: 1 } };
    });
    expect(await whoAmI('EAAtoken', fetcher)).toEqual({ id: '1784', username: 'uc.shop.col' });
  });

  it('con el ID de la cuenta escrito a mano solo comprueba que el token la vea', async () => {
    const { fetcher, calls } = fake((c) => (c.url.pathname.endsWith('/17841400000000000') ? { username: 'uc.shop.col' } : { error: { message: 'no', code: 1 } }));
    expect(await whoAmI('EAAtoken', fetcher, ' 17841400000000000 ')).toEqual({ id: '17841400000000000', username: 'uc.shop.col' });
    expect(calls).toHaveLength(1);
    await expect(whoAmI('EAAtoken', fetcher, 'abc')).rejects.toThrow(/solo números/);
  });
});
