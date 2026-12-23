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
  assert.deepEqual(s.lookup(h), { existe: true, descuento: 10, usado: false, canjeado_el: null, producto: null });
  s.redeem(h, ip, 'p7', '');
  const r = s.lookup(h);
  assert.equal(r.usado, true); assert.equal(r.producto, 'p7');
  assert.deepEqual(s.lookup(await hashCode('UC-FAKE-0000')), { existe: false });
});
