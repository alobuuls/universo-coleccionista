import { cumulative, dayReport, lastDays, nextId, planRounding, roundPrice, Row, salesByDay, salesByWeek, salesMap, salesSummary, soldBy, stats, toFile, weekStart } from './admin.utils';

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

  it('agrupa ventas por semana de lunes a domingo, con semanas en cero', () => {
    const rows = [
      row({ id: '1', sold: true, soldAt: '2026-12-06', price: 1000 }), // domingo (semana del 30 nov)
      row({ id: '2', sold: true, soldAt: '2026-12-07', price: 2000 }), // lunes (semana del 7 dic)
      row({ id: '3', sold: true, soldAt: '2026-12-21', price: 4000 }), // semana del 21 dic
    ];
    expect(weekStart('2026-12-06')).toBe('2026-11-30');
    const weeks = salesByWeek(rows, '2026-12-23');
    expect(weeks.map((w) => [w.start, w.count, w.value])).toEqual([['2026-11-30', 1, 1000], ['2026-12-07', 1, 2000], ['2026-12-14', 0, 0], ['2026-12-21', 1, 4000]]);
  });

  it('compara esta semana con la anterior hasta el mismo día', () => {
    const rows = [
      row({ id: '1', sold: true, soldAt: '2026-12-07', price: 1000 }), // lunes anterior
      row({ id: '2', sold: true, soldAt: '2026-12-09', price: 1000 }), // miércoles anterior (cuenta: hoy es jueves)
      row({ id: '3', sold: true, soldAt: '2026-12-11', price: 1000 }), // sábado anterior (no cuenta aún)
      row({ id: '4', sold: true, soldAt: '2026-12-14', price: 3000 }),
      row({ id: '5', sold: true, soldAt: '2026-12-17', price: 1000 }),
      row({ id: '6', sold: true, soldAt: '2026-12-17', price: 1000 }),
    ];
    const sm = salesSummary(rows, '2026-12-17');
    expect(sm.week).toMatchObject({ count: 3, value: 5000, prevCount: 2, pct: 50 });
    expect(sm.today).toMatchObject({ count: 2, prevCount: 0, pct: null });
    expect(sm.ticket).toBe(1333);
  });

  it('serie de últimos días, acumulado y reparto por categoría', () => {
    const rows = [row({ id: '1', sold: true, soldAt: '2026-12-16', category: 'A' }), row({ id: '2', sold: true, soldAt: '2026-12-17', category: 'A' }), row({ id: '3', sold: true, category: 'B', price: 5000 })];
    const days = lastDays(salesMap(rows), 3, '2026-12-17');
    expect(days.map((d) => d.count)).toEqual([0, 1, 1]);
    expect(cumulative(days).map((d) => d.count)).toEqual([0, 1, 2]);
    expect(soldBy(rows, 'category', '—').map((c) => [c.name, c.count])).toEqual([['A', 2], ['B', 1]]);
  });

  it('el valor disponible suma todos los no vendidos aunque el precio venga como texto', () => {
    const rows = [
      row({ id: '1', price: 10000 }),
      row({ id: '2', price: '24.900' as unknown as number }),
      row({ id: '3', price: '$ 5,000' as unknown as number, sale: 20 }),
      row({ id: '4', price: 99999, sold: true }),
      row({ id: '5', price: 'sin precio' as unknown as number }),
    ];
    const s = stats(rows);
    expect(s.availableValue).toBe(10000 + 24900 + 4000);
    expect(s.unpriced).toBe(1);
    expect(s.soldValue).toBe(99999);
  });
});

describe('dayReport', () => {
  const rows = [
    row({ id: 'a', name: 'A', price: 10000, sold: true, soldAt: '2026-12-10', collection: 'Naruto' }),
    row({ id: 'b', name: 'B', price: 30000, sale: 50, sold: true, soldAt: '2026-12-10', collection: 'Naruto' }),
    row({ id: 'c', name: 'C', price: 5000, sold: true, soldAt: '2026-12-09', collection: 'Marvel' }),
    row({ id: 'd', name: 'D', price: 7000, soldAt: '2026-12-10' }), // no vendido: no cuenta
  ];

  it('suma lo vendido ese día con descuento y compara con el día anterior', () => {
    const r = dayReport(rows, '2026-12-10');
    expect(r.count).toBe(2);
    expect(r.value).toBe(25000);
    expect(r.ticket).toBe(12500);
    expect(r.items.map((x) => x.id)).toEqual(['b', 'a']);
    expect(r.prevCount).toBe(1);
    expect(r.pct).toBe(100);
    expect(r.byCollection).toEqual([{ name: 'Naruto', count: 2, value: 25000 }]);
  });

  it('un día sin ventas da ceros', () => {
    const r = dayReport(rows, '2026-12-15');
    expect(r).toMatchObject({ count: 0, value: 0, ticket: 0, prevCount: 0, pct: null });
  });
});
