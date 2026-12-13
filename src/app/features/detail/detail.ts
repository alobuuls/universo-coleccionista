import { CurrencyPipe, DOCUMENT, Location } from '@angular/common';
import { Component, computed, effect, inject, input, viewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { Analytics } from '../../core/analytics';
import { CatalogService } from '../../core/catalog.service';
import { buyUrl, STORE_NAME } from '../../core/contact';
import { CatalogItem } from '../../core/product';
import { Carousel } from '../../shared/carousel';
import { DealPin } from '../../shared/deal-pin';
import { Price } from '../../shared/price';
import { ProductCard } from '../../shared/product-card';
import { ShareButton } from '../../shared/share-button';

@Component({
  selector: 'app-detail',
  imports: [Carousel, DealPin, Price, ProductCard, ShareButton, CurrencyPipe, RouterLink, MatButtonModule, MatIconModule],
  templateUrl: './detail.html',
  styleUrl: './detail.scss',
})
export class Detail {
  protected readonly catalog = inject(CatalogService);
  private readonly location = inject(Location);
  private readonly router = inject(Router);

  readonly id = input.required<string>();
  private readonly carousel = viewChild<Carousel>('gallery');

  protected readonly product = computed(() => this.catalog.products().find((p) => p.id === this.id()));
  protected readonly related = computed(() => {
    const current = this.product();
    if (!current) return [];
    const others = this.catalog.products().filter((p) => p.id !== current.id);
    const same = others.filter((p) => current.collection && p.collection === current.collection);
    const similar = others.filter((p) => p.category === current.category && !same.includes(p));
    return [...same, ...similar].slice(0, 4);
  });

  private readonly document = inject(DOCUMENT);
  private readonly analytics = inject(Analytics);

  protected countBuy(product: CatalogItem) {
    this.analytics.count({ path: `comprar/${product.id}`, title: product.name, event: true });
  }

  protected whatsapp(product: CatalogItem) {
    return buyUrl(product, new URL(`producto/${product.id}`, this.document.baseURI).href);
  }

  constructor() {
    const title = inject(Title);
    effect(() => {
      const p = this.product();
      if (p) title.setTitle(`${p.name} · ${STORE_NAME}`);
    });
    effect(() => this.catalog.activeId.set(this.id()));
  }

  protected show(i: number) {
    this.carousel()?.go(i);
  }

  protected back() {
    // Si se entró directo por el enlace no hay historial dentro de la tienda.
    if (history.state?.navigationId > 1) this.location.back();
    else this.router.navigateByUrl('/');
  }
}
