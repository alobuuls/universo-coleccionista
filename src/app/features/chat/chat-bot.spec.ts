import { toCatalog } from '../../core/catalog.utils';
import { Product } from '../../core/product';
import { FACEBOOK, INSTAGRAM, WHATSAPP, WHATSAPP_BOT } from '../../core/contact';
import { answer, parseBudget, searchProducts } from './chat-bot';

const p = (id: string, name: string, extra: Partial<Product> = {}): Product => ({
  id, name, price: 20000, store: 'Miniso', category: 'Llavero', collection: 'Grinch', weight: null, images: ['https://x.com/a.jpg'], ...extra,
});

const items = toCatalog([
  p('a', 'Llavero grinch 3d (bufanda)', { price: 15900 }),
  p('b', 'Llavero grinch metal rojo', { price: 17900, sale: 20 }),
  p('c', 'Caja sorpresa harry potter (serie 1)', { category: 'Cajas sorpresa', collection: 'Harry Potter', price: 29900 }),
  p('d', 'Imán escudo gryffindor', { category: 'Imán', collection: 'Harry Potter', price: 12900, sold: true }),
  p('e', 'Peluche stitch', { category: 'Peluches', collection: 'Lilo & Stitch', price: 54900, new: true }),
]);

describe('asistente', () => {
  it('entiende presupuestos', () => {
    expect([parseBudget('hasta 20 mil'), parseBudget('menos de 15000'), parseBudget('presupuesto de 30.000'), parseBudget('hasta 20k'), parseBudget('hola')]).toEqual([20000, 15000, 30000, 20000, null]);
  });

  it('busca por nombre, colección y categoría, con plurales y sin tildes', () => {
    expect(searchProducts(items, 'llaveros del grinch').map((x) => x.id).sort()).toEqual(['a', 'b']);
    expect(searchProducts(items, 'iman').length).toBe(1);
    expect(searchProducts(items, 'cajas sorpresa harry potter')[0].id).toBe('c');
    expect(searchProducts(items, 'asdfgh')).toEqual([]);
  });

  it('muestra primero lo disponible y avisa si todo está agotado', () => {
    const r = answer('imán gryffindor', items);
    expect(r.products?.[0].id).toBe('d');
    expect(r.text).toMatch(/agotados/);
  });

  it('ofertas: solo los productos con descuento y disponibles', () => {
    const r = answer('tienen ofertas?', items);
    expect(r.products?.map((x) => x.id)).toEqual(['b']);
    expect(answer('ofertas', items.filter((x) => x.discount === 0)).text).toMatch(/no tengo productos con descuento/);
  });

  it('filtra por presupuesto', () => {
    const r = answer('llaveros hasta 16 mil', items);
    expect(r.products?.map((x) => x.id).sort()).toEqual(['a', 'b']);
    expect(answer('llaveros hasta 15 mil', items).products?.map((x) => x.id)).toEqual(['b']);
  });

  it('responde la disponibilidad de un producto', () => {
    expect(answer('quedan peluches de stitch?', items).text).toMatch(/Sí lo tengo/);
  });

  it('cómo comprar y saludo traen botones de ayuda', () => {
    expect(answer('cómo compro', items).text).toMatch(/Comprar por WhatsApp/);
    expect(answer('hola', items).chips?.length).toBeGreaterThan(3);
  });

  it('envíos y pagos: usa lo configurado o manda a WhatsApp sin inventar nada', () => {
    const sin = answer('hacen envíos a medellín?', items);
    expect(sin.whatsapp).toBeTruthy();
    expect(sin.text).toMatch(/WhatsApp/);
    expect(answer('envíos', items, { envios: 'Enviamos con Servientrega.' }).text).toBe('Enviamos con Servientrega.');
    expect(answer('envíos', items, { envios: '' }).text).toMatch(/WhatsApp/);
  });

  it('si no encuentra nada ofrece una persona', () => {
    const r = answer('zzzzz qqqq', items);
    expect(r.text).toMatch(/pronto lo incluiremos/);
    expect(r.products?.length).toBeGreaterThan(0);
    expect(r.whatsapp).toContain('zzzzz qqqq');
  });

  it('redes sociales y WhatsApp: da los enlaces de contact.ts', () => {
    for (const q of ['tienen instagram?', 'cuál es su facebook', 'sus redes sociales', 'dame el número de whatsapp']) {
      const urls = answer(q, items).links?.map((l) => l.url);
      expect(urls, q).toEqual([`https://wa.me/${WHATSAPP_BOT.number}`, `https://wa.me/${WHATSAPP.number}`, INSTAGRAM, FACEBOOK]);
    }
    expect(answer('hablar por whatsapp', items).links).toBeUndefined();
    expect(answer('hablar por whatsapp', items).whatsapp).toBeTruthy();
  });

  it('colección que sí tienen: cuenta y muestra sus productos', () => {
    const r = answer('tienes productos de harry potter?', items);
    expect(r.text).toMatch(/¡Sí! Tenemos 1 producto de Harry Potter/);
    expect(r.products?.map((x) => x.id)).toEqual(['c']);
    const many = toCatalog(Array.from({ length: 6 }, (_, i) => p(`m${i}`, `Figura marvel ${i}`, { collection: 'Marvel', category: 'Figuras' })));
    const r2 = answer('tienes productos de marvel', many);
    expect(r2.products?.length).toBe(4);
    expect(r2.links?.[0]).toMatchObject({ route: '/', query: { coleccion: 'Marvel' } });
  });

  it('colección que no tienen: dice que pronto y sugiere otras', () => {
    const r = answer('tienen productos de pokemon?', items);
    expect(r.text).toMatch(/pronto/);
    expect(r.products?.length).toBeGreaterThan(0);
    expect(new Set(r.products?.map((x) => x.collection)).size).toBe(r.products?.length);
  });

  it('tolera errores de tipeo al preguntar por una colección', () => {
    const r = answer('tienes prodcutos de harry potter?', items);
    expect(r.text).toMatch(/¡Sí! Tenemos 1 producto de Harry Potter/);
  });

  it('"qué hay de <colección>" muestra productos, no la lista general', () => {
    const r = answer('y que hay sobre harry potter', items);
    expect(r.products?.map((x) => x.id)).toEqual(['c']);
  });

  it('domicilios (plural) y dudas generales no se tratan como producto', () => {
    expect(answer('como funcionan los domicilios', items).text).not.toMatch(/no tenemos/i);
    expect(answer('como funcionan los domicilios', items).whatsapp).toBeTruthy();
    const r = answer('cuando abren los fines de semana', items);
    expect(r.text).not.toMatch(/no tenemos/i);
  });

  it('un mensaje sin palabras útiles no promete nada', () => {
    expect(answer('jajaja ok', items).text).toMatch(/No te entendí/);
  });

  it('explica la promo del 4.º al 50 % solo si está activa', () => {
    expect(answer('hay promo del cuarto al 50', items, { combo: true }).text).toMatch(/4\.º va al 50/);
    expect(answer('ofertas', items, { combo: true }).text).toMatch(/Lleva 3/);
    expect(answer('ofertas', items, {}).text).not.toMatch(/Lleva 3/);
  });
});
