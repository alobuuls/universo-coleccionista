import { countBy, normalize, publicName } from '../../core/catalog.utils';
import { CatalogItem } from '../../core/product';

/** Respuestas que dependen del negocio. Se editan en public/data/chatbot.json; lo que falte se resuelve por WhatsApp. */
export interface ChatConfig {
  envios?: string;
  pagos?: string;
  horario?: string;
  ubicacion?: string;
  devoluciones?: string;
  mayorista?: string;
}

export interface Reply {
  text: string;
  products?: CatalogItem[];
  chips?: string[];
  /** Si viene, se ofrece seguir por WhatsApp con este texto ya escrito. */
  whatsapp?: string;
}

export const money = (n: number) => `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(n)}`;

export const START_CHIPS = ['Ofertas', 'Cajas sorpresa', 'Llaveros', 'Cómo comprar', 'Envíos', 'Hablar por WhatsApp'];

const STOP = new Set(
  ('de del el la los las un una unos unas que me mi para con y o en a por favor tienen tiene tienes hay precio precios cuanto cuesta cuestan vale valor valen quiero busco necesito ' +
    'mostrar muestrame muestra ver dame info informacion sobre algun alguna algo si es esta estan son hola buenas quisiera saber como se puedo pueden ' +
    'disponible disponibles quedan queda stock unidades tienda productos producto lo le al ya mas muy tambien hasta menos maximo max bajo presupuesto mil pesos cop').split(' '),
);

const stem = (word: string) => (word.length > 4 ? word.replace(/(es|s)$/, '') : word);
const has = (text: string, pattern: RegExp) => pattern.test(text);

/** "20 mil", "20k", "20.000", "20000" → 20000 */
export function parseBudget(text: string): number | null {
  const m = /(?:menos de|hasta|maximo|max|bajo|presupuesto(?: de)?|por)\s*\$?\s*(\d[\d.,]*)\s*(mil|k)?/.exec(text);
  if (!m) return null;
  let n = Number(m[1].replace(/[.,]/g, ''));
  if (!Number.isFinite(n) || n <= 0) return null;
  if (m[2] || n < 1000) n *= 1000;
  return n;
}

const stockText = (p: CatalogItem) => (p.stock <= 0 ? 'Agotado' : p.stock === 1 ? 'Última unidad' : `Quedan ${p.stock}`);

const askAbout = (p: CatalogItem, link: string) =>
  `Hola, quiero información de: ${publicName(p.name)} (${money(p.finalPrice)})\n${link}`;
export { askAbout, stockText };

/** Productos que mejor coinciden con lo escrito (nombre, colección y categoría). */
export function searchProducts(products: CatalogItem[], text: string, budget: number | null = null) {
  const tokens = normalize(text)
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOP.has(t) && !/^\d+$/.test(t))
    .map(stem);
  const pool = budget ? products.filter((p) => p.finalPrice <= budget) : products;
  if (!tokens.length) return budget ? pool.filter((p) => p.stock > 0).sort((a, b) => b.finalPrice - a.finalPrice) : [];
  const need = Math.max(1, Math.ceil(tokens.length * 0.6));
  return pool
    .map((p) => {
      const name = normalize(publicName(p.name));
      const col = normalize(p.collection ?? '');
      const cat = normalize(p.category ?? '');
      let hits = 0, score = 0;
      for (const t of tokens) {
        const inName = name.includes(t), inCol = col.includes(t), inCat = cat.includes(t);
        if (inName || inCol || inCat) hits++;
        score += (inName ? 3 : 0) + (inCol ? 2 : 0) + (inCat ? 2 : 0);
      }
      return { p, hits, score };
    })
    .filter((r) => r.hits >= need)
    .sort((a, b) => b.hits - a.hits || Number(b.p.stock > 0) - Number(a.p.stock > 0) || b.score - a.score)
    .map((r) => r.p);
}

const handoff = (text: string): Reply => ({
  text,
  whatsapp: 'Hola, tengo una pregunta sobre la tienda.',
  chips: ['Ofertas', 'Cómo comprar'],
});

