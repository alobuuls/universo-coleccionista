import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../core/catalog.service';
import { CatalogItem } from '../core/product';
import { AddToCart } from './add-to-cart';
import { Carousel } from './carousel';
import { DealPin } from './deal-pin';
import { LikeButton } from './like-button';
import { Price } from './price';
import { ShareButton } from './share-button';
import { Tag } from './tag';

@Component({
  selector: 'app-product-card',
  imports: [AddToCart, Carousel, DealPin, LikeButton, Price, ShareButton, Tag, RouterLink],
  template: `
    <article (pointerdown)="activate()" (focusin)="activate()" [class.is-new]="product().tag === 'Nuevo'" [class.is-featured]="product().tag === 'Destacado'" [class.is-last]="product().tag === 'Última unidad'" [class.is-soldout]="product().sold">
      @if (product().sold) {
        <span class="sold">Agotado</span>
      } @else if (product().discount) {
        <app-deal-pin [discount]="product().discount" />
      }
      @if (product().tag; as tag) {
        <app-tag class="tag" [class.below]="product().discount" [kind]="tag" />
      }
      <app-share-button class="share" [product]="product()" [compact]="true" />
      <app-like-button class="like" [product]="product()" [compact]="true" />
      <app-carousel
        [images]="product().images"
        [alt]="product().name"
        [link]="['/producto', product().id]"
        [eager]="eager()"
        [transitionName]="catalog.activeId() === product().id ? 'product-image' : ''"
      />
      <app-add-to-cart class="cart" [product]="product()" [compact]="true" />
      <a class="info" [routerLink]="['/producto', product().id]">
        <h3>{{ product().name }}</h3>
        <p class="meta">{{ product().collection ?? product().category }}</p>
        <app-price class="price" [product]="product()" />
      </a>
    </article>
  `,
  styles: `
    :host, article { display: flex; flex-direction: column; height: 100%; }
    article {
      position: relative;
      background: var(--surface); border-radius: var(--radius); padding: 8px;
      transition: translate .3s var(--ease), box-shadow .3s var(--ease);
    }
    @media (hover: hover) {
      article:hover { translate: 0 -4px; box-shadow: 0 16px 32px -16px rgb(31 27 58 / .28); }
    }
    .sold { position: absolute; top: 16px; left: 16px; z-index: 2; padding: 5px 12px; border-radius: 999px; background: var(--ink); color: var(--bg); font-size: .78rem; font-weight: 700; pointer-events: none; }
    .tag { position: absolute; top: 16px; left: 16px; z-index: 2; pointer-events: none; }
    .tag.below { top: 52px; }
    .is-soldout app-carousel, .is-soldout .info { opacity: .45; filter: grayscale(.9); transition: opacity .3s var(--ease), filter .3s var(--ease); }
    .is-soldout:hover app-carousel, .is-soldout:hover .info { opacity: .7; }
    .is-new { outline: 3px solid #ff2d55; }
    .is-featured { outline: 3px solid #b012c4; }
    .is-last { outline: 3px solid #00897b; }
    .share { position: absolute; top: 14px; right: 14px; z-index: 2; }
    .cart { position: absolute; right: 14px; bottom: 14px; z-index: 2; width: auto; }
    .info { padding-right: 56px !important; }
    .like { position: absolute; top: 66px; right: 14px; z-index: 2; }
    app-carousel { border-radius: calc(var(--radius) - 6px); }
    .info { flex: 1; display: flex; flex-direction: column; gap: 4px; padding: 12px 6px 6px; border-radius: 8px; }
    h3 {
      font: 600 .98rem/1.3 var(--font-body);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    }
    p { margin: 0; }
    .meta { color: var(--muted); font-size: .85rem; }
    .price { margin-top: auto; padding-top: 6px; font-size: 1rem; }
  `,
})
export class ProductCard {
  readonly product = input.required<CatalogItem>();
  readonly eager = input(false);
  protected readonly catalog = inject(CatalogService);

  protected activate() {
    this.catalog.activeId.set(this.product().id);
  }
}
