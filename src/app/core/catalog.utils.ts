import { CatalogItem, MAX_IMAGES, PLACEHOLDER, Product } from './product';
import { spreadPhotos } from './duplicate-photos';
import { BY_IMAGE, BY_ID } from './source-links';

export type Sort = 'recientes' | 'precio-asc' | 'precio-desc' | 'nombre';

export interface Filters {
  q: string;
  collection: string;
  category: string;
  sort: Sort;
}

/** Minúsculas y sin tildes, para que "iman" encuentre "Imán". */
export const normalize = (text: string) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

/**
 * Convierte los registros del db.json en productos de catálogo: uno por registro
 * (los repetidos salen repetidos), con máximo 10 imágenes y el descuento aplicado.
 * Los campos internos (persona, fecha) no pasan a la vista.
 */
export function toCatalog(records: (Product & { date?: string })[]): CatalogItem[] {
  const used = new Set<string>();
  // Más recientes primero.
  const sorted = [...records].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

  const items = sorted.map((record) => {
    const { price, store, category, collection, weight, referenceImage, sourceUrl, sold } = record;
    // Si dos registros traen el mismo id, cada uno necesita el suyo para tener su página.
    let id = record.id;
    for (let n = 2; used.has(id); n++) id = `${record.id}-${n}`;
    used.add(id);

    const discount = Math.min(Math.max(record.discount ?? 0, 0), 90);
    const images = [...new Set((record.images ?? []).filter(Boolean))].slice(0, MAX_IMAGES);
    const own = /^https?:\/\//i.test(sourceUrl ?? '') ? sourceUrl : undefined;
    const [byId, similar] = BY_ID[record.id] ?? [];
    const byImage = BY_IMAGE.find(([part]) => images.some((src) => src.includes(part)))?.[1];
    return {
      id,
      name: record.name.replace(/\s*\(\s*\)/g, '').trim(),
      price,
      store,
      category,
      collection,
      weight,
      referenceImage,
      sold: !!sold,
      sourceUrl: own ?? byId ?? byImage,
      sourceSimilar: !own && (!!similar || !!referenceImage),
      images,
      discount,
      finalPrice: Math.round(price * (1 - discount / 100)),
    };
  });

  return spreadPhotos(items).map((p) => (p.images.length ? p : { ...p, images: [PLACEHOLDER] }));
}

export function filterProducts(products: CatalogItem[], f: Filters): CatalogItem[] {
  const words = normalize(f.q).split(/\s+/).filter(Boolean);
  const result = products.filter((p) => {
    const text = normalize(`${p.name} ${p.collection ?? ''} ${p.category}`);
    return (
      (!f.collection || p.collection === f.collection) &&
      (!f.category || p.category === f.category) &&
      words.every((w) => text.includes(w))
    );
  });

  switch (f.sort) {
    case 'precio-asc':
      return result.sort((a, b) => a.finalPrice - b.finalPrice);
    case 'precio-desc':
      return result.sort((a, b) => b.finalPrice - a.finalPrice);
    case 'nombre':
      return result.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    default:
      return result;
  }
}

/** Valores únicos con su cantidad, de más a menos frecuente. */
export function countBy(products: CatalogItem[], key: 'collection' | 'category') {
  const counts = new Map<string, { name: string; count: number; image: string }>();
  for (const p of products) {
    const name = p[key];
    if (name) {
      const entry = counts.get(name) ?? { name, count: 0, image: p.images[0] };
      entry.count++;
      counts.set(name, entry);
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'));
}
