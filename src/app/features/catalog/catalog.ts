import { httpResource } from '@angular/common/http';
import { Component, computed, effect, ElementRef, inject, input, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { CatalogService, PAGE_SIZE } from '../../core/catalog.service';
import { countBy, filterProducts, Filters, normalize, Sort, suggest } from '../../core/catalog.utils';
import { STORE_NAME } from '../../core/contact';
import { whatsappUrl } from '../../core/contact';
import { formatDeadline, Offers } from '../../core/offers';
import { Seo } from '../../core/seo';
import { ProductCard } from '../../shared/product-card';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule, MatSelectModule, MatTooltipModule],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  protected readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);

  // Los filtros viven en la URL: se pueden compartir y sobreviven al botón "atrás".
  readonly q = input<string>();
  readonly coleccion = input<string>();
  /** Uno o varios: ?categoria=Llavero&categoria=Hogar */
  readonly categoria = input<string | string[]>();
  readonly tienda = input<string | string[]>();
  readonly orden = input<Sort>();
  readonly descuentos = input<string>();

  protected readonly filters = computed<Filters>(() => ({
    q: this.q() ?? '',
    collection: this.coleccion() ?? '',
    categories: [this.categoria() ?? []].flat(),
    stores: [this.tienda() ?? []].flat(),
    sort: this.orden() ?? 'aleatorio',
    onSale: this.descuentos() === '1',
  }));

  protected readonly results = computed(() => filterProducts(this.catalog.products(), this.filters()));
  protected readonly suggestions = computed(() => (this.results().length ? [] : suggest(this.catalog.products(), this.filters())));
  protected readonly collections = computed(() => countBy(this.catalog.products(), 'collection'));
  protected readonly categories = computed(() => countBy(this.catalog.products(), 'category'));
  protected readonly stores = computed(() => countBy(this.catalog.products(), 'stores'));
  // Imágenes elegidas a mano en public/data/portadas.json; si falta, se usa la precargada.
  private readonly covers = httpResource<Record<string, Record<string, string>>>(() => ({ url: 'data/portadas.json', headers: { 'Cache-Control': 'no-cache' } }));

  protected cover(group: 'colecciones' | 'categorias', name: string) {
    const list = this.covers.hasValue() ? this.covers.value()[group] : undefined;
    const match = Object.entries(list ?? {}).find(([key]) => normalize(key) === normalize(name));
    return match?.[1] || 'img/portada.svg';
  }

  protected useDefault(event: Event) {
    const img = event.target as HTMLImageElement;
    if (!img.src.endsWith('img/portada.svg')) img.src = 'img/portada.svg';
  }

  protected readonly filtered = computed(() => {
    const f = this.filters();
    return !!(f.q || f.collection || f.onSale || f.categories.length || f.stores.length);
  });

  // Scroll infinito: empieza con 25 y suma 25 al acercarse al final.
  private readonly filterKey = computed(() => JSON.stringify(this.filters()));
  private readonly visible = computed(() => {
    const paging = this.catalog.paging();
    return paging.key === this.filterKey() ? paging.count : PAGE_SIZE;
  });
  protected readonly shown = computed(() => this.results().slice(0, this.visible()));
  private readonly sentinel = viewChild<ElementRef<HTMLElement>>('sentinel');

  constructor() {
    inject(Seo).set({
      title: STORE_NAME,
      description: 'Llaveros, cajas sorpresa y artículos de colección de Harry Potter, One Piece, Naruto, Disney, Sanrio y más en Colombia.',
      keywords: ['coleccionables', 'llaveros', 'cajas sorpresa', 'Harry Potter', 'One Piece', 'Naruto', 'Disney', 'Sanrio', 'Miniso', 'Colombia'],
      image: 'img/compartir.png',
      path: '',
    });
    effect((onCleanup) => {
      const el = this.sentinel()?.nativeElement;
      const count = this.visible();
      const key = this.filterKey();
      if (!el) return;
      // Se crea de nuevo tras cada tanda, por si el final sigue a la vista.
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          this.catalog.paging.set({ key, count: count + PAGE_SIZE });
        },
        { rootMargin: '400px' },
      );
      observer.observe(el);
      onCleanup(() => observer.disconnect());
    });
  }

  protected set(param: 'q' | 'coleccion' | 'categoria' | 'tienda' | 'orden' | 'descuentos', value: string | string[]) {
    this.router.navigate([], {
      queryParams: {
        [param]: value.length ? value : null,
        // "Descuentos" y las colecciones se excluyen: al marcar una se desmarca la otra.
        // Elegir una colección limpia la categoría y la tienda (y los descuentos).
        ...(param === 'coleccion' && value.length ? { descuentos: null, categoria: null, tienda: null } : {}),
        ...(param === 'descuentos' && value.length ? { coleccion: null } : {}),
        // Cambiar la categoría o la tienda vuelve a "Todo" en la repisa de colecciones.
        ...(param === 'categoria' || param === 'tienda' ? { coleccion: null, descuentos: null } : {}),
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
      // Evita que la página salte arriba en cada tecla o filtro.
      scroll: 'manual',
    });
  }

  /** Unidades con descuento: el número que se ve sobre "Descuentos". */
  protected readonly offers = inject(Offers);
  protected readonly until = formatDeadline;
  protected readonly comboUrl = whatsappUrl('Hola Uc Shop, quiero armar un combo: llevo 3 productos y el 4.º al 50 %. Estos son los que me gustan: ',);
  protected readonly pad = (n: number) => String(n).padStart(2, '0');

  /**
   * Cartel de ofertas: solo si de verdad hay productos con descuento y las ofertas siguen vigentes.
   * Con fecha límite (ofertas.json) se muestra hasta esa fecha; sin ella, solo en diciembre.
   */
  protected readonly promo = computed(
    () => this.offers.active() && this.saleCount() > 0 && (!!this.offers.deadline() || new Date().getMonth() === 11),
  );
  /** Menos de un día: el cartel avisa que son las últimas horas. */
  protected readonly urgent = computed(() => {
    const left = this.offers.left();
    return !!left && left.total < 86_400_000;
  });
  protected readonly clockLabel = computed(() => {
    const t = this.offers.left();
    if (!t) return '';
    const unit = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
    return `Quedan ${unit(t.days, 'día', 'días')}, ${unit(t.hours, 'hora', 'horas')} y ${unit(t.minutes, 'minuto', 'minutos')}`;
  });
  protected readonly maxSale = computed(() => Math.max(0, ...this.catalog.products().filter((p) => !p.sold).map((p) => p.discount)));

  protected readonly saleCount = computed(() => this.catalog.products().reduce((n, p) => n + (p.discount > 0 ? p.stock : 0), 0));

  protected all() {
    this.router.navigate([], { queryParams: { coleccion: null, descuentos: null }, queryParamsHandling: 'merge', replaceUrl: true, scroll: 'manual' });
  }

  protected clear() {
    this.router.navigate([], { queryParams: {}, replaceUrl: true, scroll: 'manual' });
  }
}
