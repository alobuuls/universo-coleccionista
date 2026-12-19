import { publicName } from '../../core/catalog.utils';
import { WHATSAPP_BOT } from '../../core/contact';
import { finalPrice, Row } from './admin.utils';

/** Publicar en Instagram desde el panel: API de Instagram con inicio de sesión de Instagram (graph.instagram.com). */
export const HANDLE = 'uc.shop.col';

/** Token de Instagram ("IGAA…") → graph.instagram.com. Token de Facebook ("EAA…") → graph.facebook.com. */
const API_INSTAGRAM = 'https://graph.instagram.com';
const API_FACEBOOK = 'https://graph.facebook.com/v23.0';
export const isFacebookToken = (token: string) => token.startsWith('EAA');
const apiOf = (token: string) => (isFacebookToken(token) ? API_FACEBOOK : API_INSTAGRAM);
const CONNECTION = 'admin-instagram';
const POSTED = 'admin-instagram-publicados';

/** Quita espacios, saltos de línea y comillas que se cuelan al copiar y pegar. */
export const cleanToken = (value: string) => value.replace(/\s+/g, '').replace(/^["'`]+|["'`]+$/g, '');

export class InstagramError extends Error {
  constructor(readonly code: number | null, message: string) {
    super(message);
  }
}

type Fetcher = typeof fetch;

interface ApiFailure {
  error?: { message?: string; code?: number; error_subcode?: number; error_user_msg?: string };
}

export function explain(code?: number, subcode?: number, message?: string) {
  if (code === 190 || code === 102) {
    if (subcode === 463 || subcode === 467 || /expired|session has/i.test(message ?? '')) {
      return 'El token venció (los de prueba duran 1 o 2 horas). Genera uno nuevo en Meta y vuelve a conectarlo.';
    }
    return `Meta no acepta este token${message ? ` (dice: "${message}")` : ''}. Revisa que lo copiaste completo y que es de la app correcta; si dudas, genera uno nuevo.`;
  }
  if (code === 10 || code === 200) return 'El token no tiene permiso para publicar. Debe incluir "instagram_business_content_publish".';
  if (subcode === 2207009) return 'Instagram no acepta la proporción de esa foto (debe estar entre 4:5 y 1,91:1). Prueba con otra.';
  if (subcode === 2207026) return 'Instagram solo acepta fotos en JPG. Prueba con otra foto.';
  if (code === 9004 || subcode === 2207052 || subcode === 2207003) {
    return 'Instagram no pudo descargar la foto. Puede que el sitio de origen no deje usarla o que no sea JPG. Prueba con otra foto.';
  }
  if (code === 4 || code === 17 || subcode === 2207042) return 'Se alcanzó el límite de publicaciones de Instagram. Espera un rato e inténtalo de nuevo.';
  return message ? `Instagram respondió: ${message}` : 'Instagram rechazó la publicación.';
}

async function call<T>(fetcher: Fetcher, method: 'GET' | 'POST', path: string, params: Record<string, string>, token: string): Promise<T> {
  const url = new URL(`${apiOf(token)}${path}`);
  let init: RequestInit;
  if (method === 'GET') {
    for (const [k, v] of Object.entries({ ...params, access_token: token })) url.searchParams.set(k, v);
    init = { cache: 'no-store' };
  } else {
    // Formulario simple: así el navegador no necesita una consulta previa (CORS preflight).
    init = { method, body: new URLSearchParams({ ...params, access_token: token }) };
  }
  let res: Response;
  try {
    res = await fetcher(url, init);
  } catch {
    throw new InstagramError(
      null,
      'No se pudo conectar con Instagram. Revisa tu internet; si sigue igual, el navegador bloqueó la conexión: usa "Copiar texto" y publica a mano.',
    );
  }
  const data = (await res.json().catch(() => ({}))) as T & ApiFailure;
  if (!res.ok || data.error) {
    const e = data.error;
    throw new InstagramError(e?.code ?? res.status, explain(e?.code, e?.error_subcode, e?.error_user_msg ?? e?.message));
  }
  return data;
}

/** Comprueba el token y devuelve la cuenta a la que pertenece. */
export async function whoAmI(token: string, fetcher: Fetcher = fetch, accountId = '') {
  if (isFacebookToken(token)) return facebookAccount(token, fetcher, accountId.trim());
  const me = await call<{ user_id?: string; id?: string; username?: string }>(fetcher, 'GET', '/me', { fields: 'user_id,username' }, token);
  const id = me.user_id ?? me.id;
  if (!id) throw new InstagramError(null, 'Instagram no devolvió la cuenta de este token.');
  return { id: String(id), username: me.username ?? '' };
}

interface IgRef { id: string; username?: string }

/** Token de Facebook: la cuenta de Instagram es la que está vinculada a una Página de Facebook. */
async function facebookAccount(token: string, fetcher: Fetcher, accountId: string) {
  if (accountId) {
    if (!/^\d{6,}$/.test(accountId)) throw new InstagramError(null, 'El ID de la cuenta son solo números (por ejemplo 17841400000000000).');
    // Con el ID escrito a mano solo se comprueba que el token pueda ver esa cuenta.
    const user = await call<{ username?: string }>(fetcher, 'GET', `/${accountId}`, { fields: 'username' }, token);
    return { id: accountId, username: user.username ?? '' };
  }
  const fields = 'instagram_business_account{id,username}';
  const direct = await call<{ instagram_business_account?: IgRef }>(fetcher, 'GET', '/me', { fields }, token).catch((e: unknown) => {
    // Un token de usuario no tiene "instagram_business_account" en /me: se busca en sus Páginas.
    if (e instanceof InstagramError && e.code === 100) return null;
    throw e;
  });
  let found = direct?.instagram_business_account;
  if (!found) {
    const pages = await call<{ data?: { instagram_business_account?: IgRef }[] }>(fetcher, 'GET', '/me/accounts', { fields }, token);
    const all = (pages.data ?? []).map((p) => p.instagram_business_account).filter((a): a is IgRef => !!a);
    found = all.find((a) => a.username === HANDLE) ?? all[0];
  }
  if (!found) found = await grantedAccount(token, fetcher);
  if (!found) {
    throw new InstagramError(
      null,
      'No pude saber cuál es tu cuenta de Instagram con este token (no hay una Página vinculada y Meta no deja leerla del token). Escribe abajo el ID numérico de la cuenta de Instagram y vuelve a conectar.',
    );
  }
  return { id: String(found.id), username: found.username ?? '' };
}

/**
 * Inicio de sesión de Facebook para empresas: el token da acceso a la cuenta de Instagram elegida
 * al autorizar la app (sin pasar por una Página). Su id viene en los permisos "granulares" del token.
 */
async function grantedAccount(token: string, fetcher: Fetcher): Promise<IgRef | undefined> {
  try {
    const info = await call<{ data?: { granular_scopes?: { scope: string; target_ids?: string[] }[] } }>(
      fetcher, 'GET', '/debug_token', { input_token: token }, token,
    );
    const scopes = info.data?.granular_scopes ?? [];
    const id = ['instagram_content_publish', 'instagram_basic'].map((s) => scopes.find((g) => g.scope === s)?.target_ids?.[0]).find(Boolean);
    if (!id) return undefined;
    const user = await call<{ username?: string }>(fetcher, 'GET', `/${id}`, { fields: 'username' }, token).catch(() => ({ username: '' }));
    return { id, username: user.username };
  } catch {
    return undefined;
  }
}

/** El token de larga duración dura 60 días; renovarlo (con más de 24 horas de creado) lo extiende otros 60. */
export async function refreshToken(token: string, fetcher: Fetcher = fetch) {
  if (isFacebookToken(token)) {
    throw new InstagramError(null, 'Los tokens de Facebook (EAA…) no se renuevan desde aquí. Genera uno nuevo en Meta y vuelve a conectarlo.');
  }
  const data = await call<{ access_token: string }>(fetcher, 'GET', '/refresh_access_token', { grant_type: 'ig_refresh_token' }, token);
  return data.access_token;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function ready(fetcher: Fetcher, token: string, container: string, sleep: (ms: number) => Promise<void>) {
  for (let i = 0; i < 20; i++) {
    const { status_code } = await call<{ status_code?: string }>(fetcher, 'GET', `/${container}`, { fields: 'status_code' }, token);
    if (status_code === 'FINISHED' || status_code === 'PUBLISHED') return;
    if (status_code === 'ERROR' || status_code === 'EXPIRED') {
      throw new InstagramError(null, 'Instagram no pudo procesar la foto. Prueba con otra (JPG, con proporción entre 4:5 y 1,91:1).');
    }
    await sleep(2000);
  }
  throw new InstagramError(null, 'Instagram tardó demasiado en procesar la foto. Inténtalo de nuevo en unos minutos.');
}

export interface PublishOptions {
  fetcher?: Fetcher;
  sleep?: (ms: number) => Promise<void>;
  onStep?: (text: string) => void;
}

/** Una foto = post normal; de 2 a 10 = carrusel. Devuelve el enlace de la publicación si Instagram lo entrega. */
export async function publishPhotos(account: { id: string; token: string }, urls: string[], caption: string, opts: PublishOptions = {}) {
  const { fetcher = fetch, sleep = wait, onStep = () => {} } = opts;
  const { id, token } = account;
  if (!urls.length) throw new InstagramError(null, 'Elige al menos una foto.');
  if (urls.length > 10) throw new InstagramError(null, 'Instagram permite hasta 10 fotos por publicación.');
  const bad = urls.find((u) => !/^https:\/\//i.test(u));
  if (bad) throw new InstagramError(null, 'Instagram solo puede usar fotos con una dirección pública https. Esta no lo es: ' + bad.slice(0, 80));

  let container: string;
  if (urls.length === 1) {
    onStep('Enviando la foto a Instagram…');
    ({ id: container } = await call<{ id: string }>(fetcher, 'POST', `/${id}/media`, { image_url: urls[0], caption }, token));
    await ready(fetcher, token, container, sleep);
  } else {
    const children: string[] = [];
    for (const [i, url] of urls.entries()) {
      onStep(`Enviando foto ${i + 1} de ${urls.length}…`);
      const child = await call<{ id: string }>(fetcher, 'POST', `/${id}/media`, { image_url: url, is_carousel_item: 'true' }, token);
      await ready(fetcher, token, child.id, sleep);
      children.push(child.id);
    }
    onStep('Armando el carrusel…');
    ({ id: container } = await call<{ id: string }>(fetcher, 'POST', `/${id}/media`, { media_type: 'CAROUSEL', children: children.join(','), caption }, token));
    await ready(fetcher, token, container, sleep);
  }
  onStep('Publicando…');
  const media = await call<{ id: string }>(fetcher, 'POST', `/${id}/media_publish`, { creation_id: container }, token);
  let url: string | null = null;
  try {
    url = (await call<{ permalink?: string }>(fetcher, 'GET', `/${media.id}`, { fields: 'permalink' }, token)).permalink ?? null;
  } catch { /* ya está publicada; el enlace es un extra */ }
  return { id: media.id, url };
}

/** Dirección de la tienda (la de GitHub Pages); cámbiala si publicas en otro dominio. */
export const SITE_URL = 'https://alobuuls.github.io/universo-coleccionista/';

const money = (n: number) => `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(n)}`;

/** Frase corta según la categoría y la colección (se puede editar en el diálogo). */
export function hookFor(category: string, collection: string | null) {
  const fans = collection ? `Perfecto para los fans de ${collection}.` : 'Un coleccionable único para sumar a tu colección.';
  switch (category) {
    case 'Cajas sorpresa':
      return collection ? `¿Qué personaje de ${collection} te tocará? Ábrela y descúbrelo.` : '¿Qué sorpresa te tocará? Ábrela y descúbrelo.';
    case 'Llavero':
      return collection ? `Lleva a tu favorito de ${collection} contigo a todas partes.` : 'Lleva un detalle único contigo a todas partes.';
    case 'Imán':
      return collection ? `Dale vida a tu nevera con este imán de ${collection}.` : 'Dale vida a tu nevera con mucho color.';
    case 'Peluches':
      return `Suave, tierno y perfecto para abrazar. ${collection ? `Para los fans de ${collection}.` : ''}`.trim();
    case 'Hogar':
      return 'Un detalle con mucha personalidad para tu hogar.';
    case 'Papelería':
      return 'Para estudiar, escribir y organizarte con mucho estilo.';
    case 'Juguetes y juegos':
      return 'Diversión asegurada para grandes y chicos.';
    case 'Tecnología y celular':
      return 'Dale un toque especial a tu tecnología.';
    case 'Ropa y accesorios':
    case 'Joyería y accesorios':
      return 'Un accesorio con estilo para lucir todos los días.';
    case 'Bolsos y estuches':
      return 'Práctico y con estilo para llevar todo contigo.';
    case 'Maquillaje':
      return 'Para lucir tu mejor look.';
    case 'Stickers y pegatinas':
      return 'Decora tus cosas con mucho color.';
    default:
      return fans;
  }
}

const TAGS = [
  '#ucshop', '#ucshopcol', '#uc', '#universocoleccionistashop', '#universocoleccionistashopcolombia',
  '#UniversoColeccionista', '#Coleccionables', '#Regalos', '#Coleccionistas', '#Ofertas',
];
const TAGS_DECEMBER = ['#ofertasnavidad', '#OfertasDiciembre', '#Navidad'];

/**
 * Texto del post. Si el producto está en oferta muestra el precio de antes y el que queda;
 * si no, solo el precio. En diciembre lleva el tono navideño; el resto del año, uno neutro.
 */
export function captionFor(row: Row, now = new Date()) {
  const december = now.getMonth() === 11;
  const price = finalPrice(row);
  const percent = row.sale ?? row.discount ?? 0;
  const priceLine =
    price < row.price
      ? `💥 ¡OFERTA! ANTES: ${money(row.price)} ➜ AHORA: ${money(price)}${percent ? ` (-${Math.round(percent)}%)` : ''} 💥`
      : `💥 PRECIO: ${money(price)} 💥`;
  return [
    december ? '🔥🎄 ¡OFERTAS ESPECIALES DE DICIEMBRE! 🎄🔥' : '🔥 ¡ENCUENTRA TU PRÓXIMO TESORO! 🔥',
    `✨ ${publicName(row.name)} ✨\n🎁 ${hookFor(row.category, row.collection)}\n${priceLine}`,
    december
      ? '🎅 ¡Aprovecha nuestras promociones especiales de diciembre! Es el momento perfecto para darte un gusto o sorprender a alguien especial. 🎁'
      : '🎁 ¡Es el momento perfecto para darte un gusto o sorprender a alguien especial!',
    `🛒 ¡COMPRA AQUÍ! 🔗 ${SITE_URL}producto/${encodeURIComponent(row.id)}\n💬 ¿Quieres más información de este producto? Escríbenos por WhatsApp: ${WHATSAPP_BOT.label} 🔗 https://wa.me/${WHATSAPP_BOT.number}`,
    `🌟 ¡VISITA NUESTRA TIENDA! Descubre muchos más coleccionables y sorpresas: 🔗 ${SITE_URL}`,
    december ? '🎄 ¡Colecciona tus favoritos y aprovecha las ofertas de diciembre! ✨' : '✨ ¡Colecciona tus favoritos! ✨',
    (december ? [...TAGS, ...TAGS_DECEMBER] : TAGS).join(' '),
  ].join('\n\n');
}

/** Instagram solo acepta JPG: avisa si la dirección dice claramente otro formato. */
export const notJpeg = (url: string) => /\.(png|webp|gif|svg|avif)(\?|#|$)/i.test(url);

// ---------- Lo que se guarda en este navegador ----------

export interface Connection {
  token: string;
  id: string;
  username: string;
  /** Cuándo se guardó el token (dura 60 días). */
  savedAt: number;
}

const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string | null) => {
  try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } catch { /* sin almacenamiento */ }
};

export function loadConnection(): Connection | null {
  try {
    const c = JSON.parse(read(CONNECTION) ?? 'null') as Connection | null;
    return c?.token && c.id ? c : null;
  } catch { return null; }
}
export const saveConnection = (c: Connection | null) => write(CONNECTION, c ? JSON.stringify(c) : null);

export type Posted = Record<string, { at: number; url: string | null }>;

export function loadPosted(): Posted {
  try { return (JSON.parse(read(POSTED) ?? '{}') as Posted) ?? {}; } catch { return {}; }
}
export function markPosted(productId: string, url: string | null) {
  write(POSTED, JSON.stringify({ ...loadPosted(), [productId]: { at: Date.now(), url } }));
}
