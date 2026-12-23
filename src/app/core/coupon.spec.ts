import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { buyUrl, priceWithCode } from './contact';
import { Coupon } from './coupon';
import { CatalogItem } from './product';

const reply = (body: object, ok = true) => Promise.resolve({ ok, json: () => Promise.resolve(body) } as Response);
const product = { id: 'p1', name: 'Llavero Harry', finalPrice: 19900 } as CatalogItem;

describe('códigos de descuento', () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  it('calcula el precio con el código sobre el precio final', () => {
    expect(priceWithCode(19900, 10)).toBe(17910);
    expect(priceWithCode(40000, 25)).toBe(30000);
  });

  it('el mensaje de WhatsApp lleva el código y el precio rebajado', () => {
    const text = decodeURIComponent(buyUrl(product, 'https://x/producto/p1', { code: 'UC-AAAA-BBBB', percent: 10 }).split('text=')[1]);
    expect(text).toContain('Código de descuento: UC-AAAA-BBBB (-10%)');
    expect(text).toContain('Precio con mi código: $17.910 (antes $19.900)');
    const plain = decodeURIComponent(buyUrl(product, 'https://x/producto/p1').split('text=')[1]);
    expect(plain).toContain('Precio: $19.900');
    expect(plain).not.toContain('Código');
  });

  it('aplica un código válido sin gastarlo', async () => {
    const fetchMock = vi.fn(() => reply({ ok: true, percent: 10 }));
    vi.stubGlobal('fetch', fetchMock);
    const coupon = TestBed.inject(Coupon);
    expect(await coupon.apply(' uc-aaaa-bbbb ')).toBe(true);
    expect(coupon.applied()).toEqual({ code: 'UC-AAAA-BBBB', percent: 10 });
    expect(String((fetchMock.mock.calls[0] as unknown[])[0])).toContain('/codigo/validar');
  });

  it('rechaza un código inventado o ya usado con un mensaje claro', async () => {
    const coupon = TestBed.inject(Coupon);
    vi.stubGlobal('fetch', () => reply({ ok: false, reason: 'no-existe' }));
    expect(await coupon.apply('UC-NADA-NADA')).toBe(false);
    expect(coupon.message()).toMatch(/no es válido/);
    vi.stubGlobal('fetch', () => reply({ ok: false, reason: 'usado' }));
    expect(await coupon.apply('UC-USADO-0000')).toBe(false);
    expect(coupon.message()).toMatch(/ya fue canjeado/);
    expect(coupon.applied()).toBeNull();
  });

  it('si no hay conexión, avisa y no aplica nada', async () => {
    vi.stubGlobal('fetch', () => Promise.reject(new Error('offline')));
    const coupon = TestBed.inject(Coupon);
    expect(await coupon.apply('UC-AAAA-BBBB')).toBe(false);
    expect(coupon.message()).toMatch(/conexión/);
  });

  it('al canjear lo gasta y se quita; si otro ya lo gastó, avisa y lo quita', async () => {
    const coupon = TestBed.inject(Coupon);
    vi.stubGlobal('fetch', () => reply({ ok: true, percent: 10 }));
    await coupon.apply('UC-AAAA-BBBB');
    expect(await coupon.redeem('p1', 'Llavero')).toBe(true);
    expect(coupon.applied()).toBeNull();

    vi.stubGlobal('fetch', () => reply({ ok: true, percent: 10 }));
    await coupon.apply('UC-CCCC-DDDD');
    vi.stubGlobal('fetch', () => reply({ ok: false, reason: 'usado' }));
    expect(await coupon.redeem('p1', 'Llavero')).toBe(false);
    expect(coupon.applied()).toBeNull();
    expect(coupon.message()).toMatch(/ya fue canjeado/);
  });

  it('sin código aplicado, canjear no hace nada', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    expect(await TestBed.inject(Coupon).redeem('p1', 'x')).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
