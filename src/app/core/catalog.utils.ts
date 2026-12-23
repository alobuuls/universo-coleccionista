import { CatalogItem, MAX_IMAGES, PLACEHOLDER, Product } from './product';
import { fold, normalize, queryTokens, textScore, wordScore, wordsOf } from './fuzzy';
import { BY_IMAGE, BY_ID } from './source-links';

export type Sort = 'aleatorio' | 'recientes' | 'precio-asc' | 'precio-desc' | 'nombre';

export interface Filters {
  q: string;
  collection: string;
  categories: string[];
  stores: string[];
  sort: Sort;
  /** Solo productos con descuento. */
  onSale?: boolean;
}

export { normalize };

const BRANDS = ['Miniso', 'Pepe Ganga', 'Ikea'];

/** "Miniso Mall Plaza" y "Miniso Zona T" son la misma tienda: Miniso. */
export const brandOf = (store: string) =>
  BRANDS.find((brand) => normalize(store ?? '').startsWith(normalize(brand))) ?? (store ?? '').trim();

/**
 * Nombre que ve el comprador: sin lo que va entre paréntesis (personaje, modelo, color);
 * en /admin se sigue viendo completo. La misma regla está en scripts/vistas-previas.mjs.
 */
export const publicName = (name: string) => name.replace(/\s*\([^()]*\)?/g, '').replace(/\s+/g, ' ').trim();

/** Sorteo fijo (1 de cada 4) según el id: la etiqueta no cambia al recargar ni entre el home y el detalle. */
const drawn = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 4 === 0;

/** Semilla de la visita: el orden aleatorio cambia al recargar, pero no al filtrar ni al volver atrás. */
export const SESSION_SEED = Math.random();

const randomRank = (id: string, seed: number) => {
  let h = Math.floor(seed * 2 ** 32) >>> 0;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
  return h / 2 ** 32;
};

/**
 * Convierte los registros del db.json en productos de catálogo. Los registros con el mismo
 * nombre y precio son unidades de un solo producto. Máximo 15 imágenes (MAX_IMAGES).
 * Los campos internos (persona, fecha) no pasan a la vista.
 */
/** `sales` en false = terminó la fecha límite de las ofertas: se ignoran los descuentos. */
export function toCatalog(records: (Product & { date?: string })[], sales = true): CatalogItem[] {
  const used = new Set<string>();
  // Más recientes primero.
  const sorted = [...records].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

  const items = sorted.map((record) => {
    const { price, store, category, collection, weight, referenceImage, sourceUrl, sold, featured } = record;
    // Si dos registros traen el mismo id, cada uno necesita el suyo para tener su página.
    let id = record.id;
    for (let n = 2; used.has(id); n++) id = `${record.id}-${n}`;
    used.add(id);

    const discount = sales ? Math.min(Math.max(record.sale ?? record.discount ?? 0, 0), 90) : 0;
    const images = [...new Set((record.images ?? []).filter(Boolean))].slice(0, MAX_IMAGES);
    const own = /^https?:\/\//i.test(sourceUrl ?? '') ? sourceUrl : undefined;
    const [byId, similar] = BY_ID[record.id] ?? [];
    const byImage = BY_IMAGE.find(([part]) => images.some((src) => src.includes(part)))?.[1];
    return {
      id,
      ids: [id],
      stock: sold ? 0 : 1,
      unitStores: sold ? [] : [brandOf(store)].filter(Boolean),
      stores: [brandOf(store)].filter(Boolean),
      name: publicName(record.name),
      price,
      store,
      category,
      collection,
      weight,
      referenceImage,
      sold: !!sold,
      featured: !!featured,
      new: !!record.new,
      sourceUrl: own ?? byId ?? byImage,
      sourceSimilar: !own && (!!similar || !!referenceImage),
      images,
      discount,
      finalPrice: Math.round(price * (1 - discount / 100)),
    };
  });

  // "Destacado" y "Nuevo" se eligen en db.json con "featured": true y "new": true (la fecha no cuenta).
  return groupUnits(items).map((p) => {
    const tag: CatalogItem['tag'] = p.sold
      ? undefined
      : p.featured ? 'Destacado' : p.new ? 'Nuevo' : p.stock === 1 && drawn(p.id) ? 'Última unidad' : undefined;
    return { ...p, tag, images: p.images.length ? p.images : [PLACEHOLDER] };
  });
}

