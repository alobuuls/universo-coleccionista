import { Product } from '../../core/product';

export type Row = Product & { date?: string; person?: string; soldAt?: string };

export const realPhotos = (row: Row) => (row.images ?? []).filter((src) => src && !/\.svg($|\?)/i.test(src));

/** Precio como número aunque venga como texto ("24900", "$24.900", "24,900"); 0 si no se entiende. */
export function priceOf(row: Row): number {
  const raw: unknown = row.price;
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0;
  if (typeof raw !== 'string') return 0;
  const text = raw.replace(/[^\d.,-]/g, '');
  const n = /^-?\d{1,3}([.,]\d{3})+$/.test(text) ? Number(text.replace(/[.,]/g, '')) : Number(text.replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

export const finalPrice = (row: Row) =>
  Math.round(priceOf(row) * (1 - Math.min(Math.max(Number(row.sale ?? row.discount ?? 0) || 0, 0), 90) / 100));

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
  rows.map((row) => ({ row, from: priceOf(row), to: roundPrice(priceOf(row)) })).filter((c) => c.from !== c.to);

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
    /** Disponibles sin un precio válido: no suman al valor. */
    unpriced: available.filter((r) => priceOf(r) <= 0).length,
    unpricedNames: available.filter((r) => priceOf(r) <= 0).map((r) => r.name),
    /** Valor de lo disponible a precio de lista (sin descuentos). */
    listValue: available.reduce((t, r) => t + priceOf(r), 0),
    soldValue: sum(sold),
    soldThisMonth: sold.filter((r) => r.soldAt?.startsWith(month)).length,
    withoutPhoto: rows.filter((r) => !realPhotos(r).length).length,
    categories: group('category'),
    collections: group('collection'),
  };
}

// ---------- Ventas por semana, comparativas y reparto ----------

const DAY_MS = 86_400_000;
const iso = (t: Date) => t.toISOString().slice(0, 10);
const utc = (date: string) => new Date(`${date}T00:00:00Z`);

/** Suma (o resta) días a una fecha AAAA-MM-DD. */
export const shift = (date: string, days: number) => iso(new Date(utc(date).getTime() + days * DAY_MS));
/** Día de la semana con lunes = 0. */
export const weekday = (date: string) => (utc(date).getUTCDay() + 6) % 7;
/** Lunes de la semana de esa fecha. */
export const weekStart = (date: string) => shift(date, -weekday(date));

const validDate = (r: Row) => /^\d{4}-\d{2}-\d{2}$/.test(r.soldAt ?? '');

/** Ventas con fecha, agrupadas por día. */
export function salesMap(rows: Row[]) {
  const map = new Map<string, SalesDay>();
  for (const r of rows) {
    if (!r.sold || !validDate(r)) continue;
    const entry = map.get(r.soldAt!) ?? { date: r.soldAt!, count: 0, value: 0 };
    entry.count++;
    entry.value += finalPrice(r);
    map.set(r.soldAt!, entry);
  }
  return map;
}

/** Los `n` días que terminan en `end`, con ceros donde no hubo ventas. */
export function lastDays(map: Map<string, SalesDay>, n: number, end = today()): SalesDay[] {
  return Array.from({ length: n }, (_, i) => {
    const date = shift(end, i - n + 1);
    return map.get(date) ?? { date, count: 0, value: 0 };
  });
}

export interface SalesWeek { start: string; count: number; value: number }

/** Ventas por semana (lunes a domingo) desde la semana de la primera venta hasta la actual. */
export function salesByWeek(rows: Row[], end = today()): SalesWeek[] {
  const map = salesMap(rows);
  if (!map.size) return [];
  const weeks = new Map<string, SalesWeek>();
  for (let w = weekStart([...map.keys()].sort()[0]); w <= weekStart(end); w = shift(w, 7)) weeks.set(w, { start: w, count: 0, value: 0 });
  for (const d of map.values()) {
    const week = weeks.get(weekStart(d.date));
    if (week) { week.count += d.count; week.value += d.value; }
  }
  return [...weeks.values()];
}

/** Acumulado de una serie diaria (para ver cómo va creciendo lo vendido). */
export function cumulative(days: SalesDay[]): SalesDay[] {
  let count = 0, value = 0;
  return days.map((d) => ({ date: d.date, count: (count += d.count), value: (value += d.value) }));
}

export interface Change { count: number; value: number; prevCount: number; prevValue: number; pct: number | null }

/** Hoy, esta semana contra la anterior (hasta el mismo día), promedio por día y venta promedio. */
export function salesSummary(rows: Row[], end = today()) {
  const map = salesMap(rows);
  const total = (from: string, to: string) => {
    let count = 0, value = 0;
    for (let d = from; d <= to; d = shift(d, 1)) { const e = map.get(d); if (e) { count += e.count; value += e.value; } }
    return { count, value };
  };
  const monday = weekStart(end);
  const week = total(monday, end);
  const prev = total(shift(monday, -7), shift(end, -7));
  const day = total(end, end);
  const dayBefore = total(shift(end, -1), shift(end, -1));
  const change = (now: { count: number; value: number }, before: { count: number; value: number }): Change => ({
    ...now, prevCount: before.count, prevValue: before.value,
    pct: before.count ? Math.round(((now.count - before.count) / before.count) * 100) : null,
  });
  const sold = rows.filter((r) => r.sold);
  const first = [...map.keys()].sort()[0];
  const days = first ? Math.max(1, Math.round((utc(end).getTime() - utc(first).getTime()) / DAY_MS) + 1) : 0;
  const dated = [...map.values()].reduce((n, d) => n + d.count, 0);
  const money = sold.reduce((n, r) => n + finalPrice(r), 0);
  return {
    today: change(day, dayBefore),
    week: change(week, prev),
    perDay: days ? dated / days : 0,
    ticket: sold.length ? Math.round(money / sold.length) : 0,
  };
}

export interface Share { name: string; count: number; value: number }

/** Lo vendido repartido por categoría o colección, de más a menos. */
export function soldBy(rows: Row[], key: 'category' | 'collection', empty: string): Share[] {
  const map = new Map<string, Share>();
  for (const r of rows) {
    if (!r.sold) continue;
    const name = r[key] || empty;
    const entry = map.get(name) ?? { name, count: 0, value: 0 };
    entry.count++;
    entry.value += finalPrice(r);
    map.set(name, entry);
  }
  return [...map.values()].sort((a, b) => b.count - a.count || b.value - a.value);
}

/** Todo lo que pasó un día: lo vendido, el dinero y la comparación con el día anterior. */
export function dayReport(rows: Row[], date: string) {
  const sold = (d: string) => rows.filter((r) => r.sold && r.soldAt === d);
  const items = sold(date).sort((a, b) => finalPrice(b) - finalPrice(a) || a.name.localeCompare(b.name, 'es'));
  const value = items.reduce((t, r) => t + finalPrice(r), 0);
  const before = sold(shift(date, -1));
  const beforeValue = before.reduce((t, r) => t + finalPrice(r), 0);
  return {
    date,
    items,
    count: items.length,
    value,
    ticket: items.length ? Math.round(value / items.length) : 0,
    prevCount: before.length,
    prevValue: beforeValue,
    pct: before.length ? Math.round(((items.length - before.length) / before.length) * 100) : null,
    byCollection: soldBy(items, 'collection', 'Sin colección'),
    byCategory: soldBy(items, 'category', 'Sin categoría'),
  };
}
