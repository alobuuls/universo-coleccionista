import { CatalogItem } from './product';

export const STORE_NAME = 'Uc Shop';
/** Pedidos y compras: lo atiende una persona. */
export const WHATSAPP = { number: '573018999779', label: '+57 301 899 9779' };
/** Dudas e información: lo atiende el asistente automático. */
export const WHATSAPP_BOT = { number: '573011441633', label: '+57 301 144 1633' };
export const FACEBOOK = 'https://www.facebook.com/uc.shop.col';
export const INSTAGRAM = 'https://www.instagram.com/uc.shop.col/';

export const whatsappUrl = (text: string) =>
  `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(text)}`;

export const botUrl = (text: string) =>
  `https://wa.me/${WHATSAPP_BOT.number}?text=${encodeURIComponent(text)}`;

/** Dirección del bot que guarda y gasta los códigos de descuento. */
export const CODES_API = 'https://uc-shop-whatsapp.ucshop.workers.dev';

export interface AppliedCode {
  code: string;
  percent: number;
}

/** Precio con el código aplicado sobre el precio final (que ya trae la oferta, si la hay). */
export const priceWithCode = (finalPrice: number, percent: number) => Math.round(finalPrice * (1 - percent / 100));

export function buyUrl(product: CatalogItem, link: string, applied?: AppliedCode | null) {
  const money = (n: number) => new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(n);
  const lines = [`Hola, quiero comprar este producto: ${product.name}`];
  if (applied) {
    lines.push(`Precio con mi código: $${money(priceWithCode(product.finalPrice, applied.percent))} (antes $${money(product.finalPrice)})`);
    lines.push(`Código de descuento: ${applied.code} (-${applied.percent}%)`);
  } else {
    lines.push(`Precio: $${money(product.finalPrice)}`);
  }
  lines.push(link);
  return whatsappUrl(lines.join('\n'));
}
