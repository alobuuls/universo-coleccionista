import { countBy, normalize, publicName } from '../../core/catalog.utils';
import { FACEBOOK, INSTAGRAM, WHATSAPP, WHATSAPP_BOT } from '../../core/contact';
import { CatalogItem } from '../../core/product';

/** Respuestas que dependen del negocio. Se editan en public/data/chatbot.json; lo que falte se resuelve por WhatsApp. */
export interface ChatConfig {
  envios?: string;
  pagos?: string;
  horario?: string;
  ubicacion?: string;
  devoluciones?: string;
  mayorista?: string;
  /** Promo vigente: lleva 3 y el 4.º al 50 % (la pone el sitio, no chatbot.json). */
  combo?: boolean;
}

export interface ReplyLink {
  label: string;
  /** Enlace externo... */
  url?: string;
  /** ...o una página de la tienda (con filtros opcionales). */
  route?: string;
  query?: Record<string, string>;
  icon?: 'whatsapp' | 'instagram' | 'facebook';
}

export interface Reply {
  text: string;
  products?: CatalogItem[];
  chips?: string[];
  links?: ReplyLink[];
  /** Si viene, se ofrece seguir por WhatsApp con este texto ya escrito. */
  whatsapp?: string;
}

export const money = (n: number) => `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(n)}`;

export const START_CHIPS = ['Ofertas', 'Cajas sorpresa', 'Llaveros', 'Cómo comprar', 'Envíos', 'Hablar por WhatsApp'];

const STOP = new Set(
  ('de del el la los las un una unos unas que me mi para con y o en a por favor tienen tiene tienes hay precio precios cuanto cuesta cuestan vale valor valen quiero busco necesito ' +
    'mostrar muestrame muestra ver dame info informacion sobre algun alguna algo si es esta estan son hola buenas quisiera saber como se puedo pueden ' +
    'disponible disponibles quedan queda stock unidades tienda productos producto lo le al ya mas muy tambien hasta menos maximo max bajo presupuesto mil pesos cop ok okay listo bueno claro dale jeje jiji').split(' '),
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

/** Distancia de edición (para tolerar errores de tipeo como "prodcutos"). */
function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

const FUZZY_STOP = [...STOP].filter((w) => w.length >= 6);
const isFiller = (t: string) =>
  STOP.has(t) || (t.length >= 6 && FUZZY_STOP.some((w) => Math.abs(w.length - t.length) <= 1 && distance(w, t) <= (t.length >= 8 ? 2 : 1)));

/** Palabras que sirven para buscar (sin saludos, relleno ni plurales). */
export function keywords(text: string) {
  return normalize(text)
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !isFiller(t) && !/^\d+$/.test(t) && !/^(ja|je|ji|jo|ha|he|ah|js)+$/.test(t))
    .map(stem);
}

/** Colección a la que se refiere el mensaje, si la tienda la tiene. */
export function findCollection(text: string, products: CatalogItem[]) {
  const n = ` ${normalize(text).replace(/[^a-z0-9ñ\s]/g, ' ').replace(/\s+/g, ' ')} `;
  const names = [...new Set(products.map((p) => p.collection).filter((c): c is string => !!c))];
  return names.find((c) => {
    const nc = normalize(c).replace(/[^a-z0-9ñ\s]/g, ' ').replace(/\s+/g, ' ').trim();
    if (n.includes(` ${nc} `) || n.includes(` ${stem(nc)} `)) return true;
    return nc.split(' ').some((w) => w.length >= 5 && n.includes(` ${w} `));
  });
}

/** Algunas opciones variadas y disponibles: una por colección, de las más grandes. */
export function suggestions(products: CatalogItem[], limit = 4) {
  const featured = products.filter((p) => p.stock > 0 && (p.tag === 'Destacado' || p.tag === 'Nuevo'));
  const picks: CatalogItem[] = [];
  const seen = new Set<string>();
  const add = (p?: CatalogItem) => {
    if (p && !picks.includes(p) && !seen.has(p.collection ?? p.id)) { picks.push(p); seen.add(p.collection ?? p.id); }
  };
  featured.forEach(add);
  for (const c of countBy(products, 'collection')) add(products.find((p) => p.collection === c.name && p.stock > 0));
  return picks.slice(0, limit);
}

