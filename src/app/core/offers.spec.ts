import { describe, expect, it } from 'vitest';
import { toCatalog } from './catalog.utils';
import { formatDeadline, parseDeadline, timeLeft, toInputValue } from './offers';

describe('offers', () => {
  it('interpreta la fecha en hora de Colombia', () => {
    expect(parseDeadline('2026-12-25T12:01')?.toISOString()).toBe('2026-12-25T17:01:00.000Z');
    expect(parseDeadline('')).toBeNull();
    expect(parseDeadline('hola')).toBeNull();
  });

  it('calcula el tiempo restante y no baja de cero', () => {
    const end = parseDeadline('2026-12-25T12:01')!;
    const now = end.getTime() - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000;
    expect(timeLeft(end, now)).toMatchObject({ days: 2, hours: 3, minutes: 4, seconds: 5 });
    expect(timeLeft(end, end.getTime() + 5000).total).toBe(0);
  });

  it('formatea y vuelve al valor del campo del admin', () => {
    const end = parseDeadline('2026-12-25T12:01')!;
    expect(formatDeadline(end)).toContain('25');
    expect(toInputValue(end)).toBe('2026-12-25T12:01');
    expect(toInputValue(null)).toBe('');
  });

  it('sin ofertas vigentes los descuentos se quedan en cero', () => {
    const rows = [{ id: 'a', name: 'Peluche', price: 40000, sale: 50, category: 'Peluche' }] as never;
    expect(toCatalog(rows, true)[0].finalPrice).toBe(20000);
    expect(toCatalog(rows, false)[0].finalPrice).toBe(40000);
  });
});
