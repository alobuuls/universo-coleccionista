import { httpResource } from '@angular/common/http';
import { Component, computed, effect, ElementRef, inject, input, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { CatalogService, PAGE_SIZE } from '../../core/catalog.service';
import { countBy, filterProducts, Filters, normalize, Sort } from '../../core/catalog.utils';
import { ProductCard } from '../../shared/product-card';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule, MatSelectModule],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  protected readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);

  // Los filtros viven en la URL: se pueden compartir y sobreviven al botón "atrás".
  readonly q = input<string>();
  readonly coleccion = input<string>();
  readonly categoria = input<string>();
  readonly orden = input<Sort>();

  protected readonly filters = computed<Filters>(() => ({
    q: this.q() ?? '',
    collection: this.coleccion() ?? '',
    category: this.categoria() ?? '',
    sort: this.orden() ?? 'recientes',
  }));

  protected readonly results = computed(() => filterProducts(this.catalog.products(), this.filters()));
  protected readonly collections = computed(() => countBy(this.catalog.products(), 'collection'));
  protected readonly categories = computed(() => countBy(this.catalog.products(), 'category'));
  // Imágenes elegidas a mano en public/data/portadas.json; si falta, se usa la precargada.
  private readonly covers = httpResource<Record<string, Record<string, string>>>(() => 'data/portadas.json');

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
    return !!(f.q || f.collection || f.category);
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

  protected set(param: 'q' | 'coleccion' | 'categoria' | 'orden', value: string) {
    this.router.navigate([], {
      queryParams: { [param]: value || null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
      // Evita que la página salte arriba en cada tecla o filtro.
      scroll: 'manual',
    });
  }

  protected clear() {
    this.router.navigate([], { queryParams: {}, replaceUrl: true, scroll: 'manual' });
  }
}