/** Productos que mejor coinciden con lo escrito (nombre, colección y categoría). */
export function searchProducts(products: CatalogItem[], text: string, budget: number | null = null) {
  const tokens = keywords(text);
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
  if (has(n, /\b(como (compro|pido|hago|puedo comprar|se compra|funciona)|comprar|pedido|pedir|apartar|reservar)\b/)) {
    return {
      text:
        'Comprar es fácil:\n1. Elige tu producto en la tienda.\n2. En su página toca "Comprar por WhatsApp" (te llevará con el nombre y el precio ya escritos).\n3. Allí confirmamos disponibilidad, forma de pago y entrega.\nAntes de comprar ten en cuenta que no aceptamos devoluciones.\nSi quieres, dime qué te gustó y te lo busco.',
      chips: ['Ofertas', 'Envíos', 'Formas de pago'],
    };
  }
  if (has(n, /\b(envios?|envian|enviar|enviado|domicilios?|despachos?|entregas?|entregan|llega|llegan|mandan|mandar|flete|fletes|transportadora|guia|rastrear|rastreo)\b/)) {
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
  if (
    has(n, /\b(instagram|insta|facebook|face|fb|redes?|red social|redes sociales|numero|telefono|celular|whatsapp|wasap)\b/) &&
    !has(n, /\b(hablar|asesor|humano|persona|escribir|contactar|llamar)\b/)
  ) {
    return {
      text: `¡Claro! Para dudas escríbenos al ${WHATSAPP_BOT.label}; para pedidos y compras, al ${WHATSAPP.label}. Y estas son nuestras redes:`,
      links: [
        { label: `Dudas · WhatsApp ${WHATSAPP_BOT.label}`, url: `https://wa.me/${WHATSAPP_BOT.number}`, icon: 'whatsapp' },
        { label: `Pedidos y compras · WhatsApp ${WHATSAPP.label}`, url: `https://wa.me/${WHATSAPP.number}`, icon: 'whatsapp' },
        { label: 'Instagram', url: INSTAGRAM, icon: 'instagram' },
        { label: 'Facebook', url: FACEBOOK, icon: 'facebook' },
      ],
      chips: ['Ofertas', 'Cómo comprar'],
    };
  }
  if (has(n, /\b(asesor|humano|persona|hablar|whatsapp|wasap|contactar|contacto|llamar|escribir)\b/)) {
    return { text: 'Claro, te atiende una persona por WhatsApp. Toca el botón y te respondemos en cuanto podamos. 💬', whatsapp: 'Hola, quiero hablar con un asesor.' };
  }
  if (has(n, /\b(colecciones|categorias|catalogo|que (venden|tienen|manejan|hay))\b/) && !findCollection(n, products)) {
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

  const COMBO = 'Lleva 3 productos y el 4.º va al 50 %. El descuento se aplica al de menor precio, o a cualquiera si los 4 cuestan lo mismo. Escríbenos por WhatsApp para armar tu combo.';
  if (config.combo && has(n, /\b(combo|cuarto|4to|4o|tres|3x4|3 x 4|50)\b/) && has(n, /\b(combo|promo|promocion|descuento|oferta|50|cuarto|4to)\b/)) {
    return { text: `🎁 ${COMBO}`, chips: ['Ofertas', 'Hablar por WhatsApp'], whatsapp: 'Hola, quiero armar un combo: llevo 3 y el 4.º al 50 %.' };
  }
  if (has(n, /\b(oferta|ofertas|descuento|descuentos|rebaja|rebajas|promo|promocion|promociones)\b/)) {
    const deals = available.filter((p) => p.discount > 0).sort((a, b) => b.discount - a.discount);
    return deals.length
      ? { text: `${config.combo ? `🎁 ${COMBO}\n\n` : ''}Estas son las ofertas que hay ahora (${deals.length}):`, products: deals.slice(0, 4), chips: ['Cómo comprar'], whatsapp: 'Hola, quiero información de las ofertas.' }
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
  const collection = findCollection(n, products);
  if (collection && !budget) {
    const words = normalize(collection).replace(/[^a-z0-9ñ\s]/g, ' ').split(/\s+/).map(stem);
    const extra = keywords(n).filter((t) => !words.some((w) => w.includes(t) || t.includes(w)));
    // Palabras desconocidas (typos) que no coinciden con ningún producto no cuentan.
    if (!extra.length || !found.length) {
      const mine = products.filter((p) => p.collection === collection && p.stock > 0);
      const link: ReplyLink = { label: `Ver todo ${collection}`, route: '/', query: { coleccion: collection } };
      if (mine.length) {
        const best = [...mine].sort((a, b) => b.discount - a.discount || b.stock - a.stock);
        return {
          text: `¡Sí! Tenemos ${mine.length} producto${mine.length === 1 ? '' : 's'} de ${collection} disponible${mine.length === 1 ? '' : 's'}${mine.length > 4 ? '. Te muestro algunos:' : ':'}`,
          products: best.slice(0, 4),
          links: mine.length > 4 ? [link] : undefined,
          whatsapp: `Hola, quiero información de los productos de ${collection}.`,
        };
      }
      return {
        text: `Los de ${collection} están agotados por ahora, pero pronto incluiremos más. Mientras tanto, mira estas opciones:`,
        products: suggestions(products),
        chips: countBy(products, 'collection').slice(0, 4).map((c) => c.name),
        whatsapp: `Hola, quiero que me avisen cuando haya productos de ${collection}.`,
      };
    }
  }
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

  if (!keywords(n).length) {
    return {
      text: 'No te entendí bien. Escríbeme el nombre de un producto, una colección (Harry Potter, Marvel…) o una categoría (llaveros, imanes…). También puedo pasarte con una persona.',
      chips: ['Ofertas', 'Cajas sorpresa', 'Hablar por WhatsApp'],
    };
  }
  // Preguntas de tipo "cómo / cuándo / dónde..." que no son un producto: pasa con una persona.
  if (/^(como|cuando|donde|por que|porque|cual|cuales|que pasa|se puede|puedo|pueden|hacen|aceptan)\b/.test(n)) {
    return handoff('Esa duda prefiero que te la resuelva una persona para no darte información equivocada. Toca el botón y te respondemos por WhatsApp. 💬');
  }
  const what = input.trim().slice(0, 40);
  return {
    text: `Por ahora no tenemos "${what}", pero pronto lo incluiremos. Mientras tanto, mira estas opciones:`,
    products: suggestions(products),
    chips: countBy(products, 'collection').slice(0, 4).map((c) => c.name),
    whatsapp: `Hola, busco esto y no lo encontré en la tienda: ${input.trim().slice(0, 120)}`,
  };
}
