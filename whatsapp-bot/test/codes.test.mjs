import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { CodeStore, hashCode, normalizeCode } from '../src/codes.js';

// Adaptador: node:sqlite con la misma forma que el SqlStorage de Cloudflare.
function fakeSql() {
  const db = new DatabaseSync(':memory:');
  return {
    // Como en Cloudflare, exec ejecuta de inmediato y devuelve un cursor con toArray().
    exec(q, ...a) {
      const rows = /^\s*(SELECT|.*RETURNING)/is.test(q) ? db.prepare(q).all(...a) : (db.prepare(q).run(...a), []);
      return { toArray: () => rows };
    },
  };
}
const ip = '1.1.1.1';

test('normaliza mayúsculas, espacios y guiones', async () => {
  assert.equal(normalizeCode(' uc-abcd efgh '), 'UCABCDEFGH');
  assert.equal(await hashCode('UC-ABCD-EFGH'), await hashCode('uc abcd efgh'));
});

test('un código válido se puede canjear una sola vez', async () => {
  const s = new CodeStore(fakeSql());
  const h = await hashCode('UC-AAAA-BBBB');
  assert.equal(s.load([h], 10).added, 1);
  assert.deepEqual(s.check(h, ip), { ok: true, percent: 10 });
  assert.deepEqual(s.redeem(h, ip, 'p1', 'x'), { ok: true, percent: 10 });
  assert.deepEqual(s.redeem(h, ip, 'p2', 'y'), { ok: false, reason: 'usado' });
  assert.deepEqual(s.check(h, ip), { ok: false, reason: 'usado' });
});

test('un código que no existe se rechaza', async () => {
  const s = new CodeStore(fakeSql());
  assert.deepEqual(s.check(await hashCode('UC-NADA-NADA'), ip), { ok: false, reason: 'no-existe' });
  assert.deepEqual(s.redeem(await hashCode('UC-NADA-NADA'), ip, 'p1', ''), { ok: false, reason: 'no-existe' });
});

test('cargar de nuevo no revive un código usado', async () => {
  const s = new CodeStore(fakeSql());
  const h = await hashCode('UC-AAAA-BBBB');
  s.load([h], 10); s.redeem(h, ip, 'p1', '');
  assert.equal(s.load([h], 10).added, 0);
  assert.equal(s.check(h, ip).reason, 'usado');
});

test('bloquea a quien adivina muchos códigos', async () => {
  const s = new CodeStore(fakeSql());
  const real = await hashCode('UC-REAL-CODE'); s.load([real], 10);
  const now = new Date('2026-12-22T15:00:00Z');
  for (let i = 0; i < 30; i++) s.check(`${i}`.padStart(64, '0'), ip, now);
  assert.equal(s.check(real, ip, now).reason, 'demasiados-intentos');
  assert.equal(s.check(real, '2.2.2.2', now).ok, true); // otra persona no se ve afectada
  assert.equal(s.check(real, ip, new Date('2026-12-22T16:05:00Z')).ok, true); // la hora siguiente se libera
});

test('el resumen cuenta usados y disponibles sin mostrar códigos', async () => {
  const s = new CodeStore(fakeSql());
  const [a, b] = [await hashCode('UC-AAAA-1111'), await hashCode('UC-BBBB-2222')];
  s.load([a, b], 15); s.redeem(a, ip, 'p9', 'x');
  const r = s.summary();
  assert.equal(r.total, 2); assert.equal(r.usados, 1); assert.equal(r.disponibles, 1);
  assert.equal(r.canjes[0].product_id, 'p9');
  assert.ok(!JSON.stringify(r).includes(a));
});

test('verificar un código: real, usado y en qué producto', async () => {
  const s = new CodeStore(fakeSql());
  const h = await hashCode('UC-AAAA-1111');
  s.load([h], 10);
  assert.deepEqual(s.lookup(h), { existe: true, descuento: 10, usado: false, canjeado_el: null, producto: null, detalle: null, lote: null, soloAlgunos: false });
  s.redeem(h, ip, 'p7', '');
  const r = s.lookup(h);
  assert.equal(r.usado, true); assert.equal(r.producto, 'p7');
  assert.deepEqual(s.lookup(await hashCode('UC-FAKE-0000')), { existe: false });
});

