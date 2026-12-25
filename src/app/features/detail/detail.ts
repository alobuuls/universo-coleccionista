import { CurrencyPipe, DOCUMENT, Location } from '@angular/common';
import { Component, computed, effect, inject, input, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { Analytics } from '../../core/analytics';
import { CatalogService } from '../../core/catalog.service';
import { buyUrl, priceWithCode, STORE_NAME } from '../../core/contact';
import { Coupon } from '../../core/coupon';
import { CatalogItem } from '../../core/product';
import { Seo } from '../../core/seo';
import { AddToCart } from '../../shared/add-to-cart';
import { Carousel } from '../../shared/carousel';
import { DealPin } from '../../shared/deal-pin';
import { LikeButton } from '../../shared/like-button';
import { Lightbox, LightboxData } from '../../shared/lightbox';
import { Price } from '../../shared/price';
import { ProductCard } from '../../shared/product-card';
import { ShareButton } from '../../shared/share-button';
import { Tag } from '../../shared/tag';
import { SocialIcon } from '../../shared/social-icon';

@Component({
  selector: 'app-detail',
  imports: [AddToCart, Carousel, DealPin, LikeButton, Price, ProductCard, ShareButton, SocialIcon, Tag, CurrencyPipe, RouterLink, MatButtonModule, MatIconModule],
  templateUrl: './detail.html',
  styleUrl: './detail.scss',
})
export class Detail {
  protected readonly catalog = inject(CatalogService);
  private readonly location = inject(Location);
  private readonly router = inject(Router);

  readonly id = input.required<string>();
  private readonly carousel = viewChild<Carousel>('gallery');

  protected readonly product = computed(() => this.catalog.products().find((p) => p.ids.includes(this.id())));
  protected readonly related = computed(() => {
    const current = this.product();
    if (!current) return [];
    const others = this.catalog.products().filter((p) => p.id !== current.id && !p.sold);
    const same = others.filter((p) => current.collection && p.collection === current.collection);
    const similar = others.filter((p) => p.category === current.category && !same.includes(p));
    return [...same, ...similar].slice(0, 4);
  });

  protected readonly coupon = inject(Coupon);
  protected readonly priceWithCode = priceWithCode;
  private readonly document = inject(DOCUMENT);
  private readonly analytics = inject(Analytics);

  private readonly dialog = inject(MatDialog);

  protected enlarge(product: CatalogItem, start: number) {
    this.dialog.open<Lightbox, LightboxData>(Lightbox, {
      data: { images: product.images, alt: product.name, start },
      width: 'min(94vw, 88vh)',
      maxWidth: '94vw',
      ariaLabel: `Fotos de ${product.name}`,
    });
  }

  protected countBuy(product: CatalogItem) {
    this.analytics.count({ path: `comprar/${product.id}`, title: product.name, event: true });
  }

  protected whatsapp(product: CatalogItem) {
    return buyUrl(product, new URL(`producto/${product.id}`, this.document.baseURI).href, this.codeFor(product));
  }

  /** El código aplicado, solo si vale para este producto (los códigos regalo pueden ser de algunos productos). */
  protected codeFor(product: CatalogItem) {
    const c = this.coupon.applied();
    return c && (!c.ids || c.ids.some((id) => product.ids.includes(id))) && (!c.maxPrice || product.finalPrice < c.maxPrice) ? c : null;
  }

  protected async applyCode(event: Event, value: string) {
    event.preventDefault();
    await this.coupon.apply(value);
  }

  /** Sin código: el enlace funciona normal. Con código: primero se gasta (una sola vez) y luego se abre WhatsApp. */
  protected async buy(event: Event, product: CatalogItem) {
    if (!this.codeFor(product)) {
      this.countBuy(product);
      return;
    }
    event.preventDefault();
    const url = this.whatsapp(product); // con el código, antes de gastarlo
    // Se abre la pestaña de inmediato para que el navegador no la bloquee.
    const tab = window.open('', '_blank');
    if (await this.coupon.redeem(product.id, product.name, product.ids)) {
      this.countBuy(product);
      if (tab) tab.location.href = url;
      else window.location.assign(url);
    } else {
      tab?.close();
    }
  }

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const p = this.product();
      if (!p) return;
      seo.set({
        title: p.name,
        description: `${p.name} por $${p.finalPrice.toLocaleString('es-CO')} en ${STORE_NAME}.`,
        keywords: [p.name, p.collection ?? '', p.category, 'coleccionables', 'Colombia'],
        image: p.images[0],
        path: `producto/${p.id}`,
      });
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
