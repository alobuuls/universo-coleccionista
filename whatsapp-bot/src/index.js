import { loyalty } from './loyalty.js';
import { CodeStore, hashCode } from './codes.js';

/** Durable Object: un único lugar (consistente) donde viven los códigos de descuento. */
export class Codes {
  constructor(state) {
    this.store = new CodeStore(state.storage.sql);
  }

  async fetch(request) {
    const { op, hash, hashes, percent, ip, productId, productIds, detail, ids, note, plain, pairs, maxPrice, price } = await request.json();
    switch (op) {
      case 'load': return Response.json(this.store.load(hashes ?? [], Number(percent) || 10, ids, note, plain, maxPrice));
      case 'check': return Response.json(this.store.check(hash, ip));
      case 'redeem': return Response.json(this.store.redeem(hash, ip, productId, detail, new Date(), productIds, price));
      case 'lookup': return Response.json(this.store.lookup(hash));
      case 'info': return Response.json(this.store.info(hashes ?? []));
      case 'list': return Response.json(this.store.list());
      case 'update': return Response.json(this.store.update(hash, { percent, note, ids, maxPrice }));
      case 'remove': return Response.json(this.store.remove(hash));
      case 'adopt': return Response.json(this.store.adopt(pairs ?? []));
      case 'summary': return Response.json(this.store.summary());
      default: return new Response('?', { status: 400 });
    }
  }
}


