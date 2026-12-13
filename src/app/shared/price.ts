import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { CatalogItem } from '../core/product';

@Component({
  selector: 'app-price',
  imports: [CurrencyPipe],
  template: `
    <strong>{{ product().finalPrice | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</strong>
    @if (product().discount) {
      <del><span class="sr">Precio normal </span>{{ product().price | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</del>
    }
  `,
  styles: `
    :host { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; font-family: var(--font-display); font-variant-numeric: tabular-nums; }
    strong { font-size: 1.15em; }
    del { color: var(--muted); font-size: .85em; }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  `,
})
export class Price {
  readonly product = input.required<CatalogItem>();
}
