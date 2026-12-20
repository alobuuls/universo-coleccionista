import { Row } from './admin.utils';
import { fold, searchRows } from './buscar';

const row = (id: string, name: string, extra: Partial<Row> = {}) =>
  ({ id, name, price: 19900, store: 'Miniso', category: 'Llavero', collection: null, images: [], ...extra }) as unknown as Row;

const rows = [
  row('1', 'Llavero escudo Gryffindor', { collection: 'Harry Potter' }),
  row('2', 'Peluche Stitch con bolsa', { collection: 'Lilo & Stitch', category: 'Peluche' }),
  row('3', 'Caja sorpresa Naruto', { collection: 'Naruto', category: 'Cajas sorpresa', sold: true }),
  row('4', 'Imán Minnie Mouse', { collection: 'Disney', category: 'Imán' }),
];
const ids = (q: string) => searchRows(rows, q).map((r) => r.id);

describe('búsqueda del admin', () => {
  it('sin texto devuelve todo en su orden', () => expect(ids('  ')).toEqual(['1', '2', '3', '4']));

  it('ignora tildes y mayúsculas', () => {
    expect(ids('IMAN')).toEqual(['4']);
    expect(ids('imán')).toEqual(['4']);
  });

  it('acepta partes de palabra y cualquier orden', () => {
    expect(ids('grif')).toEqual(['1']);
    expect(ids('potter harry')).toEqual(['1']);
    expect(ids('stit peluc')).toEqual(['2']);
  });

  it('tolera errores de ortografía', () => {
    expect(ids('arry poter')).toEqual(['1']);
    expect(ids('volsa')).toEqual(['2']);
    expect(ids('yavero')).toEqual(['1']);
    expect(ids('sorpreza')).toEqual(['3']);
    expect(ids('nauto')).toEqual(['3']);
  });

  it('tolera errores de tipeo (letras de más, de menos o cambiadas de lugar)', () => {
    expect(ids('llabero')).toEqual(['1']);
    expect(ids('llavreo')).toEqual(['1']);
    expect(ids('pelushe')).toEqual(['2']);
    expect(ids('mouze')).toEqual(['4']);
    expect(ids('minnie mause')).toEqual(['4']);
  });

  it('todas las palabras tienen que coincidir', () => {
    expect(ids('llavero naruto')).toEqual([]);
    expect(ids('caja naruto')).toEqual(['3']);
  });

  it('busca por id, precio y estado', () => {
    expect(ids('19900').length).toBe(4);
    expect(ids('vendido')).toEqual(['3']);
  });

  it('pone primero lo que más se parece', () => {
    const list = [row('a', 'Imán de nevera'), row('b', 'Llavero con imán', { category: 'Imán' }), row('c', 'Imán')];
    expect(searchRows(list, 'iman')[0].id).toBe('c');
  });

  it('no mezcla palabras que no se parecen', () => {
    expect(ids('mesa')).toEqual([]);
    expect(fold('Harry')).toBe(fold('arry'));
  });
});
