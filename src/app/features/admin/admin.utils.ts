import { Product } from '../../core/product';

export type Row = Product & { date?: string; person?: string; soldAt?: string };

export const realPhotos = (row: Row) => (row.images ?? []).filter((src) => src && !/\.svg($|\?)/i.test(src));

export const finalPrice = (row: Row) =>
  Math.round(row.price * (1 - Math.min(Math.max(row.sale ?? row.discount ?? 0, 0), 90) / 100));

export function nextId(rows: Row[]) {
  const max = rows.reduce((n, r) => Math.max(n, Number(/^seed-(\d+)$/.exec(r.id)?.[1] ?? 0)), 0);
  return `seed-${String(max + 1).padStart(3, '0')}`;
}

/** Un registro por línea, igual que el archivo original. */
export const toFile = (rows: Row[]) => `[\n${rows.map((r) => `  ${JSON.stringify(r)}`).join(',\n')}\n]\n`;

export function stats(rows: Row[], month = new Date().toISOString().slice(0, 7)) {
  const available = rows.filter((r) => !r.sold);
  const sold = rows.filter((r) => r.sold);
  const sum = (list: Row[]) => list.reduce((total, r) => total + finalPrice(r), 0);
  const group = (key: 'category' | 'collection') => {
    const counts = new Map<string, { name: string; available: number; sold: number }>();
    for (const r of rows) {
      const name = r[key] || 'Sin colección';
      const entry = counts.get(name) ?? { name, available: 0, sold: 0 };
      entry[r.sold ? 'sold' : 'available']++;
      counts.set(name, entry);
    }
    return [...counts.values()].sort((a, b) => b.available + b.sold - (a.available + a.sold)).slice(0, 8);
  };
  return {
    total: rows.length,
    available: available.length,
    sold: sold.length,
    availableValue: sum(available),
    soldValue: sum(sold),
    soldThisMonth: sold.filter((r) => r.soldAt?.startsWith(month)).length,
    withoutPhoto: rows.filter((r) => !realPhotos(r).length).length,
    categories: group('category'),
    collections: group('collection'),
  };
}
