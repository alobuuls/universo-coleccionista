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
    sql.exec(`CREATE TABLE IF NOT EXISTS fails (ip TEXT NOT NULL, hour TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (ip, hour))`);
  }

  all(query, ...args) { return this.sql.exec(query, ...args).toArray(); }

  /** Carga huellas nuevas. No pisa las que ya existen (para no "revivir" un código usado). */
  load(hashes, percent) {
    let added = 0;
    for (const h of hashes) {
      if (!/^[0-9a-f]{64}$/.test(h)) continue;
      const before = this.all('SELECT 1 FROM codes WHERE hash = ?', h).length;
      if (before) continue;
      this.sql.exec('INSERT INTO codes (hash, percent) VALUES (?, ?)', h, percent);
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
    const row = this.all('SELECT percent, used_at FROM codes WHERE hash = ?', hash)[0];
    if (!row) { this.recordFail(ip, now); return { ok: false, reason: 'no-existe' }; }
    if (row.used_at) return { ok: false, reason: 'usado' };
    return { ok: true, percent: row.percent };
  }

  /** Lo gasta. Es una sola instrucción, así que dos intentos a la vez no pueden pasar los dos. */
  redeem(hash, ip, productId, detail, now = new Date()) {
    if (this.tooManyFails(ip, now)) return { ok: false, reason: 'demasiados-intentos' };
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
    const row = this.all('SELECT percent, used_at, product_id FROM codes WHERE hash = ?', hash)[0];
    if (!row) return { existe: false };
    return { existe: true, descuento: row.percent, usado: !!row.used_at, canjeado_el: row.used_at, producto: row.product_id };
  }

  /** Resumen para ti (sin mostrar los códigos). */
  summary() {
    const total = this.all('SELECT COUNT(*) AS n FROM codes')[0].n;
    const used = this.all('SELECT product_id, used_at, percent FROM codes WHERE used_at IS NOT NULL ORDER BY used_at DESC');
    return { total, usados: used.length, disponibles: total - used.length, canjes: used };
  }
}
