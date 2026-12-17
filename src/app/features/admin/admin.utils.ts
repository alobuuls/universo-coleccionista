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

/** Hoy en la hora local (toISOString da la fecha UTC: de noche en Colombia ya sería "mañana"). */
export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/**
 * Precio "psicológico": termina en 900.
 * - Si ya termina en 900 no se toca (24.900, 54.900).
 * - Si no, baja al 900 anterior (25.000 → 24.900).
 * - En precios desde 20.000, si queda a 3.000 o menos por encima de un 4.900 o 9.900, baja a ese (51.765 → 49.900).
 */
export function roundPrice(price: number) {
  if (!(price > 900) || price % 1000 === 900) return price;
  const floor900 = price - (((price - 900) % 1000) + 1000) % 1000;
  if (price >= 20000) {
    const anchor = floor900 - (((floor900 - 4900) % 5000) + 5000) % 5000;
    if (price - anchor <= 3000) return anchor;
  }
  return floor900;
}

/** Productos cuyo precio cambiaría al terminar en 900. */
export const planRounding = (rows: Row[]) =>
  rows.map((row) => ({ row, from: row.price, to: roundPrice(row.price) })).filter((c) => c.from !== c.to);

export interface SalesDay { date: string; count: number; value: number }

/** Ventas por día (todos los días entre la primera venta y hoy, incluso los de cero) y por día de la semana. */
export function salesByDay(rows: Row[], end = today()) {
  const sold = rows.filter((r) => r.sold);
  const dated = sold.filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.soldAt ?? ''));
  const weekdays = Array.from({ length: 7 }, () => ({ count: 0, value: 0 })); // lunes = 0
  if (!dated.length) return { days: [] as SalesDay[], best: null as SalesDay | null, withoutDate: sold.length, weekdays };

  const byDate = new Map<string, SalesDay>();
  for (const r of dated) {
    const entry = byDate.get(r.soldAt!) ?? { date: r.soldAt!, count: 0, value: 0 };
    entry.count++;
    entry.value += finalPrice(r);
    byDate.set(r.soldAt!, entry);
    const day = (new Date(`${r.soldAt}T00:00:00Z`).getUTCDay() + 6) % 7;
    weekdays[day].count++;
    weekdays[day].value += finalPrice(r);
  }
  const dates = [...byDate.keys()].sort();
  const last = dates[dates.length - 1] > end ? dates[dates.length - 1] : end;
  const days: SalesDay[] = [];
  for (let t = new Date(`${dates[0]}T00:00:00Z`); t.toISOString().slice(0, 10) <= last; t.setUTCDate(t.getUTCDate() + 1)) {
    const date = t.toISOString().slice(0, 10);
    days.push(byDate.get(date) ?? { date, count: 0, value: 0 });
  }
  const best = days.reduce((a, b) => (b.count > a.count ? b : a));
  return { days, best, withoutDate: sold.length - dated.length, weekdays };
}

export function stats(rows: Row[], month = today().slice(0, 7)) {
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
