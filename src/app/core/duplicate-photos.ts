// Sin imports a propósito: lo usan la tienda y scripts/vistas-previas.mjs.

export interface Photographed {
  id: string;
  name: string;
  category: string;
  collection: string | null;
  images: string[];
  referenceImage?: boolean;
}

/** Los dibujos .svg son relleno, no fotos. */
const isPhoto = (src: string) => !!src && !/\.svg($|\?)/i.test(src);

/** Número estable a partir del texto: la foto "aleatoria" no cambia al recargar. */
const hash = (text: string) => [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * Cuando varios productos se llaman exactamente igual, el primero conserva su foto
 * y los demás usan otra como portada: primero otra foto del mismo producto y, si no hay,
 * una al azar de la misma categoría (marcada como foto de referencia).
 */
export function spreadPhotos<T extends Photographed>(products: T[]): T[] {
  const groups = new Map<string, T[]>();
  for (const p of products) {
    const key = p.name.trim().toLowerCase();
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }

  const changed = new Map<T, T>();
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const used = new Set<string>();
    const own = [...new Set(group.flatMap((p) => p.images.filter(isPhoto)))];

    for (const p of group) {
      const cover = p.images.find(isPhoto);
      if (cover && !used.has(cover)) {
        used.add(cover);
        continue;
      }

      let pick = own.find((src) => !used.has(src));
      let borrowed = false;
      if (!pick) {
        const others = products.filter((o) => !group.includes(o) && o.category === p.category);
        const close = others.filter((o) => p.collection && o.collection === p.collection);
        for (const pool of [close, others]) {
          const free = pool.flatMap((o) => o.images.filter(isPhoto)).filter((src) => !used.has(src) && !own.includes(src));
          if (free.length) {
            pick = free[hash(p.id) % free.length];
            borrowed = true;
            break;
          }
        }
      }
      if (!pick) continue;

      used.add(pick);
      const rest = borrowed ? [] : p.images.filter((src) => isPhoto(src) && !used.has(src));
      changed.set(p, { ...p, images: [pick, ...rest], referenceImage: borrowed || p.referenceImage });
    }
  }
  return products.map((p) => changed.get(p) ?? p);
}
