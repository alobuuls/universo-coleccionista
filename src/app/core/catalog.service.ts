import { httpResource } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { toCatalog } from './catalog.utils';
import { Product } from './product';

export const PAGE_SIZE = 25;

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly resource = httpResource<Product[]>(() => ({ url: 'data/db.json', headers: { 'Cache-Control': 'no-cache' } }));

  readonly products = computed(() =>
    this.resource.hasValue() ? toCatalog(this.resource.value()) : [],
  );
  readonly loading = this.resource.isLoading;
  readonly error = this.resource.error;

  /** Cuántos productos se han cargado con el scroll (se conserva al volver del detalle). */
  readonly paging = signal({ key: '', count: PAGE_SIZE });

  /** Producto abierto por última vez: su imagen es la que "vuela" entre páginas. */
  readonly activeId = signal('');

  reload() {
    this.resource.reload();
  }
}
