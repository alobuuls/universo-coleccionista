import { httpResource } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { toCatalog } from './catalog.utils';
import { Offers } from './offers';
import { Product } from './product';

export const PAGE_SIZE = 25;

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly resource = httpResource<Product[]>(() => ({ url: 'data/db.json', headers: { 'Cache-Control': 'no-cache' } }));
  private readonly offers = inject(Offers);

  // Se espera a saber la fecha límite de las ofertas para no mostrar un descuento que ya terminó.
  readonly products = computed(() =>
    this.resource.hasValue() && !this.offers.loading() ? toCatalog(this.resource.value(), this.offers.active()) : [],
  );
  readonly loading = computed(() => this.resource.isLoading() || this.offers.loading());
  readonly error = this.resource.error;

  /** Cuántos productos se han cargado con el scroll (se conserva al volver del detalle). */
  readonly paging = signal({ key: '', count: PAGE_SIZE });

  /** Producto abierto por última vez: su imagen es la que "vuela" entre páginas. */
  readonly activeId = signal('');

  reload() {
    this.resource.reload();
  }
}
