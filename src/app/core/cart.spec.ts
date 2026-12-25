import { describe, expect, it } from 'vitest';
import { comboDiscounts } from './cart';

describe('promo del 4.º al 50 %', () => {
  it('con menos de 4 productos no rebaja nada', () => {
    expect(comboDiscounts([10000, 20000, 30000])).toEqual([0, 0, 0]);
  });

  it('rebaja a la mitad solo el más barato de los 4', () => {
    expect(comboDiscounts([30000, 10000, 20000, 40000])).toEqual([0, 5000, 0, 0]);
  });

  it('si todos cuestan lo mismo, rebaja uno solo', () => {
    const d = comboDiscounts([8000, 8000, 8000, 8000]);
    expect(d.filter(Boolean)).toEqual([4000]);
  });

  it('cada grupo completo de 4 rebaja el suyo (8 productos = 2 rebajas)', () => {
    const prices = [50, 40, 30, 20, 10, 10, 10, 10].map((n) => n * 1000);
    const d = comboDiscounts(prices);
    expect(d.filter(Boolean).length).toBe(2);
    expect(d[3]).toBe(10000); // el más barato del primer grupo (50,40,30,20)
    expect(d.reduce((a, b) => a + b, 0)).toBe(15000);
  });

  it('un producto sobrante (5) no genera otra rebaja', () => {
    expect(comboDiscounts([10, 20, 30, 40, 50].map((n) => n * 1000)).filter(Boolean).length).toBe(1);
  });
});
