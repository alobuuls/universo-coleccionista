import { CatalogItem } from './product';

export const STORE_NAME = 'Uc Shop';
export const WHATSAPP = { number: '573011441633', label: '+57 301 144 1633' };
export const FACEBOOK = 'https://www.facebook.com/uc.shop.col';
export const INSTAGRAM = 'https://www.instagram.com/uc.shop.col/';

export const whatsappUrl = (text: string) =>
  `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(text)}`;

export function buyUrl(product: CatalogItem, link: string) {
  const price = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(product.finalPrice);
  return whatsappUrl(`Hola, quiero comprar este producto: ${product.name}\nPrecio: $${price}\n${link}`);
}