/** Une los registros iguales: se muestra uno, con las fotos de todos y las unidades que quedan. */
function groupUnits(items: CatalogItem[]): CatalogItem[] {
  const groups = new Map<string, CatalogItem[]>();
  for (const item of items) {
    // "Caja sorpresa de harry potter" y "Caja sorpresa harry potter" son el mismo producto.
    const key = `${normalize(item.name).replace(/\bde /g, '')}|${item.finalPrice}`;
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }

  return [...groups.values()].map((group) => {
    const main = group.find((p) => !p.sold) ?? group[0];
    const all = [...new Set([main, ...group].flatMap((p) => p.images))];
    const photos = all.filter((src) => !/\.svg($|\?)/i.test(src));
    const linked = group.find((p) => p.sourceUrl && !p.sourceSimilar) ?? group.find((p) => p.sourceUrl);
    const stock = group.reduce((n, p) => n + p.stock, 0);
    return {
      ...main,
      ids: group.flatMap((p) => p.ids),
      stock,
      unitStores: group.flatMap((p) => p.unitStores),
      stores: [...new Set(group.flatMap((p) => p.stores))],
      sold: stock === 0,
      featured: group.some((p) => p.featured),
      new: group.some((p) => p.new),
      images: (photos.length ? photos : all).slice(0, MAX_IMAGES),
      sourceUrl: linked?.sourceUrl,
      sourceSimilar: linked?.sourceSimilar ?? false,
      referenceImage: group.every((p) => p.referenceImage),
    };
  });
}

export function filterProducts(products: CatalogItem[], f: Filters, seed = SESSION_SEED): CatalogItem[] {
  const tokens = queryTokens(f.q);
  const score = new Map<string, number>();
  const result = products.filter((p) => {
    if (
      p.sold || // los agotados no se muestran
      (f.collection && p.collection !== f.collection) ||
      (f.categories.length && !f.categories.includes(p.category)) ||
      (f.onSale && p.discount <= 0) ||
      (f.stores.length && !p.stores.some((store) => f.stores.includes(store)))
    ) return false;
    if (!tokens.length) return true;
    // Búsqueda tolerante: todas las palabras deben parecerse (tildes, faltas, orden...).
    const s = textScore(tokens, p.name, `${p.collection ?? ''} ${p.category}`);
    score.set(p.id, s);
    return s > 0;
  });

  switch (f.sort) {
    case 'precio-asc':
      return result.sort((a, b) => a.finalPrice - b.finalPrice);
    case 'precio-desc':
      return result.sort((a, b) => b.finalPrice - a.finalPrice);
    case 'nombre':
      return result.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    case 'recientes':
      return result;
    default:
      // Con texto de búsqueda, lo que más se parece va primero; sin texto, aleatorio y sin adelantar destacados.
      return result.sort(
        (a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0) || randomRank(a.id, seed) - randomRank(b.id, seed),
      );
  }
}

/** Cuando no hay resultados: lo que más se parece a lo que se buscaba. */
export function suggest(products: CatalogItem[], f: Filters, limit = 8): CatalogItem[] {
  // Parecido por palabra (con faltas y plurales); si nada coincide del todo, aun así se acerca lo que más se parece.
  const tokens = queryTokens(f.q);
  const score = (p: CatalogItem) => {
    const words = wordsOf(`${p.name} ${p.collection ?? ''} ${p.category}`).map(fold);
    return (
      tokens.reduce((t, token) => t + (Math.max(0, ...words.map((w) => wordScore(token, w))) ? 3 : 0), 0) +
      (f.collection && p.collection === f.collection ? 3 : 0) +
      (f.categories.includes(p.category) ? 2 : 0) +
      (p.stores.some((store) => f.stores.includes(store)) ? 1 : 0) +
      (p.featured ? 0.5 : 0)
    );
  };
  // El orden estable deja primero los más recientes cuando empatan.
  return products.filter((p) => !p.sold).sort((a, b) => score(b) - score(a)).slice(0, limit);
}

/** Valores únicos con sus unidades disponibles (cuentan las repetidas), de más a menos frecuente. */
export function countBy(products: CatalogItem[], key: 'collection' | 'category' | 'stores') {
  const counts = new Map<string, { name: string; count: number; image: string }>();
  for (const p of products) {
    for (const name of [p[key]].flat()) {
      if (!name) continue;
      const entry = counts.get(name) ?? { name, count: 0, image: p.images[0] };
      entry.count += key === 'stores' ? p.unitStores.filter((store) => store === name).length : p.stock;
      counts.set(name, entry);
    }
  }
  // Lo que no tiene unidades disponibles no se lista.
  return [...counts.values()].filter((c) => c.count > 0).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'));
}
