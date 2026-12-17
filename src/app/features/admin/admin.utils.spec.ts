import { nextId, planRounding, roundPrice, Row, salesByDay, stats, toFile } from './admin.utils';

const row = (over: Partial<Row>): Row => ({
  id: 'seed-001', name: 'A', price: 1000, category: 'C', collection: null, store: '', weight: null, images: [], ...over,
});

describe('panel', () => {
  it('calcula vendidos, disponibles y valores', () => {
    const s = stats([row({}), row({ id: 'seed-002', price: 3000, discount: 50, sold: true, soldAt: '2026-12-13' })], '2026-12');
    expect([s.available, s.sold, s.availableValue, s.soldValue, s.soldThisMonth]).toEqual([1, 1, 1000, 1500, 1]);
  });

  it('cuenta ventas por día, incluye días en cero y halla el mejor día', () => {
    const rows = [
      row({ id: '1', sold: true, soldAt: '2026-12-10', price: 1000 }),
      row({ id: '2', sold: true, soldAt: '2026-12-12', price: 2000 }),
      row({ id: '3', sold: true, soldAt: '2026-12-12', price: 3000 }),
      row({ id: '4', sold: true }),
      row({ id: '5' }),
    ];
    const s = salesByDay(rows, '2026-12-13');
    expect(s.days.map((d) => d.count)).toEqual([1, 0, 2, 0]);
    expect(s.best).toMatchObject({ date: '2026-12-12', count: 2, value: 5000 });
    expect(s.withoutDate).toBe(1);
    expect(s.weekdays[3].count).toBe(1); // 10 dic 2026 = jueves
    expect(s.weekdays[5].count).toBe(2); // 12 dic 2026 = sábado
  });

  it('sin ventas con fecha no hay días', () => {
    expect(salesByDay([row({})]).days).toEqual([]);
  });

  it('los precios terminan en 900', () => {
    expect([25000, 51765, 54900, 24900, 13000, 22900, 70000, 49000, 10000].map(roundPrice)).toEqual([24900, 49900, 54900, 24900, 12900, 22900, 69900, 48900, 9900]);
    expect([0, 500, 900].map(roundPrice)).toEqual([0, 500, 900]);
    expect(planRounding([row({ price: 25000 }), row({ price: 24900 })]).map((c) => [c.from, c.to])).toEqual([[25000, 24900]]);
  });

  it('genera el id siguiente y un JSON válido', () => {
    const rows = [row({ id: 'seed-009' })];
    expect(nextId(rows)).toBe('seed-010');
    expect(JSON.parse(toFile(rows))).toEqual(rows);
  });
});
