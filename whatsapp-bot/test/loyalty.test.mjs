import test from 'node:test';
import assert from 'node:assert/strict';
import { loyalty, slugUser } from '../src/loyalty.js';

const mem = () => { const m = new Map(); return { get: async (k) => (m.has(k) ? JSON.parse(m.get(k)) : null), put: async (k, v) => void m.set(k, v) }; };
const ctx = (kv, eligible) => ({ kv, goal: '5', ip: '1.1.1.1', eligible });
const login = { usuario: 'ana', clave: 'secreto1' };

test('crea usuarios, suma sellos y los clientes solo entran con la clave', async () => {
  const kv = mem(), c = ctx(kv);
  assert.equal(slugUser('María José'), 'mariajose');
  assert.equal((await loyalty('crear', { nombre: 'María', usuario: 'Maria', clave: 'secreto1' }, c, true)).body.ok, true);
  assert.equal((await loyalty('crear', { usuario: 'maria' }, c, true)).body.reason, 'existe');
  assert.equal((await loyalty('sumar', { usuario: 'maria', n: 2, motivo: 'Compra' }, c, true)).body.usuario.sellos, 2);
  assert.equal((await loyalty('sumar', { usuario: 'maria' }, c, false)).status, 403);
  assert.equal((await loyalty('entrar', { usuario: 'maria', clave: 'mal' }, c, false)).body.reason, 'datos');
  const ok = (await loyalty('entrar', { usuario: 'MARIA', clave: 'secreto1' }, c, false)).body;
  assert.equal(ok.cliente.sellos, 2);
  assert.equal(ok.cliente.meta, 5);
});

test('abrir el regalo: pide los sellos de la meta y crea un código de un solo uso', async () => {
  const kv = mem(); const made = [];
  const c = { ...ctx(kv), goal: '7', makeCode: async (u) => { made.push(u.usuario); return 'UC-TEST-0001'; }, codeInfo: async (l) => Object.fromEntries(l.map((x) => [x, { existe: true, percent: 50, maxPrice: 50000, usado: false, ids: null }])) };
  await loyalty('crear', { usuario: 'ana', clave: 'secreto1' }, c, true);
  await loyalty('sumar', { usuario: 'ana', n: 6 }, c, true);
  assert.equal((await loyalty('abrir', login, c, false)).body.reason, 'faltan-sellos');
  await loyalty('sumar', { usuario: 'ana', n: 2 }, c, true);
  const r = (await loyalty('abrir', login, c, false)).body;
  assert.equal(r.nuevo, 'UC-TEST-0001');
  assert.deepEqual(made, ['ana']);
  assert.equal(r.cliente.sellos, 1);
  assert.deepEqual([r.cliente.premios[0].code, r.cliente.premios[0].percent, r.cliente.premios[0].maxPrice, r.cliente.premios[0].usado], ['UC-TEST-0001', 50, 50000, false]);
  // El admin ve lo mismo en la lista de clientes.
  const adm = (await loyalty('listar', {}, c, true)).body;
  assert.equal(adm.usuarios[0].premios[0].code, 'UC-TEST-0001');
  assert.equal(adm.meta, 7);
});

test('un código usado o borrado por el admin se refleja en los premios del cliente', async () => {
  const kv = mem(); let state = { existe: true, percent: 50, maxPrice: 50000, usado: true, ids: null };
  const c = { ...ctx(kv), goal: '1', makeCode: async () => 'UC-TEST-0002', codeInfo: async (l) => Object.fromEntries(l.map((x) => [x, state])) };
  await loyalty('crear', { usuario: 'ana', clave: 'secreto1' }, c, true);
  await loyalty('sumar', { usuario: 'ana', n: 1 }, c, true);
  await loyalty('abrir', login, c, false);
  assert.equal((await loyalty('entrar', login, c, false)).body.cliente.premios[0].usado, true);
  state = { existe: false, percent: 0, usado: false, ids: null, maxPrice: null };
  assert.equal((await loyalty('entrar', login, c, false)).body.cliente.premios.length, 0);
});

test('bloquea tras muchos intentos fallidos y no resta por debajo de cero', async () => {
  const kv = mem(), c = ctx(kv);
  await loyalty('crear', { usuario: 'luis' }, c, true);
  for (let i = 0; i < 20; i++) await loyalty('entrar', { usuario: 'luis', clave: 'x' }, c, false);
  assert.equal((await loyalty('entrar', { usuario: 'luis', clave: 'uc.shop.col' }, c, false)).status, 429);
  const kv2 = mem(), c2 = ctx(kv2);
  await loyalty('crear', { usuario: 'pedro' }, c2, true);
  assert.equal((await loyalty('sumar', { usuario: 'pedro', n: -3 }, c2, true)).body.usuario.sellos, 0);
});

test('registro propio: clave con hash, sesión por token y el admin ve al registrado sin secretos', async () => {
  const kv = mem(), c = ctx(kv);
  assert.equal((await loyalty('registrar', { usuario: 'lu', clave: 'abcdef' }, c, false)).body.reason, 'usuario-corto');
  assert.equal((await loyalty('registrar', { usuario: 'lucia', clave: '123' }, c, false)).body.reason, 'clave-corta');
  const r = (await loyalty('registrar', { usuario: 'Lucía', nombre: 'Lucía P', telefono: '+57 301 1', clave: 'abcdef' }, c, false)).body;
  assert.equal(r.ok, true);
  assert.equal(r.cliente.usuario, 'lucia');
  assert.ok(r.token);
  assert.equal((await loyalty('registrar', { usuario: 'lucia', clave: 'abcdef' }, c, false)).body.reason, 'existe');
  // entrar con clave, con token y con datos malos
  assert.equal((await loyalty('entrar', { usuario: 'lucia', clave: 'abcdef' }, c, false)).body.ok, true);
  assert.equal((await loyalty('entrar', { usuario: 'lucia', token: r.token }, c, false)).body.ok, true);
  assert.equal((await loyalty('entrar', { usuario: 'lucia', token: 'x' }, c, false)).body.reason, 'datos');
  assert.equal((await loyalty('entrar', { usuario: 'lucia', clave: 'otra12' }, c, false)).body.reason, 'datos');
  // el admin la ve (con teléfono) y puede sumarle sellos, pero nunca ve hash ni sesiones
  const list = (await loyalty('listar', {}, c, true)).body.usuarios;
  assert.equal(list[0].telefono, '573011');
  assert.equal(list[0].registrado, true);
  assert.equal(JSON.stringify(list).includes('hash'), false);
  assert.equal(JSON.stringify(list).includes('salt'), false);
  assert.equal((await loyalty('sumar', { usuario: 'lucia', n: 3 }, c, true)).body.usuario.sellos, 3);
  // reiniciar clave: la anterior y los tokens dejan de servir
  const rst = (await loyalty('reiniciar', { usuario: 'lucia' }, c, true)).body;
  assert.equal(rst.clave.length, 6);
  assert.equal((await loyalty('entrar', { usuario: 'lucia', token: r.token }, c, false)).body.reason, 'datos');
  assert.equal((await loyalty('entrar', { usuario: 'lucia', clave: rst.clave }, c, false)).body.ok, true);
});

test('el registro tiene límite por IP', async () => {
  const kv = mem(), c = ctx(kv);
  for (let i = 0; i < 10; i++) await loyalty('registrar', { usuario: `user${i}x`, clave: 'abcdef' }, c, false);
  assert.equal((await loyalty('registrar', { usuario: 'otrom', clave: 'abcdef' }, c, false)).body.reason, 'bloqueado');
});
