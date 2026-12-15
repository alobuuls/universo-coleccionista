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
  /** Muestra la etiqueta "Destacado". */
  featured?: boolean;
  /** Página de donde salió la foto. */
  sourceUrl?: string;
}

/** Producto ya preparado para mostrar. */
export interface CatalogItem extends Product {
  discount: number;
  /** Lo que paga el cliente. */
  finalPrice: number;
  /** Ids de todos los registros iguales, para que sus enlaces sigan funcionando. */
  ids: string[];
  /** Unidades disponibles (registros iguales sin vender). */
  stock: number;
  /** Tienda de cada unidad disponible (con repetidos), para contar por tienda. */
  unitStores: string[];
  /** Marca de la tienda, sin la sede. */
  stores: string[];
  /** Nuevo: de los últimos registrados. Destacado: "featured". Última unidad: algunos de los que solo tienen 1. */
  tag?: 'Nuevo' | 'Destacado' | 'Última unidad';
  /** El enlace lleva a un producto parecido, no exactamente a este. */
  sourceSimilar: boolean;
}

export const MAX_IMAGES = 10;
export const PLACEHOLDER = 'img/sin-foto.svg';
