// Códigos de descuento de un solo uso.
// La lógica va separada del Durable Object para poder probarla sin Cloudflare.
// El Durable Object garantiza que dos personas NO puedan canjear el mismo código a la vez.

/** "uc-abcd efgh" → "UCABCDEFGH": se ignoran mayúsculas, espacios y guiones. */
export const normalizeCode = (code) => String(code ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

/** Los códigos se guardan como huella (SHA-256): ni mirando la base de datos se pueden leer. */
export async function hashCode(code) {
  const bytes = new TextEncoder().encode(normalizeCode(code));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const MAX_FAILS_PER_HOUR = 30;

export class CodeStore {
  /** `sql` es el SqlStorage del Durable Object (o node:sqlite en las pruebas, con la misma forma). */
  constructor(sql) {
    this.sql = sql;
    sql.exec(`CREATE TABLE IF NOT EXISTS codes (
      hash TEXT PRIMARY KEY, percent INTEGER NOT NULL, used_at TEXT, product_id TEXT, detail TEXT)`);
    // Columnas nuevas (códigos regalo): productos permitidos y una etiqueta del lote. Las bases antiguas se actualizan solas.
    const cols = sql.exec('PRAGMA table_info(codes)').toArray().map((c) => c.name);
    if (!cols.includes('ids')) sql.exec('ALTER TABLE codes ADD COLUMN ids TEXT');
    if (!cols.includes('note')) sql.exec('ALTER TABLE codes ADD COLUMN note TEXT');
    // El código en claro solo se guarda en los lotes creados desde el panel, para que puedas verlos y editarlos.
    if (!cols.includes('code')) sql.exec('ALTER TABLE codes ADD COLUMN code TEXT');
    // Precio máximo (ya con descuento) del producto donde vale el código. Null = sin tope.
    if (!cols.includes('max_price')) sql.exec('ALTER TABLE codes ADD COLUMN max_price INTEGER');
    sql.exec(`CREATE TABLE IF NOT EXISTS fails (ip TEXT NOT NULL, hour TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (ip, hour))`);
  }

  all(query, ...args) { return this.sql.exec(query, ...args).toArray(); }

  /** Carga huellas nuevas. No pisa las que ya existen (para no "revivir" un código usado). */
  load(hashes, percent, ids = null, note = '', plain = [], maxPrice = null) {
    const cap = Number(maxPrice) > 0 ? Math.round(Number(maxPrice)) : null;
    const allowed = Array.isArray(ids) && ids.length ? JSON.stringify(ids.map((i) => String(i).slice(0, 80)).slice(0, 2000)) : null;
    const label = String(note ?? '').trim().slice(0, 60) || null;
    let added = 0;
    for (const [i, h] of hashes.entries()) {
      if (!/^[0-9a-f]{64}$/.test(h)) continue;
      const before = this.all('SELECT 1 FROM codes WHERE hash = ?', h).length;
      if (before) continue;
      this.sql.exec('INSERT INTO codes (hash, percent, ids, note, code, max_price) VALUES (?, ?, ?, ?, ?, ?)', h, percent, allowed, label, plain[i] ? String(plain[i]).slice(0, 40) : null, cap);
      added++;
    }
    return { added, total: this.all('SELECT COUNT(*) AS n FROM codes')[0].n };
  }

  tooManyFails(ip, now) {
    const row = this.all('SELECT n FROM fails WHERE ip = ? AND hour = ?', ip, now.toISOString().slice(0, 13))[0];
    return (row?.n ?? 0) >= MAX_FAILS_PER_HOUR;
  }

  recordFail(ip, now) {
    const hour = now.toISOString().slice(0, 13);
    this.sql.exec('INSERT INTO fails (ip, hour, n) VALUES (?, ?, 1) ON CONFLICT(ip, hour) DO UPDATE SET n = n + 1', ip, hour);
    this.sql.exec('DELETE FROM fails WHERE hour < ?', new Date(now.getTime() - 86400000).toISOString().slice(0, 13));
  }

  /** ¿Existe y sigue sin usar? No lo gasta. */
  check(hash, ip, now = new Date()) {
    if (this.tooManyFails(ip, now)) return { ok: false, reason: 'demasiados-intentos' };
    const row = this.all('SELECT percent, used_at, ids, max_price FROM codes WHERE hash = ?', hash)[0];
    if (!row) { this.recordFail(ip, now); return { ok: false, reason: 'no-existe' }; }
    if (row.used_at) return { ok: false, reason: 'usado' };
    // Si el código tiene límites (productos o precio), se devuelven para que la tienda sepa dónde aplica.
    return { ok: true, percent: row.percent, ...(row.ids ? { ids: JSON.parse(row.ids) } : {}), ...(row.max_price ? { maxPrice: row.max_price } : {}) };
  }

  /** Lo gasta. Es una sola instrucción, así que dos intentos a la vez no pueden pasar los dos. */
  redeem(hash, ip, productId, detail, now = new Date(), productIds = null, price = null) {
    if (this.tooManyFails(ip, now)) return { ok: false, reason: 'demasiados-intentos' };
    const limits = this.all('SELECT ids, max_price FROM codes WHERE hash = ? AND used_at IS NULL', hash)[0];
    // `price` es el precio final (con descuento) calculado por el servidor, no el que diga el navegador.
    if (limits?.max_price && (price == null || !(Number(price) < limits.max_price))) return { ok: false, reason: 'precio-alto' };
    const restricted = limits?.ids;
    if (restricted) {
      const allowed = JSON.parse(restricted);
      const mine = Array.isArray(productIds) && productIds.length ? productIds.map(String) : [String(productId ?? '')];
      if (!mine.some((id) => allowed.includes(id))) return { ok: false, reason: 'otro-producto' };
    }
    const rows = this.all(
      'UPDATE codes SET used_at = ?, product_id = ?, detail = ? WHERE hash = ? AND used_at IS NULL RETURNING percent',
      now.toISOString(), String(productId ?? '').slice(0, 80), String(detail ?? '').slice(0, 200), hash,
    );
    if (rows.length) return { ok: true, percent: rows[0].percent };
    const exists = this.all('SELECT 1 FROM codes WHERE hash = ?', hash).length;
    if (!exists) { this.recordFail(ip, now); return { ok: false, reason: 'no-existe' }; }
    return { ok: false, reason: 'usado' };
  }

  /** Para que compruebes un código que te llegó por WhatsApp: ¿es real, cuándo y en qué producto se canjeó? */
  lookup(hash) {
    const row = this.all('SELECT percent, used_at, product_id, detail, note, ids FROM codes WHERE hash = ?', hash)[0];
    if (!row) return { existe: false };
    return { existe: true, descuento: row.percent, usado: !!row.used_at, canjeado_el: row.used_at, producto: row.product_id, detalle: row.detail, lote: row.note, soloAlgunos: !!row.ids };
  }

  /** Todos los códigos, para el panel. `code` es null en los códigos antiguos (solo se conserva su huella). */
  list() {
    return this.all('SELECT hash, code, percent, used_at, product_id, detail, note, ids, max_price FROM codes ORDER BY rowid DESC LIMIT 3000').map((r) => ({
      id: r.hash, code: r.code, percent: r.percent, usado: !!r.used_at, usadoEl: r.used_at, producto: r.product_id, detalle: r.detail,
      lote: r.note, ids: r.ids ? JSON.parse(r.ids) : null, maxPrice: r.max_price ?? null,
    }));
  }

  /** Estado de varios códigos (por huella): para mostrar los premios de cada cliente. */
  info(hashes) {
    return hashes.map((h) => {
      const r = this.all('SELECT percent, used_at, ids, max_price FROM codes WHERE hash = ?', h)[0];
      return { hash: h, existe: !!r, percent: r?.percent ?? 0, usado: !!r?.used_at, ids: r?.ids ? JSON.parse(r.ids) : null, maxPrice: r?.max_price ?? null };
    });
  }

  /** Cambia % / lote / productos de un código que aún no se ha usado. `ids`: undefined = no tocar, [] = todos los productos. */
  update(hash, { percent, note, ids, maxPrice }) {
    const row = this.all('SELECT used_at FROM codes WHERE hash = ?', hash)[0];
    if (!row) return { ok: false, reason: 'no-existe' };
    if (row.used_at) return { ok: false, reason: 'usado' };
    if (percent !== undefined) this.sql.exec('UPDATE codes SET percent = ? WHERE hash = ?', Math.min(100, Math.max(1, Math.round(Number(percent) || 1))), hash);
    if (note !== undefined) this.sql.exec('UPDATE codes SET note = ? WHERE hash = ?', String(note ?? '').trim().slice(0, 60) || null, hash);
    if (maxPrice !== undefined) this.sql.exec('UPDATE codes SET max_price = ? WHERE hash = ?', Number(maxPrice) > 0 ? Math.round(Number(maxPrice)) : null, hash);
    if (ids !== undefined) this.sql.exec('UPDATE codes SET ids = ? WHERE hash = ?', ids?.length ? JSON.stringify(ids.map((i) => String(i).slice(0, 80)).slice(0, 2000)) : null, hash);
    return { ok: true };
  }

  /** Borra un código sin usar (los usados se conservan como historial). */
  remove(hash) {
    const rows = this.all('DELETE FROM codes WHERE hash = ? AND used_at IS NULL RETURNING hash', hash);
    if (rows.length) return { ok: true };
    return this.all('SELECT 1 FROM codes WHERE hash = ?', hash).length ? { ok: false, reason: 'usado' } : { ok: false, reason: 'no-existe' };
  }

  /** Para los códigos antiguos: si pegas el código original, se guarda en claro y ya lo puedes ver en el panel. */
  adopt(pairs) {
    let updated = 0;
    for (const { hash, code } of pairs) updated += this.all('UPDATE codes SET code = ? WHERE hash = ? AND code IS NULL RETURNING hash', String(code).slice(0, 40), hash).length;
    return { ok: true, updated };
  }

  /** Resumen para ti (sin mostrar los códigos). */
  summary() {
    const total = this.all('SELECT COUNT(*) AS n FROM codes')[0].n;
    const used = this.all('SELECT product_id, used_at, percent FROM codes WHERE used_at IS NOT NULL ORDER BY used_at DESC');
    const lotes = this.all(`SELECT COALESCE(note, 'Sin nombre') AS nombre, percent, ids IS NOT NULL AS restringido, COUNT(*) AS total,
      SUM(CASE WHEN used_at IS NULL THEN 0 ELSE 1 END) AS usados FROM codes GROUP BY note, percent, ids IS NOT NULL ORDER BY MAX(rowid) DESC`);
    return { total, usados: used.length, disponibles: total - used.length, canjes: used, lotes };
  }
}
