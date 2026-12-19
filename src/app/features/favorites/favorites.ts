import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/catalog.service';
import { STORE_NAME } from '../../core/contact';
import { LikesService } from '../../core/likes';
import { Seo } from '../../core/seo';
import { ProductCard } from '../../shared/product-card';

@Component({
  selector: 'app-favorites',
  imports: [ProductCard, RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div class="page">
      <h1>Mis me gusta</h1>
      <p class="note">Se guardan en este navegador.</p>
      @if (catalog.loading()) {
        <p>Cargando…</p>
      } @else if (products().length) {
        <ul>
          @for (p of products(); track p.id) {
            <li><app-product-card [product]="p" /></li>
          }
        </ul>
      } @else {
        <div class="empty">
          <mat-icon aria-hidden="true">favorite_border</mat-icon>
          <h2>Aún no has marcado ningún producto</h2>
          <p>Toca el corazón en los que te gusten y aparecerán aquí.</p>
          <a mat-flat-button routerLink="/">Ver productos</a>
        </div>
      }
    </div>
  `,
  styles: `
    .page { width: min(1200px, 100% - 32px); margin-inline: auto; padding: 24px 0 48px; }
    h1 { margin-bottom: 4px; }
    .note { margin: 0 0 20px; color: var(--muted); }
    ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(240px, calc(50% - 8px)), 1fr)); gap: 16px; list-style: none; margin: 0; padding: 0; }
    .empty { text-align: center; padding: 48px 0; }
    .empty mat-icon { width: 48px; height: 48px; font-size: 48px; color: #e6004c; }
    .empty p { color: var(--muted); }
  `,
})
export default class Favorites {
  protected readonly catalog = inject(CatalogService);
  private readonly likes = inject(LikesService);
  protected readonly products = computed(() => this.likes.pick(this.catalog.products()).filter((p) => !p.sold));

  constructor() {
    inject(Seo).set({
      title: `Mis me gusta · ${STORE_NAME}`,
      description: 'Los productos que marcaste con me gusta.',
      keywords: ['coleccionables', STORE_NAME],
      image: 'img/compartir.png',
      path: 'favoritos',
    });
  }
}
