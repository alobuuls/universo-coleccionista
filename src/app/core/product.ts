export interface Product {
  id: string;
  name: string;
  price: number;
  /** Porcentaje de descuento sobre `price` (0 = sin oferta). */
  discount?: number;
  store: string;
  category: string;
  collection: string | null;
  weight: number | string | null;
  /** Entre 1 y 10 URLs (locales o externas). */
  images: string[];
  /** La foto es de un producto parecido, no exactamente este. */
  referenceImage?: boolean;
  sold?: boolean;
  /** Página de donde salió la foto. */
  sourceUrl?: string;
}

/** Producto ya preparado para mostrar. */
export interface CatalogItem extends Product {
  discount: number;
  /** Lo que paga el cliente. */
  finalPrice: number;
  /** El enlace lleva a un producto parecido, no exactamente a este. */
  sourceSimilar: boolean;
}

export const MAX_IMAGES = 10;
export const PLACEHOLDER = 'img/sin-foto.svg';
