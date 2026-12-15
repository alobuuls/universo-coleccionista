import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-deal-pin',
  imports: [MatIconModule],
  template: `<mat-icon aria-hidden="true">sell</mat-icon> Oferta -{{ discount() }}%`,
  styles: `
    :host {
      position: absolute; top: 16px; left: 16px; z-index: 2; pointer-events: none;
      display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; border-radius: 999px;
      background: var(--accent); color: var(--on-accent); font-size: .78rem; font-weight: 700;
    }
    mat-icon { width: 15px; height: 15px; font-size: 15px; }
  `,
})
export class DealPin {
  readonly discount = input.required<number>();
}
