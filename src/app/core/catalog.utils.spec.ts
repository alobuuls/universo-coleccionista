import { countBy, filterProducts, Filters, suggest, toCatalog } from './catalog.utils';
import { CatalogItem, Product } from './product';

const product = (over: Partial<Product> & { date?: string }): Product & { date?: string } => ({
  id: '1', name: 'Llavero', price: 1000, store: 'A', category: 'Llavero',
  collection: null, weight: null, images: ['a.svg'], ...over,
});
const item = (over: Partial<Product>): CatalogItem => toCatalog([product(over)])[0];
const none: Filters = { q: '', collection: '', categories: [], stores: [], sort: 'aleatorio' };

describe('catálogo', () => {
  it('une los repetidos y cuenta las unidades disponibles', () => {
    const result = toCatalog([product({ id: '1' }), product({ id: '2' }), product({ id: '3', sold: true })]);
    expect(result).toHaveLength(1);
    expect(result[0].stock).toBe(2);
    expect(result[0].ids).toEqual(['1', '2', '3']);
    expect(result[0].sold).toBe(false);
  });

  it('solo queda vendido cuando se vendieron todas las unidades', () => {
    expect(toCatalog([product({ id: '1', sold: true })])[0]).toMatchObject({ sold: true, stock: 0 });
  });

  it('junta las sedes en una sola tienda', () => {
    expect(item({ store: 'Miniso Mall Plaza' }).stores).toEqual(['Miniso']);
    expect(item({ store: 'Pepe Ganga Galerías' }).stores).toEqual(['Pepe Ganga']);
  });

  it('solo es destacado lo marcado con featured', () => {
    expect(item({ featured: true }).tag).toBe('Destacado');
    expect(item({}).tag).toBeUndefined();
  });

  it('solo es nuevo lo marcado con new, sin mirar la fecha', () => {
    expect(item({ new: true }).tag).toBe('Nuevo');
    expect(toCatalog([product({ id: '1', date: '2030-01-01' })])[0].tag).toBeUndefined();
    expect(item({ new: true, featured: true }).tag).toBe('Destacado');
  });

  it('el orden aleatorio no adelanta destacados y es estable con la misma semilla', () => {
    const list = toCatalog(Array.from({ length: 30 }, (_, i) =>
      product({ id: `p${i}`, name: `Producto ${i}`, featured: i === 17 || i === 4 })));
    const a = filterProducts(list, none, 0.3).map((p) => p.id);
    expect(filterProducts(list, none, 0.3).map((p) => p.id)).toEqual(a);
    expect(filterProducts(list, none, 0.9).map((p) => p.id)).not.toEqual(a);
    expect(new Set(a).size).toBe(30);
  });

  it('sale aplica el porcentaje y onSale deja solo lo que tiene descuento', () => {
    const list = toCatalog([product({ id: '1', name: 'A', price: 10000, sale: 50 }), product({ id: '2', name: 'B', price: 10000 })]);
    expect(list.find((p) => p.id === '1')).toMatchObject({ discount: 50, finalPrice: 5000 });
    expect(filterProducts(list, { ...none, onSale: true }, 0.1).map((p) => p.id)).toEqual(['1']);
  });

  it('con un orden elegido se respeta ese orden', () => {
    const list = toCatalog([product({ id: '1', name: 'B', price: 5, featured: true }), product({ id: '2', name: 'A', price: 1 })]);
    expect(filterProducts(list, { ...none, sort: 'precio-asc' }).map((p) => p.id)).toEqual(['2', '1']);
  });

  it('sin resultados sugiere lo más parecido y disponible', () => {
    const list = toCatalog([
      product({ id: '1', name: 'Vaso', category: 'Hogar' }),
      product({ id: '2', name: 'Llavero Luna', category: 'Llavero' }),
      product({ id: '3', name: 'Llavero Ron', category: 'Llavero', sold: true }),
    ]);
    const result = suggest(list, { q: 'llaverox', collection: '', categories: [], stores: [], sort: 'aleatorio' });
    expect(result.map((p) => p.id)).toEqual(['2', '1']);
  });

  it('marca "Última unidad" solo en algunos de los que tienen una', () => {
    const many = Array.from({ length: 60 }, (_, i) => product({ id: `p${i}`, name: `Cosa ${i}` }));
    const twice = [product({ id: 'a', name: 'Doble' }), product({ id: 'b', name: 'Doble' })];
    const list = toCatalog([...many, ...twice]);
    const last = list.filter((p) => p.tag === 'Última unidad');
    expect(last.length).toBeGreaterThan(0);
    expect(last.length).toBeLessThan(30);
    expect(last.every((p) => p.stock === 1)).toBe(true);
  });

  it('oculta lo que va entre paréntesis y junta las unidades', () => {
    const [box, ...rest] = toCatalog([
      product({ id: '1', category: 'Imán', name: 'Caja sorpresa imán Naruto (Kakashi) shippuden' }),
      product({ id: '2', category: 'Imán', name: 'Caja sorpresa imán Naruto (Naruto) shippuden' }),
    ]);
    expect(rest).toEqual([]);
    expect([box.name, box.stock]).toEqual(['Caja sorpresa imán Naruto shippuden', 2]);
  });

  it('también lo oculta fuera de las cajas sorpresa', () => {
    expect(item({ name: 'Gorro Marvel (capitán)', category: 'Ropa' }).name).toBe('Gorro Marvel');
  });

  it('los contadores suman todas las unidades, también las repetidas', () => {
    const list = toCatalog([
      product({ id: '1', name: 'Pin', collection: 'Naruto' }),
      product({ id: '2', name: 'Pin', collection: 'Naruto' }),
      product({ id: '3', name: 'Pin', collection: 'Naruto', sold: true }),
    ]);
    expect(countBy(list, 'collection')[0].count).toBe(2);
    expect(countBy(list, 'stores')[0].count).toBe(2);
  });

  it('limita a 15 imágenes', () => {
    const images = Array.from({ length: 20 }, (_, i) => `${i}.jpg`);
    expect(item({ images }).images).toHaveLength(15);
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

  it('los agotados no se muestran con ningún orden', () => {
    const items = toCatalog([
      product({ id: 'a', name: 'A', price: 1000, sold: true }),
      product({ id: 'b', name: 'B', price: 5000 }),
      product({ id: 'c', name: 'C', price: 3000 }),
    ]);
    const base = { q: '', collection: null, categories: [], stores: [], onSale: false } as never;
    for (const sort of ['precio-asc', 'precio-desc', 'nombre', 'recientes', 'aleatorio']) {
      const r = filterProducts(items, { ...(base as object), sort } as never);
      expect(r.map((p) => p.id), sort).not.toContain('a');
      expect(r.length, sort).toBe(2);
    }
  });

  describe('búsqueda tolerante', () => {
    const items = toCatalog([
      product({ id: 'l1', name: 'Llavero escudo Gryffindor', price: 19900, collection: 'Harry Potter', category: 'Llavero' }),
      product({ id: 'p1', name: 'Peluche Stitch', price: 40000, collection: 'Lilo & Stitch', category: 'Peluche' }),
      product({ id: 'c1', name: 'Caja sorpresa Naruto', price: 25000, collection: 'Naruto', category: 'Cajas sorpresa' }),
    ]);
    const find = (q: string) =>
      filterProducts(items, { q, collection: '', categories: [], stores: [], sort: 'aleatorio' }).map((p) => p.id);

    it('acepta j por h, y por ll, v por b y letras repetidas', () => {
      expect(find('jarry')).toEqual(['l1']);
      expect(find('yavero')).toEqual(['l1']);
      expect(find('llabero')).toEqual(['l1']);
      expect(find('hary poter')).toEqual(['l1']);
    });

    it('acepta varias palabras en cualquier orden', () => {
      expect(find('llavero harry')).toEqual(['l1']);
      expect(find('harry llavero')).toEqual(['l1']);
      expect(find('yavero jarry')).toEqual(['l1']);
      expect(find('naruto caja')).toEqual(['c1']);
    });

    it('acepta faltas de tipeo y no mezcla palabras distintas', () => {
      expect(find('pelushe')).toEqual(['p1']);
      expect(find('sorpreza')).toEqual(['c1']);
      expect(find('llavero naruto')).toEqual([]);
      expect(find('mesa')).toEqual([]);
    });

    it('con búsqueda, lo que más se parece va primero', () => {
      const more = toCatalog([
        product({ id: 'x', name: 'Caja con llavero', price: 1000, category: 'Cajas sorpresa' }),
        product({ id: 'y', name: 'Llavero', price: 1000, category: 'Llavero' }),
      ]);
      const r = filterProducts(more, { q: 'llavero', collection: '', categories: [], stores: [], sort: 'aleatorio' });
      expect(r.map((p) => p.id).sort()).toEqual(['x', 'y']);
      expect(r[0].id).toBe('y');
    });
  });
});