/** "2026-12-25T12:01" (hora de Colombia) → Date, o null. */
function parseDeadline(hasta) {
  const t = String(hasta ?? '').trim().replace(' ', 'T');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(t)) return null;
  const d = new Date(`${t}${t.length === 16 ? ':00' : ''}-05:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Precio final (con descuento vigente) de un producto, calculado aquí y no por el navegador. */
async function trustedPrice(env, ids) {
  try {
    const get = (name) => fetch(new URL(`data/${name}`, env.SITE_URL), { cf: { cacheTtl: 120 } });
    const [rows, offers] = await Promise.all([get('db.json').then((r) => r.json()), get('ofertas.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}))]);
    const end = parseDeadline(offers?.hasta);
    const sales = !(end && Date.now() >= end.getTime());
    const row = rows.find((r) => ids.includes(r.id)) ?? rows.find((r) => ids.some((id) => id.replace(/-\d+$/, '') === r.id));
    if (!row) return null;
    const d = sales ? Math.min(Math.max(row.sale ?? row.discount ?? 0, 0), 90) : 0;
    return Math.round(row.price * (1 - d / 100));
  } catch { return null; }
}

/** UC-XXXX-XXXX con letras y números fáciles de leer (sin 0/O ni 1/I). */
function newCode() {
  const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const pick = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => abc[b % abc.length]).join('');
  return `UC-${pick(4)}-${pick(4)}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // ---- Códigos de descuento (los usa la tienda) ----
    const origin = request.headers.get('origin') ?? '';
    const site = new URL(env.SITE_URL).origin;
    const cors = {
      'Access-Control-Allow-Origin': [site, 'http://localhost:4200', 'http://localhost:4300'].includes(origin) ? origin : site,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, x-admin-key',
      Vary: 'Origin',
    };
    const codes = () => env.CODES.get(env.CODES.idFromName('codigos'));
    const askCodes = (body) => codes().fetch('https://codes/op', { method: 'POST', body: JSON.stringify(body) });

    if (url.pathname.startsWith('/codigo/')) {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
      let data = {};
      try { data = await request.json(); } catch { /* cuerpo vacío */ }
      const hash = await hashCode(data.code);
      const ip = request.headers.get('cf-connecting-ip') ?? 'desconocida';
      const op = url.pathname === '/codigo/validar' ? 'check' : url.pathname === '/codigo/canjear' ? 'redeem' : '';
      if (!op || !String(data.code ?? '').trim()) return Response.json({ ok: false, reason: 'no-existe' }, { headers: cors });
      const productIds = Array.isArray(data.productIds) ? data.productIds.map(String).slice(0, 50) : [String(data.productId ?? '')];
      const price = op === 'redeem' ? await trustedPrice(env, productIds) : undefined;
      const res = await askCodes({ op, hash, ip, price, productId: data.productId, productIds: Array.isArray(data.productIds) ? data.productIds.slice(0, 50) : undefined, detail: String(data.detail ?? '') });
      return new Response(res.body, { headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    // ---- Fidelización (sellos) ----
    // Clientes: POST /fidelidad/registrar|entrar|abrir. Tú: POST /fidelidad/admin {op, ...} con x-admin-key.
    if (url.pathname.startsWith('/fidelidad/')) {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
      let data = {};
      try { data = await request.json(); } catch { /* cuerpo vacío */ }
      const isAdmin = !!env.ADMIN_KEY && request.headers.get('x-admin-key') === env.ADMIN_KEY;
      // El premio es un código de un solo uso: 50 % (PRIZE_PERCENT) en productos de menos de $50.000 (PRIZE_MAX_PRICE).
      const makeCode = async (u) => {
        const code = newCode();
        await askCodes({
          op: 'load', hashes: [await hashCode(code)], plain: [code],
          percent: Number(env.PRIZE_PERCENT) || 50, maxPrice: Number(env.PRIZE_MAX_PRICE) || 50000, note: `Sellos · ${u.usuario}`,
        });
        return code;
      };
      const codeInfo = async (list) => {
        const hashes = await Promise.all(list.map((c) => hashCode(c)));
        const rows = await (await askCodes({ op: 'info', hashes })).json();
        return Object.fromEntries(list.map((c, i) => [c, rows[i]]));
      };
      const ctx = { kv: env.BOT, goal: env.LOYALTY_GOAL, ip: request.headers.get('cf-connecting-ip') ?? 'desconocida', makeCode, codeInfo };
      const last = url.pathname.split('/').pop();
      const op = url.pathname === '/fidelidad/admin' ? String(data.op ?? '') : ['registrar', 'entrar', 'abrir'].includes(last) ? last : '';
      const { status, body } = await loyalty(op, data, ctx, isAdmin);
      return Response.json(body, { status, headers: cors });
    }

    // Cargar códigos nuevos (solo tú): POST /codigos/cargar con la cabecera x-admin-key
    if (url.pathname === '/codigos/cargar' && request.method === 'POST') {
      if (!env.ADMIN_KEY || request.headers.get('x-admin-key') !== env.ADMIN_KEY) return new Response('Forbidden', { status: 403 });
      const { hashes, percent } = await request.json();
      return askCodes({ op: 'load', hashes, percent });
    }

    // Panel de códigos regalo (solo tú, con x-admin-key): crear lote y ver resumen.
    if (url.pathname === '/codigos/admin') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
      if (!env.ADMIN_KEY || request.headers.get('x-admin-key') !== env.ADMIN_KEY) return new Response('Forbidden', { status: 403, headers: cors });
      let data = {};
      try { data = await request.json(); } catch { /* vacío */ }
      if (data.op === 'resumen') return new Response((await askCodes({ op: 'summary' })).body, { headers: { ...cors, 'Content-Type': 'application/json' } });
      if (data.op === 'crear') {
        const percent = Math.round(Number(data.percent));
        const count = Math.round(Number(data.count));
        if (!(percent >= 1 && percent <= 100) || !(count >= 1 && count <= 200)) return Response.json({ ok: false, reason: 'datos' }, { headers: cors });
        const ids = Array.isArray(data.ids) ? data.ids.map(String).slice(0, 2000) : [];
        const maxPrice = Number(data.maxPrice) > 0 ? Math.round(Number(data.maxPrice)) : null;
        // Un código propio (por ejemplo UC-NAVIDAD) solo si pides uno; si no, se generan al azar.
        const custom = String(data.custom ?? '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24);
        if (data.custom && (count !== 1 || custom.replace(/-/g, '').length < 5)) return Response.json({ ok: false, reason: 'codigo-propio' }, { headers: cors });
        const codes = new Set(custom ? [custom] : []);
        while (codes.size < count) codes.add(newCode());
        const list = [...codes];
        const hashes = await Promise.all(list.map((c) => hashCode(c)));
        const res = await (await askCodes({ op: 'load', hashes, percent, ids, note: data.note, plain: list, maxPrice })).json();
        if (custom && res.added === 0) return Response.json({ ok: false, reason: 'existe' }, { headers: cors });
        return Response.json({ ok: true, codes: list, percent, soloAlgunos: ids.length > 0, ...res }, { headers: cors });
      }
      if (data.op === 'listar') return new Response((await askCodes({ op: 'list' })).body, { headers: { ...cors, 'Content-Type': 'application/json' } });
      if (data.op === 'editar') {
        const ids = Array.isArray(data.ids) ? data.ids.map(String).slice(0, 2000) : undefined;
        return new Response((await askCodes({ op: 'update', hash: String(data.id), percent: data.percent, note: data.note, ids, maxPrice: data.maxPrice === undefined ? undefined : (Number(data.maxPrice) > 0 ? Number(data.maxPrice) : null) })).body, { headers: { ...cors, 'Content-Type': 'application/json' } });
      }
      if (data.op === 'eliminar') return new Response((await askCodes({ op: 'remove', hash: String(data.id) })).body, { headers: { ...cors, 'Content-Type': 'application/json' } });
      if (data.op === 'adoptar') {
        const list = (Array.isArray(data.codes) ? data.codes : []).map(String).slice(0, 2000);
        const pairs = await Promise.all(list.map(async (code) => ({ code: code.trim().toUpperCase(), hash: await hashCode(code) })));
        return new Response((await askCodes({ op: 'adopt', pairs })).body, { headers: { ...cors, 'Content-Type': 'application/json' } });
      }
      return Response.json({ ok: false, reason: 'operacion' }, { headers: cors });
    }

    // Comprobar un código que te mandó un cliente: /codigos/verificar?clave=TU_ADMIN_KEY&code=UC-XXXX-XXXX
    if (url.pathname === '/codigos/verificar' && env.ADMIN_KEY && url.searchParams.get('clave') === env.ADMIN_KEY) {
      return askCodes({ op: 'lookup', hash: await hashCode(url.searchParams.get('code')) });
    }

    // Cuántos hay, cuántos se usaron y en qué producto: /codigos?clave=TU_ADMIN_KEY
    if (url.pathname === '/codigos' && env.ADMIN_KEY && url.searchParams.get('clave') === env.ADMIN_KEY) {
      return askCodes({ op: 'summary' });
    }

    return new Response('Uc Shop: códigos de descuento y sellos');
  },
};