const FALLBACK = (what: string) =>
  `${what} Te lo confirmamos por WhatsApp, es lo más rápido y así te damos el dato exacto.`;

/** Respuesta del asistente: reglas sencillas sobre tu catálogo y tus datos, sin inteligencia artificial externa. */
export function answer(input: string, products: CatalogItem[], config: ChatConfig = {}): Reply {
  const n = normalize(input).replace(/[¿?¡!]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!n) return { text: 'Escríbeme qué buscas, por ejemplo "llaveros de Harry Potter" o "cajas sorpresa".', chips: START_CHIPS };

  const available = products.filter((p) => p.stock > 0);

  if (has(n, /^(hola|holi|buenas|buenos dias|buenas tardes|buenas noches|hey|saludos|buen dia)\b/) && n.split(' ').length <= 4) {
    return { text: '¡Hola! 👋 ¿Qué estás buscando hoy? Puedo mostrarte productos, precios, ofertas y cómo comprar.', chips: START_CHIPS };
  }
  if (has(n, /\b(gracias|muchas gracias|listo gracias|chao|adios|hasta luego)\b/)) {
    return { text: '¡Con gusto! 💜 Si te queda otra duda, aquí estoy.', chips: ['Ofertas', 'Hablar por WhatsApp'] };
  }
  if (has(n, /\b(asesor|humano|persona|hablar|whatsapp|wasap|contactar|contacto|llamar|escribir)\b/)) {
    return { text: 'Claro, te atiende una persona por WhatsApp. Toca el botón y te respondemos en cuanto podamos. 💬', whatsapp: 'Hola, quiero hablar con un asesor.' };
  }
  if (has(n, /\b(como (compro|pido|hago|puedo comprar|se compra|funciona)|comprar|pedido|pedir|apartar|reservar)\b/)) {
    return {
      text:
        'Comprar es fácil:\n1. Elige tu producto en la tienda.\n2. En su página toca "Comprar por WhatsApp" (te llevará con el nombre y el precio ya escritos).\n3. Allí confirmamos disponibilidad, forma de pago y entrega.\nSi quieres, dime qué te gustó y te lo busco.',
      chips: ['Ofertas', 'Envíos', 'Formas de pago'],
    };
  }
  if (has(n, /\b(envio|envios|envian|enviar|domicilio|despacho|entrega|entregan|llega|mandan|mandar|flete)\b/)) {
    return handoff(config.envios || FALLBACK('Los envíos y su costo dependen de tu ciudad.'));
  }
  if (has(n, /\b(pago|pagos|pagar|nequi|daviplata|transferencia|efectivo|tarjeta|contraentrega|bancolombia|formas? de pago)\b/)) {
    return handoff(config.pagos || FALLBACK('Las formas de pago se acuerdan al hacer el pedido.'));
  }
  if (has(n, /\b(horario|horarios|abierto|abren|atienden|atencion|a que hora)\b/)) {
    return handoff(config.horario || FALLBACK('Atendemos por WhatsApp.'));
  }
  if (has(n, /\b(ubicacion|ubicados|direccion|donde (estan|quedan|queda)|tienda fisica|local)\b/)) {
    return handoff(config.ubicacion || FALLBACK('Somos una tienda virtual.'));
  }
  if (has(n, /\b(devolucion|devoluciones|devolver|garantia|defecto|danado|roto|reclamo)\b/)) {
    return handoff(config.devoluciones || FALLBACK('Para cambios, garantía o reclamos escríbenos con tu pedido.'));
  }
  if (has(n, /\b(mayor|mayorista|revender|distribuir|distribuidor|por cantidad)\b/)) {
    return handoff(config.mayorista || FALLBACK('Para compras al por mayor te armamos un precio especial.'));
  }
  if (has(n, /\b(colecciones|categorias|catalogo|que (venden|tienen|manejan|hay))\b/)) {
    const cols = countBy(products, 'collection').slice(0, 8).map((c) => c.name);
    const cats = countBy(products, 'category').slice(0, 6).map((c) => c.name);
    return {
      text: `Manejamos coleccionables de ${cols.join(', ')} y más.\nCategorías: ${cats.join(', ')}.\nEscribe el nombre de una y te muestro lo que hay.`,
      chips: cols.slice(0, 4),
    };
  }
  if (has(n, /\b(regalo|regalar|sorprender|cumpleanos|detalle)\b/) && !searchProducts(products, n).length) {
    const cols = countBy(products, 'collection').slice(0, 4).map((c) => c.name);
    return {
      text: '¡Qué lindo detalle! 🎁 Cuéntame qué le gusta a esa persona (por ejemplo Harry Potter, Marvel, Naruto) o tu presupuesto ("hasta 20 mil") y te propongo opciones.',
      chips: [...cols, 'Cajas sorpresa'],
    };
  }

  // Búsquedas sobre el catálogo
  const budget = parseBudget(n);

  if (has(n, /\b(oferta|ofertas|descuento|descuentos|rebaja|rebajas|promo|promocion|promociones)\b/)) {
    const deals = available.filter((p) => p.discount > 0).sort((a, b) => b.discount - a.discount);
    return deals.length
      ? { text: `Estas son las ofertas que hay ahora (${deals.length}):`, products: deals.slice(0, 4), chips: ['Cómo comprar'], whatsapp: 'Hola, quiero información de las ofertas.' }
      : { text: 'Por ahora no tengo productos con descuento. Si quieres, mira lo más económico o pregunta por WhatsApp si hay algo en camino.', chips: ['Hasta 15 mil', 'Hablar por WhatsApp'] };
  }
  if (has(n, /\b(nuevo|nuevos|novedad|novedades|llego|llegaron|recien)\b/)) {
    const fresh = available.filter((p) => p.tag === 'Nuevo');
    return fresh.length
      ? { text: 'Lo más nuevo:', products: fresh.slice(0, 4) }
      : { text: 'Ahora no tengo productos marcados como nuevos. ¿Te muestro los destacados?', chips: ['Destacados'] };
  }
  if (has(n, /\b(destacado|destacados|recomendado|recomiendas|recomendacion|mas vendido)\b/)) {
    const top = available.filter((p) => p.tag === 'Destacado');
    if (top.length) return { text: 'Estos son nuestros destacados:', products: top.slice(0, 4) };
  }

  const found = searchProducts(products, n, budget);
  const wantsStock = has(n, /\b(quedan|queda|disponible|disponibles|stock|unidades|hay)\b/);

  if (found.length) {
    const inStock = found.filter((p) => p.stock > 0);
    const shown = (inStock.length ? inStock : found).slice(0, 4);
    const total = inStock.length || found.length;
    const intro = budget
      ? `Esto encontré hasta ${money(budget)}${total > shown.length ? ` (${total} en total, te muestro ${shown.length})` : ''}:`
      : shown.length === 1
        ? wantsStock
          ? `Sí lo tengo: ${stockText(shown[0]).toLowerCase()}.`
          : 'Esto fue lo que encontré:'
        : `Encontré ${total} producto${total === 1 ? '' : 's'}${total > shown.length ? `, te muestro ${shown.length}` : ''}:`;
    const note = !inStock.length ? '\nEstos están agotados por ahora; escríbenos y te avisamos si vuelven.' : '';
    return { text: intro + note, products: shown, whatsapp: 'Hola, quiero información de un producto.', chips: ['Cómo comprar'] };
  }

  return {
    text: 'No encontré algo con esa descripción. Prueba con el nombre del producto, la colección (Harry Potter, Marvel…) o la categoría (llaveros, imanes…). También puedo pasarte con una persona.',
    chips: ['Ofertas', 'Cajas sorpresa', 'Hablar por WhatsApp'],
    whatsapp: `Hola, busco esto y no lo encontré en la tienda: ${input.trim().slice(0, 120)}`,
  };
}
