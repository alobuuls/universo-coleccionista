import { CatalogItem } from './product';

export const STORE_NAME = 'Universo Coleccionista';
export const WHATSAPP = { number: '573108098793', label: '+57 310 809 8793' };
export const FACEBOOK = 'https://www.facebook.com/universo_coleccionista.shop';
export const INSTAGRAM = 'https://www.instagram.com/universo_coleccionista.shop/';

export const whatsappUrl = (text: string) =>
  `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(text)}`;

export function buyUrl(product: CatalogItem, link: string) {
  const price = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(product.finalPrice);
  return whatsappUrl(`Hola, quiero comprar este producto: ${product.name}\nPrecio: $${price}\n${link}`);
}