test('código regalo solo para algunos productos: aplica ahí y en ningún otro', async () => {
  const s = new CodeStore(fakeSql());
  const h = await hashCode('UC-GIFT-0001');
  s.load([h], 100, ['a', 'a-2'], 'Regalo Ana');
  assert.deepEqual(s.check(h, ip), { ok: true, percent: 100, ids: ['a', 'a-2'] });
  assert.equal(s.redeem(h, ip, 'zzz', 'otro', new Date(), ['zzz']).reason, 'otro-producto');
  assert.equal(s.check(h, ip).ok, true); // no se gastó
  assert.deepEqual(s.redeem(h, ip, 'a', 'bien', new Date(), ['a', 'a-2']), { ok: true, percent: 100 });
  assert.equal(s.redeem(h, ip, 'a', 'otra vez', new Date(), ['a']).reason, 'usado');
  const lote = s.summary().lotes[0];
  assert.deepEqual([lote.nombre, lote.percent, lote.total, lote.usados], ['Regalo Ana', 100, 1, 1]);
});

test('una base antigua (sin columnas nuevas) se actualiza sola', async () => {
  const sql = fakeSql();
  sql.exec('CREATE TABLE codes (hash TEXT PRIMARY KEY, percent INTEGER NOT NULL, used_at TEXT, product_id TEXT, detail TEXT)');
  const s = new CodeStore(sql);
  const h = await hashCode('UC-OLD0-0001');
  assert.equal(s.load([h], 10).added, 1);
  assert.deepEqual(s.check(h, ip), { ok: true, percent: 10 });
});

test('el panel lista, edita, borra y recupera códigos', async () => {
  const s = new CodeStore(fakeSql());
  const [a, b, c] = [await hashCode('UC-AAAA-AAAA'), await hashCode('UC-BBBB-BBBB'), await hashCode('UC-CCCC-CCCC')];
  s.load([a], 10); // antiguo: sin código en claro
  s.load([b], 50, ['p1'], 'Lote', ['UC-BBBB-BBBB']);
  s.load([c], 20, null, '', ['UC-CCCC-CCCC']);
  let list = s.list();
  assert.equal(list.length, 3);
  assert.equal(list.find((r) => r.id === a).code, null);
  assert.equal(list.find((r) => r.id === b).code, 'UC-BBBB-BBBB');
  assert.deepEqual(list.find((r) => r.id === b).ids, ['p1']);

  assert.deepEqual(s.update(b, { percent: 100, note: 'Nuevo', ids: [] }), { ok: true });
  assert.deepEqual(s.check(b, ip), { ok: true, percent: 100 }); // ahora vale en todos los productos
  assert.equal(s.list().find((r) => r.id === b).lote, 'Nuevo');

  s.redeem(c, ip, 'x', '');
  assert.equal(s.update(c, { percent: 5 }).reason, 'usado');
  assert.equal(s.remove(c).reason, 'usado');
  assert.deepEqual(s.remove(b), { ok: true });
  assert.equal(s.remove(b).reason, 'no-existe');

  assert.equal(s.adopt([{ hash: a, code: 'UC-AAAA-AAAA' }]).updated, 1);
  assert.equal(s.list().find((r) => r.id === a).code, 'UC-AAAA-AAAA');
});

test('código con tope de precio: solo vale si el precio final es menor al tope', async () => {
  const s = new CodeStore(fakeSql());
  const h = await hashCode('UC-TOPE-0001');
  s.load([h], 50, null, 'Sellos · ana', ['UC-TOPE-0001'], 50000);
  assert.deepEqual(s.check(h, ip), { ok: true, percent: 50, maxPrice: 50000 });
  assert.equal(s.redeem(h, ip, 'a', '', new Date(), ['a'], 50000).reason, 'precio-alto'); // 50.000 no es "menor a"
  assert.equal(s.redeem(h, ip, 'a', '', new Date(), ['a'], 80000).reason, 'precio-alto');
  assert.equal(s.redeem(h, ip, 'a', '', new Date(), ['a'], null).reason, 'precio-alto'); // sin precio confiable no pasa
  assert.equal(s.check(h, ip).ok, true); // los intentos fallidos no lo gastan
  assert.deepEqual(s.update(h, { maxPrice: 100000 }), { ok: true });
  assert.equal(s.redeem(h, ip, 'a', '', new Date(), ['a'], 80000).ok, true);
  assert.equal(s.info([h])[0].usado, true);
  assert.equal(s.info(['x'.repeat(64)])[0].existe, false);
});
