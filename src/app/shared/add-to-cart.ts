import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Cart } from '../core/cart';
import { CatalogItem } from '../core/product';

/** Agregar al carrito; ya agregado, muestra − cantidad + limitado a las unidades que quedan. */
@Component({
  selector: 'app-add-to-cart',
  imports: [MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (product().stock < 1) {
      <!-- agotado: nada que agregar -->
    } @else if (compact()) {
      <button mat-icon-button type="button" class="round" [class.on]="qty() > 0" (click)="cart.add(product())"
        [disabled]="atMax()" [attr.aria-label]="'Agregar al carrito ' + product().name">
        <mat-icon>{{ qty() > 0 ? 'shopping_cart_checkout' : 'add_shopping_cart' }}</mat-icon>
        @if (qty() > 0) { <span class="n" aria-hidden="true">{{ qty() }}</span> }
      </button>
    } @else if (qty() === 0) {
      <button mat-flat-button type="button" class="wide" (click)="cart.add(product())">
        <mat-icon>add_shopping_cart</mat-icon> Agregar al carrito
      </button>
    } @else {
      <div class="stepper" role="group" [attr.aria-label]="'Cantidad de ' + product().name">
        <button mat-icon-button type="button" aria-label="Quitar una unidad" (click)="cart.set(product(), qty() - 1)"><mat-icon>remove</mat-icon></button>
        <output aria-live="polite"><strong>{{ qty() }}</strong> en tu carrito</output>
        <button mat-icon-button type="button" aria-label="Agregar una unidad" [disabled]="atMax()" (click)="cart.add(product())"><mat-icon>add</mat-icon></button>
      </div>
      @if (atMax()) { <p class="max">Es el máximo disponible ({{ product().stock }}).</p> }
    }
  `,
  styles: `
    :host { display: block; }
    .wide { width: 100%; height: 48px; }
    .round { position: relative; background: var(--surface); box-shadow: 0 2px 10px rgb(31 27 58 / .16); }
    .round.on { background: var(--brand); color: #fff; }
    .n { position: absolute; top: -4px; right: -4px; min-width: 18px; height: 18px; padding: 0 4px; box-sizing: border-box; border-radius: 9px; background: var(--accent); color: var(--on-accent); font-size: .72rem; font-weight: 800; line-height: 18px; text-align: center; }
    .stepper { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 48px; padding: 0 6px; border-radius: 999px; background: var(--brand-soft); border: 1px solid var(--brand); }
    output { flex: 1; text-align: center; }
    .max { margin: 6px 0 0; color: var(--muted); font-size: .85rem; text-align: center; }
  `,
})
export class AddToCart {
  readonly product = input.required<CatalogItem>();
  readonly compact = input(false);
  protected readonly cart = inject(Cart);
  protected readonly qty = computed(() => this.cart.qtyOf(this.product()));
  protected readonly atMax = computed(() => this.qty() >= this.product().stock);
}
