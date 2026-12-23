// Catálogo: convierte db.json (un registro = una unidad) en productos con stock.

export const normalize = (t) => String(t ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
export const publicName = (name) => String(name ?? '').replace(/\s*\([^()]*\)?/g, '').replace(/\s+/g, ' ').trim();
export const money = (n) => '$' + new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(n);

const percent = (r) => Math.min(Math.max(Number(r.sale ?? r.discount ?? 0) || 0, 0), 90);
const price = (r) => (typeof r.price === 'number' ? r.price : Number(String(r.price ?? '').replace(/[^\d]/g, '')) || 0);

/** Agrupa los registros iguales (mismo nombre público y precio): stock = unidades sin vender. */
/** "2026-12-25T12:01" (hora de Colombia) → Date, o null si está vacío o mal escrito. */
export function parseDeadline(hasta) {
  const t = String(hasta ?? '').trim().replace(' ', 'T');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(t)) return null;
  const d = new Date(`${t}${t.length === 16 ? ':00' : ''}-05:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Con sales=false (la fecha límite ya pasó) ningún producto tiene descuento. */
export function buildCatalog(records, sales = true) {
  const map = new Map();
  for (const r of records) {
    if (!r?.name) continue;
    const name = publicName(r.name);
    const key = `${normalize(name)}|${price(r)}`;
    const item = map.get(key) ?? {
      id: r.id, name, price: price(r), discount: sales ? percent(r) : 0, collection: r.collection ?? null,
      category: r.category ?? '', stock: 0, featured: false,
    };
    if (!r.sold) { item.stock++; if (item.stock === 1) item.id = r.id; }
    item.featured ||= !!r.featured;
    map.set(key, item);
  }
  return [...map.values()].map((p) => ({ ...p, finalPrice: Math.round(p.price * (1 - p.discount / 100)) }));
}

const STOP = new Set(('de del el la los las un una que me mi para con y o en a por favor tienen tiene tienes hay precio precios cuanto cuesta cuestan quiero busco necesito ' +
  'ver dame info informacion sobre algun alguna algo si es esta estan son hola buenas como puedo pueden disponible disponibles quedan stock unidades tienda producto productos lo le al ya mas muy tambien ' +
  'separar apartar reservar comprar llevo pedido unidad unidades').split(' '));
const stem = (w) => (w.length > 4 ? w.replace(/(es|s)$/, '') : w);
export const tokens = (text) => normalize(text).replace(/[^a-z0-9ñ\s]/g, ' ').split(/\s+/)
  .filter((t) => t.length >= 3 && !STOP.has(t) && !/^\d+$/.test(t)).map(stem);

/** Productos que mejor coinciden con el mensaje (primero los disponibles). */
export function search(catalog, text, limit = 6) {
  const ts = tokens(text);
  if (!ts.length) return [];
  return catalog
    .map((p) => {
      const hay = normalize(`${p.name} ${p.collection ?? ''} ${p.category}`);
      const hits = ts.filter((t) => hay.includes(t)).length;
      return { p, score: hits / ts.length + (p.stock > 0 ? 0.05 : 0) };
    })
    .filter((x) => x.score >= 0.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

export function summary(catalog) {
  const by = new Map();
  for (const p of catalog) if (p.stock > 0) by.set(p.collection ?? 'Otros', (by.get(p.collection ?? 'Otros') ?? 0) + p.stock);
  return [...by.entries()].sort((a, b) => b[1] - a[1]).map(([c, n]) => `${c} (${n})`).join(', ');
}

export function describe(p, siteUrl) {
  const offer = p.discount ? ` (antes ${money(p.price)}, -${p.discount}%)` : '';
  const stock = p.stock > 0 ? `quedan ${p.stock}` : 'AGOTADO';
  return `• ${p.name} | ${money(p.finalPrice)}${offer} | ${stock} | ${p.collection ?? p.category} | ${siteUrl}producto/${p.id}`;
}
