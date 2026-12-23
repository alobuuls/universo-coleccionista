import { buildCatalog, parseDeadline } from './catalog.js';
import { handle } from './brain.js';
import { CodeStore, hashCode } from './codes.js';

/** Durable Object: un único lugar (consistente) donde viven los códigos de descuento. */
export class Codes {
  constructor(state) {
    this.store = new CodeStore(state.storage.sql);
  }

  async fetch(request) {
    const { op, hash, hashes, percent, ip, productId, detail } = await request.json();
    switch (op) {
      case 'load': return Response.json(this.store.load(hashes ?? [], Number(percent) || 10));
      case 'check': return Response.json(this.store.check(hash, ip));
      case 'redeem': return Response.json(this.store.redeem(hash, ip, productId, detail));
      case 'lookup': return Response.json(this.store.lookup(hash));
      case 'summary': return Response.json(this.store.summary());
      default: return new Response('?', { status: 400 });
    }
  }
}


const GRAPH = 'https://graph.facebook.com/v23.0';

async function verifySignature(body, header, secret) {
  if (!header || !secret) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  const hex = 'sha256=' + [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return hex.length === header.length && hex.split('').every((c, i) => c === header[i]);
}

async function cached(env, name, url, ttl) {
  const hit = await env.BOT.get(`c:${name}`, 'json');
  if (hit) return hit;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${name}: ${res.status}`);
  const data = await res.json();
  await env.BOT.put(`c:${name}`, JSON.stringify(data), { expirationTtl: ttl });
  return data;
}

function makeIo(env) {
  const site = env.SITE_URL.endsWith('/') ? env.SITE_URL : env.SITE_URL + '/';
  return {
    siteUrl: site,
    owner: env.OWNER_NUMBER,
    humanUrl: env.OWNER_NUMBER ? `https://wa.me/${env.OWNER_NUMBER}` : '',
    kv: env.BOT,
    now: () => new Date(),
    // El catálogo se refresca cada 5 minutos: lo que publiques en la tienda llega solo al bot.
    catalog: async () => {
      const rows = await cached(env, 'db', `${site}data/db.json`, 300);
      // Si la fecha límite de ofertas (data/ofertas.json) ya pasó, los descuentos no cuentan.
      let sales = true;
      try {
        const deadline = parseDeadline((await cached(env, 'ofertas', `${site}data/ofertas.json`, 300))?.hasta);
        if (deadline && Date.now() >= deadline.getTime()) sales = false;
      } catch { /* sin archivo: ofertas sin vencimiento */ }
      return buildCatalog(rows, sales);
    },
    config: async () => {
      const cfg = { envios: '', pagos: '', horario: '', devoluciones: '', ...(await cached(env, 'cfg', `${site}data/chatbot.json`, 300)) };
      // Promo "lleva 3 y el 4.º al 50 %": la enciende el admin (data/ofertas.json) y vence con las ofertas.
      try {
        const o = await cached(env, 'ofertas', `${site}data/ofertas.json`, 300);
        const d = parseDeadline(o?.hasta);
        cfg.combo = !!o?.cuarto && !(d && Date.now() >= d.getTime());
      } catch { cfg.combo = false; }
      return cfg;
    },
    // AI_MODEL admite varios modelos separados por coma. Cada uno tiene un tiempo máximo:
    // Cloudflare corta el trabajo en segundo plano a los ~30 s, así que hay que responder antes.
    ai: async (messages) => {
      const models = (env.AI_MODEL || '@cf/google/gemma-4-26b-a4b-it').split(',').map((m) => m.trim()).filter(Boolean);
      const limits = [14000, 9000];
      const errors = [];
      for (const [i, model] of models.entries()) {
        const name = model.split('/').pop();
        let timer;
        try {
          const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('tardó demasiado')), limits[i] ?? 8000); });
          const out = await Promise.race([env.AI.run(model, { messages, max_tokens: 400, temperature: 0.3 }), timeout]);
          const text = out?.response ?? out?.choices?.[0]?.message?.content ?? out?.result?.response ?? '';
          if (String(text).trim()) return String(text);
          errors.push(`${name}: vacía → ${JSON.stringify(out).slice(0, 200)}`);
        } catch (e) {
          errors.push(`${name}: ${String(e?.message ?? e).slice(0, 200)}`);
        } finally {
          clearTimeout(timer);
        }
      }
      console.error('AI error', errors.join(' | '));
      throw new Error(errors.join(' | '));
    },
    send: async (to, text) => {
      const res = await fetch(`${GRAPH}/${env.PHONE_NUMBER_ID}/messages`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ messaging_product: 'whatsapp', to, type: 'text', text: { body: text, preview_url: true } }),
      });
      if (!res.ok) console.error('WhatsApp send failed', res.status, await res.text());
    },
  };
}

