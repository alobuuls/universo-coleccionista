import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { Cart } from '../../core/cart';
import { CatalogService } from '../../core/catalog.service';
import { Offers } from '../../core/offers';
import { SocialIcon } from '../../shared/social-icon';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, MatButtonModule, MatIconModule, RouterLink, SocialIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <h1>Mi carrito</h1>

      @if (catalog.loading()) {
        <p>Cargando…</p>
      } @else if (!cart.lines().length) {
        <div class="empty">
          <mat-icon aria-hidden="true">shopping_cart</mat-icon>
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos y te enviamos tu pedido por WhatsApp.</p>
          <a mat-flat-button routerLink="/">Ver productos</a>
        </div>
      } @else {
        @if (offers.cuarto()) {
          <p class="combo" role="status">
            <mat-icon aria-hidden="true">redeem</mat-icon>
            @if (cart.discount() > 0 && cart.missing() === 3) {
              <span><strong>¡Promo aplicada!</strong> Te ahorras {{ cart.discount() | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}. El más barato de cada 4 va al 50 %.</span>
            } @else if (cart.missing() > 0) {
              <span>Agrega <strong>{{ cart.missing() }}</strong> {{ cart.missing() === 1 ? 'producto más' : 'productos más' }} y el más barato de los 4 va al <strong>50 %</strong>.</span>
            } @else {
              <span><strong>¡Promo aplicada!</strong> Te ahorras {{ cart.discount() | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}.</span>
            }
          </p>
        }

        <ul class="lines">
          @for (l of cart.lines(); track l.item.id) {
            <li [class.gone]="l.qty === 0">
              <a [routerLink]="['/producto', l.item.id]" class="img"><img [src]="l.item.images[0]" alt="" loading="lazy" /></a>
              <div class="body">
                <a [routerLink]="['/producto', l.item.id]" class="name">{{ l.item.name }}</a>
                <span class="unit">{{ l.item.finalPrice | currency: 'COP' : 'symbol-narrow' : '1.0-0' }} c/u</span>
                @if (l.qty === 0) {
                  <span class="warn">Agotado: no se incluye en tu pedido.</span>
                } @else if (l.wanted > l.qty) {
                  <span class="warn">Solo quedan {{ l.qty }}; ajustamos tu cantidad.</span>
                }
                @if (l.qty > 0) {
                  <div class="stepper" role="group" [attr.aria-label]="'Cantidad de ' + l.item.name">
                    <button mat-icon-button type="button" aria-label="Quitar una unidad" [disabled]="l.qty <= 1" (click)="cart.set(l.item, l.qty - 1)"><mat-icon>remove</mat-icon></button>
                    <output aria-live="polite">{{ l.qty }}</output>
                    <button mat-icon-button type="button" aria-label="Agregar una unidad" [disabled]="l.qty >= l.item.stock" (click)="cart.add(l.item)"><mat-icon>add</mat-icon></button>
                    @if (l.qty >= l.item.stock) { <small>máx. {{ l.item.stock }}</small> }
                  </div>
                }
              </div>
              <div class="sum">
                @if (l.qty > 0) {
                  @if (l.combo) { <del>{{ l.item.finalPrice * l.qty | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</del> }
                  <strong>{{ l.total | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</strong>
                  @if (l.combo) { <span class="tagc">−{{ l.combo | currency: 'COP' : 'symbol-narrow' : '1.0-0' }} promo</span> }
                }
                <button mat-icon-button type="button" [attr.aria-label]="'Quitar ' + l.item.name" (click)="cart.remove(l.item)"><mat-icon>delete_outline</mat-icon></button>
              </div>
            </li>
          }
        </ul>

        <section class="total" aria-label="Resumen del pedido">
          <dl>
            <div><dt>Productos</dt><dd>{{ cart.count() }}</dd></div>
            @if (cart.discount()) {
              <div><dt>Subtotal</dt><dd>{{ cart.subtotal() | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</dd></div>
              @if (cart.discount()) {
                <div class="save"><dt>Promo 4.º al 50 %</dt><dd>−{{ cart.discount() | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</dd></div>
              }
            }
            <div class="grand"><dt>Total</dt><dd>{{ cart.total() | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</dd></div>
          </dl>
          <a mat-flat-button class="pay" [href]="cart.checkoutUrl()" target="_blank" rel="noopener" (click)="cart.countCheckout()" [class.off]="!cart.count()" [attr.aria-disabled]="!cart.count()">
            <app-social-icon name="whatsapp" [mono]="true" /> Pagar por WhatsApp
          </a>
          <p class="note">Se abre WhatsApp con tu pedido y el total listo para enviar. El pago y la entrega los acordamos por allí.</p>
          <button mat-button type="button" (click)="cart.clear()">Vaciar carrito</button>
        </section>
      }
    </div>
  `,
  styles: `
    .page { width: min(820px, 100% - 32px); margin-inline: auto; padding: 24px 0 56px; display: grid; gap: 16px; }
    h1 { margin: 0; }
    .empty { display: grid; justify-items: center; gap: 6px; padding: 40px 16px; text-align: center; color: var(--muted); }
    .empty mat-icon { width: 48px; height: 48px; font-size: 48px; color: var(--brand); }
    .empty h2 { margin: 0; color: var(--ink); }
    .combo { display: flex; gap: 10px; align-items: center; margin: 0; padding: 12px 14px; border-radius: 14px; background: var(--brand-soft); border: 1px dashed var(--brand); }
    .combo mat-icon { color: var(--brand); flex: none; }
    .lines { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
    .lines li { display: grid; grid-template-columns: 76px 1fr auto; gap: 12px; align-items: start; padding: 12px; border-radius: var(--radius); background: var(--surface); border: 1px solid var(--line); }
    .lines li.gone { opacity: .6; }
    .img img { width: 76px; height: 76px; object-fit: cover; border-radius: 12px; display: block; background: var(--brand-soft); }
    .body { display: grid; gap: 4px; min-width: 0; justify-items: start; }
    .name { color: var(--ink); font-weight: 600; text-decoration: none; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .unit { color: var(--muted); font-size: .88rem; }
    .warn { color: var(--warning); font-size: .85rem; font-weight: 600; }
    .stepper { display: flex; align-items: center; gap: 4px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg); }
    .stepper output { min-width: 2ch; text-align: center; font-weight: 700; }
    .stepper small { padding-right: 10px; color: var(--muted); }
    .sum { display: grid; justify-items: end; gap: 2px; font-variant-numeric: tabular-nums; }
    .sum del { color: var(--muted); font-size: .85rem; }
    .tagc { padding: 1px 8px; border-radius: 999px; background: var(--danger); color: #fff; font-size: .72rem; font-weight: 700; }
    .total { padding: 18px; border-radius: var(--radius); background: var(--surface); border: 1px solid var(--line); display: grid; gap: 10px; }
    dl { margin: 0; display: grid; gap: 6px; }
    dl div { display: flex; justify-content: space-between; }
    dt { color: var(--muted); } dd { margin: 0; font-variant-numeric: tabular-nums; }
    .save dd { color: var(--danger); font-weight: 700; }
    .grand { padding-top: 8px; border-top: 1px solid var(--line); font-size: 1.3rem; font-weight: 800; font-family: var(--font-display); }
    .grand dt { color: var(--ink); }
    .pay { height: 52px; font-size: 1.02rem; }
    .pay.off { pointer-events: none; opacity: .5; }
    .note { margin: 0; color: var(--muted); font-size: .85rem; text-align: center; }
    @media (max-width: 520px) { .lines li { grid-template-columns: 64px 1fr; } .img img { width: 64px; height: 64px; } .sum { grid-column: 1 / -1; grid-auto-flow: column; justify-content: space-between; align-items: center; } }
  `,
})
export default class CartPage {
  protected readonly cart = inject(Cart);
  protected readonly catalog = inject(CatalogService);
  protected readonly offers = inject(Offers);
}
