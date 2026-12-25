// Fidelización: usuarios, sellos y premios. Los usuarios viven en una sola clave de KV ("loyalty").
// Los clientes se registran ellos mismos (usuario + clave propia) y solo VEN sus sellos y premios.
// La clave se guarda con hash (PBKDF2 + sal); tras entrar se usa un token de sesión.
// Sumar sellos solo lo hace el admin (ADMIN_KEY), que además ve a todos los registrados.
// El premio es un código de descuento de un solo uso que se crea en el almacén de códigos (ver codes.js).

export const GOAL = 7;
/** Cada $25.000 en compras es un sello (lo suma el admin a mano). */
export const STAMP_VALUE = 25000;
const KEY = 'loyalty';
const MAX_FAILS = 20;
const MAX_REGS = 10;
const ITER = 25000;
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const sha = async (t) => hex(await crypto.subtle.digest('SHA-256', enc.encode(t)));
async function hashPass(pass, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: ITER }, key, 256));
}
const newToken = () => hex(crypto.getRandomValues(new Uint8Array(24)));
const tempPass = () => randomId(6);
const validPass = (p) => typeof p === 'string' && p.length >= 6 && p.length <= 80;
/** Lo que se puede mostrar: nunca el hash, la sal ni las sesiones. */
const pub = (u) => { const { hash, salt, sesiones, ...rest } = u; return { ...rest, registrado: !!hash }; };
async function setPass(u, pass) { u.salt = newToken().slice(0, 16); u.hash = await hashPass(pass, u.salt); u.sesiones = []; }
async function startSession(u) { const t = newToken(); u.sesiones = [...(u.sesiones ?? []), { h: await sha(t) }].slice(-5); return t; }

export const slugUser = (s) =>
  String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 30);

