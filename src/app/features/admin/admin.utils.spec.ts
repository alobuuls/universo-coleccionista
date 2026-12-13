import { nextId, Row, stats, toFile } from './admin.utils';

const row = (over: Partial<Row>): Row => ({
  id: 'seed-001', name: 'A', price: 1000, category: 'C', collection: null, store: '', weight: null, images: [], ...over,
});

describe('panel', () => {
  it('calcula vendidos, disponibles y valores', () => {
    const s = stats([row({}), row({ id: 'seed-002', price: 3000, discount: 50, sold: true, soldAt: '2026-12-13' })], '2026-12');
    expect([s.available, s.sold, s.availableValue, s.soldValue, s.soldThisMonth]).toEqual([1, 1, 1000, 1500, 1]);
  });

  it('genera el id siguiente y un JSON válido', () => {
    const rows = [row({ id: 'seed-009' })];
    expect(nextId(rows)).toBe('seed-010');
    expect(JSON.parse(toFile(rows))).toEqual(rows);
  });
});
