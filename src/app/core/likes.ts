import { inject, Injectable, signal } from '@angular/core';
import { Analytics } from './analytics';
import { CatalogItem } from './product';

const KEY = 'me-gusta';

/** Los "me gusta" se guardan en el navegador de cada visitante; no hay servidor. */
@Injectable({ providedIn: 'root' })
export class LikesService {
  private readonly analytics = inject(Analytics);
  /** Ids en el orden en que se marcaron. */
  readonly ids = signal<string[]>(this.saved());

  constructor() {
    // Si la tienda está abierta en otra pestaña, ambas quedan iguales.
    window.addEventListener('storage', (event) => {
      if (event.key === KEY) this.ids.set(this.saved());
    });
  }

  // Un producto agrupa varias unidades: basta con que una esté marcada.
  has(product: CatalogItem) {
    return product.ids.some((id) => this.ids().includes(id));
  }

  toggle(product: CatalogItem) {
    const liked = this.has(product);
    const others = this.ids().filter((id) => !product.ids.includes(id));
    const next = liked ? others : [...others, product.id];
    this.ids.set(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Sin almacenamiento duran lo que dure la visita.
    }
    if (!liked) this.analytics.count({ path: `me-gusta/${product.id}`, title: product.name, event: true });
  }

  /** Los marcados que siguen en el catálogo, el más reciente primero. */
  pick(products: CatalogItem[]): CatalogItem[] {
    const found = [...this.ids()].reverse().map((id) => products.find((p) => p.ids.includes(id)));
    return [...new Set(found.filter((p): p is CatalogItem => !!p))];
  }

  private saved(): string[] {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
      return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  }
}