async function process(env, payload) {
  const io = makeIo(env);
  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      for (const msg of change.value?.messages ?? []) {
        if (await env.BOT.get(`m:${msg.id}`)) continue; // Meta reintenta: no responder dos veces
        await env.BOT.put(`m:${msg.id}`, '1', { expirationTtl: 86400 });
        try {
          if (msg.type === 'text') await handle(io, msg.from, msg.text.body);
          else await io.send(msg.from, 'Por ahora solo puedo leer mensajes de texto. Escríbeme lo que buscas o dime "asesor" para hablar con una persona. 💜');
        } catch (e) {
          console.error('handle error', e);
          await io.send(msg.from, 'Tuve un problema técnico. Ya le avisé al dueño y te responde pronto. 💬').catch(() => {});
        }
      }
    }
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Meta verifica el webhook con este GET.
    if (request.method === 'GET' && url.pathname === '/webhook') {
      const ok = url.searchParams.get('hub.mode') === 'subscribe' && url.searchParams.get('hub.verify_token') === env.VERIFY_TOKEN;
      return ok ? new Response(url.searchParams.get('hub.challenge')) : new Response('Forbidden', { status: 403 });
    }

    if (request.method === 'POST' && url.pathname === '/webhook') {
      const body = await request.text();
      if (!(await verifySignature(body, request.headers.get('x-hub-signature-256'), env.APP_SECRET))) return new Response('Bad signature', { status: 401 });
      ctx.waitUntil(process(env, JSON.parse(body)));
      return new Response('ok');
    }


    // ---- Códigos de descuento (los usa la tienda) ----
    const origin = request.headers.get('origin') ?? '';
    const site = new URL(env.SITE_URL).origin;
    const cors = {
      'Access-Control-Allow-Origin': [site, 'http://localhost:4200', 'http://localhost:4300'].includes(origin) ? origin : site,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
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
      const res = await askCodes({ op, hash, ip, productId: data.productId, detail: String(data.detail ?? '') });
      return new Response(res.body, { headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    // Cargar códigos nuevos (solo tú): POST /codigos/cargar con la cabecera x-admin-key
    if (url.pathname === '/codigos/cargar' && request.method === 'POST') {
      if (!env.ADMIN_KEY || request.headers.get('x-admin-key') !== env.ADMIN_KEY) return new Response('Forbidden', { status: 403 });
      const { hashes, percent } = await request.json();
      return askCodes({ op: 'load', hashes, percent });
    }

    // Comprobar un código que te mandó un cliente: /codigos/verificar?clave=TU_ADMIN_KEY&code=UC-XXXX-XXXX
    if (url.pathname === '/codigos/verificar' && env.ADMIN_KEY && url.searchParams.get('clave') === env.ADMIN_KEY) {
      return askCodes({ op: 'lookup', hash: await hashCode(url.searchParams.get('code')) });
    }

    // Cuántos hay, cuántos se usaron y en qué producto: /codigos?clave=TU_ADMIN_KEY
    if (url.pathname === '/codigos' && env.ADMIN_KEY && url.searchParams.get('clave') === env.ADMIN_KEY) {
      return askCodes({ op: 'summary' });
    }

    // Lista de pedidos: /pedidos?clave=TU_ADMIN_KEY
    if (url.pathname === '/pedidos' && env.ADMIN_KEY && url.searchParams.get('clave') === env.ADMIN_KEY) {
      const { keys } = await env.BOT.list({ prefix: 'o:' });
      const orders = await Promise.all(keys.map((k) => env.BOT.get(k.name, 'json')));
      return Response.json(orders.sort((a, b) => (b.at ?? '').localeCompare(a.at ?? '')));
    }

    return new Response('Uc Shop WhatsApp bot');
  },
};