const randomId = (bytes) => [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
const load = async (kv) => (await kv.get(KEY, 'json')) ?? { users: {} };
const save = (kv, db) => kv.put(KEY, JSON.stringify(db));

/** Une cada premio con el estado real de su código (usado, %, tope de precio). */
async function withStatus(u, ctx) {
  const info = u.premios.length && ctx.codeInfo ? await ctx.codeInfo(u.premios.map((p) => p.code)) : {};
  return u.premios.map((p) => {
    const i = info[p.code];
    return { id: p.id, code: p.code, at: p.at, percent: i?.percent ?? null, maxPrice: i?.maxPrice ?? null, soloAlgunos: !!i?.ids, usado: !!i?.usado, anulado: i ? !i.existe : false };
  });
}

/** Lo que ve el propio cliente. */
async function view(u, goal, ctx) {
  const premios = await withStatus(u, ctx);
  return {
    usuario: u.usuario, nombre: u.nombre, sellos: u.sellos, meta: goal,
    premios: premios.filter((p) => !p.anulado),
    historial: u.historial.slice(-10).reverse(),
  };
}

const fail = (reason, status = 200) => ({ status, body: { ok: false, reason } });
const ok = (extra = {}) => ({ status: 200, body: { ok: true, ...extra } });

/**
 * ctx: { kv, password, goal, ip, now(), makeCode(user) → string, codeInfo(codes[]) → { [code]: info } }
 * Devuelve { status, body }.
 */
export async function loyalty(op, data, ctx, admin) {
  const goal = Number(ctx.goal) > 0 ? Number(ctx.goal) : GOAL;
  const now = (ctx.now ?? (() => new Date()))().toISOString();

  // Operaciones del cliente: registrarse, entrar (clave o token de sesión) y abrir el regalo.
  if (['registrar', 'entrar', 'abrir'].includes(op)) {
    const ip = ctx.ip ?? '?';
    const rlKey = `rl:fid:${ip}`;
    const fails = Number(await ctx.kv.get(rlKey)) || 0;
    if (fails >= MAX_FAILS) return fail('bloqueado', 429);
    const db = await load(ctx.kv);

    if (op === 'registrar') {
      const regKey = `rl:reg:${ip}`;
      const regs = Number(await ctx.kv.get(regKey)) || 0;
      if (regs >= MAX_REGS) return fail('bloqueado', 429);
      const usuario = slugUser(data.usuario);
      if (usuario.length < 3) return fail('usuario-corto');
      if (!validPass(data.clave)) return fail('clave-corta');
      if (db.users[usuario]) return fail('existe');
      const nombre = String(data.nombre ?? '').trim().slice(0, 60) || usuario;
      const telefono = String(data.telefono ?? '').replace(/\D/g, '').slice(0, 15);
      const u = { usuario, nombre, telefono, sellos: 0, premios: [], historial: [], creadoAt: now };
      await setPass(u, data.clave);
      const token = await startSession(u);
      db.users[usuario] = u;
      await save(ctx.kv, db);
      await ctx.kv.put(regKey, String(regs + 1), { expirationTtl: 3600 });
      return ok({ cliente: await view(u, goal, ctx), token });
    }

    const u = db.users[slugUser(data.usuario)];
    let token = null;
    let good = false;
    if (u?.hash) {
      if (data.token) { const h = await sha(String(data.token)); good = (u.sesiones ?? []).some((x) => x.h === h); }
      else if (typeof data.clave === 'string') good = (await hashPass(data.clave, u.salt)) === u.hash;
    }
    if (!good) {
      await ctx.kv.put(rlKey, String(fails + 1), { expirationTtl: 3600 });
      return fail('datos');
    }
    if (op === 'entrar') {
      if (!data.token) { token = await startSession(u); await save(ctx.kv, db); }
      return ok({ cliente: await view(u, goal, ctx), ...(token ? { token } : {}) });
    }

    // Abrir el regalo: cambia los sellos completos por un código de descuento de un solo uso.
    if (u.sellos < goal) return fail('faltan-sellos');
    const code = await ctx.makeCode(u);
    u.sellos -= goal;
    u.premios.push({ id: randomId(4), code, at: now });
    u.historial.push({ at: now, n: -goal, motivo: 'Abriste tu regalo' });
    await save(ctx.kv, db);
    return ok({ cliente: await view(u, goal, ctx), nuevo: code });
  }

  if (!admin) return fail('prohibido', 403);
  const db = await load(ctx.kv);
  const user = () => db.users[slugUser(data.usuario)];

  switch (op) {
    case 'listar': {
      const usuarios = [];
      for (const u of Object.values(db.users).sort((a, b) => a.nombre.localeCompare(b.nombre))) {
        usuarios.push({ ...pub(u), meta: goal, premios: await withStatus(u, ctx) });
      }
      return ok({ meta: goal, valorSello: STAMP_VALUE, usuarios });
    }

    case 'crear': {
      const usuario = slugUser(data.usuario || data.nombre);
      const nombre = String(data.nombre ?? '').trim().slice(0, 60) || usuario;
      if (usuario.length < 3) return fail('usuario-corto');
      if (db.users[usuario]) return fail('existe');
      const clave = validPass(data.clave) ? data.clave : tempPass();
      const u = { usuario, nombre, telefono: '', sellos: 0, premios: [], historial: [], creadoAt: now };
      await setPass(u, clave);
      db.users[usuario] = u;
      await save(ctx.kv, db);
      return ok({ usuario: { ...pub(u), meta: goal, premios: [] }, clave });
    }

    case 'reiniciar': {
      const u = user();
      if (!u) return fail('no-existe');
      const clave = validPass(data.clave) ? data.clave : tempPass();
      await setPass(u, clave);
      await save(ctx.kv, db);
      return ok({ clave });
    }

    case 'sumar': {
      const u = user();
      if (!u) return fail('no-existe');
      const n = Math.trunc(Number(data.n ?? 1));
      if (!n || Math.abs(n) > 20) return fail('cantidad');
      u.sellos = Math.max(0, u.sellos + n);
      u.historial.push({ at: now, n, motivo: String(data.motivo ?? '').trim().slice(0, 80) || (n > 0 ? 'Compra' : 'Ajuste') });
      u.historial = u.historial.slice(-60);
      await save(ctx.kv, db);
      return ok({ usuario: { ...pub(u), meta: goal, premios: await withStatus(u, ctx) } });
    }

    case 'eliminar': {
      if (!user()) return fail('no-existe');
      delete db.users[slugUser(data.usuario)];
      await save(ctx.kv, db);
      return ok();
    }

    default:
      return fail('operacion');
  }
}
