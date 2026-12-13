import { countBy, filterProducts, Filters, toCatalog } from './catalog.utils';
import { CatalogItem, Product } from './product';

const product = (over: Partial<Product> & { date?: string }): Product & { date?: string } => ({
  id: '1', name: 'Llavero', price: 1000, store: 'A', category: 'Llavero',
  collection: null, weight: null, images: ['a.svg'], ...over,
});
const item = (over: Partial<Product>): CatalogItem => toCatalog([product(over)])[0];
const none: Filters = { q: '', collection: '', category: '', sort: 'recientes' };

describe('catálogo', () => {
  it('muestra los repetidos por separado, aunque compartan id', () => {
    const result = toCatalog([product({ id: '1' }), product({ id: '1' })]);
    expect(result.map((p) => p.id)).toEqual(['1', '1-2']);
  });

  it('limita a 10 imágenes', () => {
    const images = Array.from({ length: 12 }, (_, i) => `${i}.jpg`);
    expect(item({ images }).images).toHaveLength(10);
  });

  it('pone una imagen de respaldo si no hay ninguna', () => {
    expect(toCatalog([product({ images: [] })])[0].images).toHaveLength(1);
  });

  it('aplica el descuento', () => {
    expect(item({ price: 30000, discount: 50 }).finalPrice).toBe(15000);
  });

  it('busca sin importar tildes ni mayúsculas', () => {
    const list = [item({ name: 'Imán HP' }), item({ name: 'Cuaderno', category: 'Papelería' })];
    expect(filterProducts(list, { ...none, q: 'iman hp' })).toHaveLength(1);
  });

  it('combina filtros y ordena por precio', () => {
    const list = [
      item({ collection: 'HP', price: 3000 }),
      item({ collection: 'HP', price: 1000 }),
      item({ collection: 'Naruto' }),
    ];
    const result = filterProducts(list, { ...none, collection: 'HP', sort: 'precio-asc' });
    expect(result.map((p) => p.price)).toEqual([1000, 3000]);
  });

  it('cuenta colecciones ignorando las vacías', () => {
    const counts = countBy([item({ collection: 'HP' }), item({})], 'collection');
    expect(counts.map((c) => [c.name, c.count])).toEqual([['HP', 1]]);
  });

  it('el sourceUrl del db.json manda sobre la lista de enlaces', () => {
    expect(item({ id: 'seed-193' }).sourceUrl).toContain('https://');
    expect(item({ id: 'seed-193', sourceUrl: 'https://a.co/p' }).sourceUrl).toBe('https://a.co/p');
  });

  it('a los de igual nombre les da portadas distintas', () => {
    const [a, b] = toCatalog([product({ id: '1', images: ['a.jpg', 'b.jpg'] }), product({ id: '2', images: ['a.jpg'] })]);
    expect([a.images[0], b.images[0]]).toEqual(['a.jpg', 'b.jpg']);
  });

  it('si no tienen otra foto, toman una de la misma categoría como referencia', () => {
    const list = toCatalog([
      product({ id: '1', images: ['a.jpg'] }),
      product({ id: '2', images: ['a.jpg'] }),
      product({ id: '3', name: 'Otro', images: ['c.jpg'] }),
    ]);
    expect(list[1].images).toEqual(['c.jpg']);
    expect(list[1].referenceImage).toBe(true);
  });
});
