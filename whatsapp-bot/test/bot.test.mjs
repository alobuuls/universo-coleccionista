import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildCatalog, parseDeadline, search } from '../src/catalog.js';
import { handle, inDeliveryHours } from '../src/brain.js';

const records = [
  { id: 'a1', name: 'Llavero escudo gryffindor (casa)', price: 19900, collection: 'Harry Potter', category: 'Llavero' },
  { id: 'a2', name: 'Llavero escudo gryffindor (casa)', price: 19900, collection: 'Harry Potter', category: 'Llavero' },
  { id: 'b1', name: 'Peluche Stitch', price: 40000, sale: 50, collection: 'Lilo & Stitch', category: 'Peluche' },
  { id: 'c1', name: 'Imán Marvel', price: 8000, collection: 'Marvel', category: 'Imán', sold: true },
];
const config = JSON.parse(readFileSync(new URL('../../public/data/chatbot.json', import.meta.url), 'utf8'));

function setup(aiText = 'respuesta IA', hour = 12) {
  const store = new Map(), sent = [], aiCalls = [];
  const io = {
    siteUrl: 'https://x.test/', owner: '573000000000', humanUrl: 'https://wa.me/573000000000',
    kv: { get: async (k) => (store.has(k) ? JSON.parse(store.get(k)) : null), put: async (k, v) => void store.set(k, v) },
    now: () => new Date(Date.UTC(2026, 11, 19, hour + 5, 0, 0)),
    catalog: async () => buildCatalog(records), config: async () => config,
    ai: async (m) => { aiCalls.push(m); if (aiText instanceof Error) throw aiText; return aiText; },
    send: async (to, text) => void sent.push({ to, text }),
  };
  return { io, sent, store, aiCalls };
}

test('agrupa unidades iguales y calcula stock y precio final', () => {
  const c = buildCatalog(records);
  assert.equal(c.find((p) => p.name === 'Llavero escudo gryffindor').stock, 2);
  assert.equal(c.find((p) => p.name === 'Peluche Stitch').finalPrice, 20000);
  assert.equal(c.find((p) => p.name === 'Imán Marvel').stock, 0);
});

test('busca por colección', () => {
  assert.equal(search(buildCatalog(records), 'tienes cosas de stitch')[0].name, 'Peluche Stitch');
});

test('la IA recibe solo productos relacionados y las políticas', async () => {
  const { io, aiCalls, sent } = setup();
  await handle(io, '573111', 'cuanto vale el peluche de stitch');
  const sys = aiCalls[0][0].content;
  assert.match(sys, /Peluche Stitch \| \$20\.000 \(antes \$40\.000, -50%\) \| quedan 1/);
  assert.doesNotMatch(sys, /Llavero escudo gryffindor \|/);
  assert.match(sys, /no aceptamos devoluciones/i);
  assert.match(sent[0].text, /^respuesta IA/);
});

test('agrega el enlace de cada producto nombrado, aunque la IA no lo ponga', async () => {
  const { io, sent } = setup('Sí, el Peluche Stitch está a $20.000 y queda 1.');
  await handle(io, '573111', 'cuanto vale el peluche de stitch');
  assert.match(sent[0].text, /🔗 Peluche Stitch: https:\/\/x\.test\/producto\/b1/);
});

test('ofertas: siempre deja el enlace de descuentos', async () => {
  const { io, sent } = setup('Tenemos el Peluche Stitch con 50% de descuento.');
  await handle(io, '573111', 'que ofertas tienen');
  assert.match(sent[0].text, /https:\/\/x\.test\/\?descuentos=1/);
  assert.match(sent[0].text, /producto\/b1/);
});

test('no repite un enlace que la IA ya puso', async () => {
  const { io, sent } = setup('Mira: https://x.test/producto/b1');
  await handle(io, '573111', 'peluche stitch');
  assert.equal(sent[0].text.split('producto/b1').length - 1, 1);
});

test('flujo de pedido: avisa sin devoluciones, confirma, notifica al dueño y pide datos', async () => {
  const { io, sent, store } = setup();
  await handle(io, '573111', 'quiero separar 2 llaveros gryffindor');
  assert.match(sent[0].text, /2 x Llavero escudo gryffindor = \$39\.800/);
  assert.match(sent[0].text, /no aceptamos devoluciones/i);
  await handle(io, '573111', 'si');
  assert.match(sent[1].text, /separado/i);
  assert.ok(sent.some((s) => s.to === '573000000000' && /Nuevo pedido/.test(s.text)));
  await handle(io, '573111', 'Chapinero, pago por nequi');
  assert.ok(sent.some((s) => s.to === '573000000000' && /Chapinero/.test(s.text)));
  assert.ok([...store.keys()].some((k) => k.startsWith('o:')));
});

test('no deja separar más de lo que hay ni productos agotados', async () => {
  const { io, sent } = setup();
  await handle(io, '573111', 'quiero separar 9 llaveros gryffindor');
  assert.match(sent[0].text, /2 x Llavero/);
  await handle(io, '573222', 'quiero separar el iman marvel');
  assert.match(sent[1].text, /agotado/i);
});

test('NO cancela el pedido pendiente', async () => {
  const { io, sent, store } = setup();
  await handle(io, '573111', 'quiero separar el peluche stitch');
  await handle(io, '573111', 'no');
  assert.match(sent[1].text, /no separé nada/);
  assert.ok(![...store.keys()].some((k) => k.startsWith('o:')));
});

test('pedido fuera de horario se marca', async () => {
  const { io, sent } = setup('x', 22);
  await handle(io, '573111', 'quiero separar el peluche stitch');
  await handle(io, '573111', 'si');
  assert.ok(sent.some((s) => s.to === '573111' && /fuera del horario/.test(s.text)));
  assert.equal(inDeliveryHours(new Date('2026-12-19T13:00:00Z')), true);
  assert.equal(inDeliveryHours(new Date('2026-12-20T03:30:00Z')), false);
});

test('pide asesor: avisa al dueño y le da su número al cliente', async () => {
  const { io, sent } = setup();
  await handle(io, '573111', 'quiero hablar con un asesor');
  assert.ok(sent.some((s) => s.to === '573111' && /wa\.me\/573000000000/.test(s.text)));
  assert.ok(sent.some((s) => s.to === '573000000000'));
});

test('si la IA falla, responde con el catálogo y avisa al dueño', async () => {
  const { io, sent } = setup(new Error('caída'));
  await handle(io, '573111', 'peluche stitch');
  assert.match(sent.at(-1).text, /Peluche Stitch/);
  assert.ok(sent.some((s) => s.to === '573000000000' && /IA no pudo/.test(s.text)));
});

test('fecha límite de ofertas: parseo en hora de Colombia y sin descuentos al vencer', () => {
  assert.equal(parseDeadline('2026-12-25T12:01').toISOString(), '2026-12-25T17:01:00.000Z');
  assert.equal(parseDeadline(''), null);
  assert.equal(parseDeadline('mañana'), null);
  assert.equal(buildCatalog(records, false).find((p) => p.name === 'Peluche Stitch').finalPrice, 40000);
});
