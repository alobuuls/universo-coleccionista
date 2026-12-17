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
      background: linear-gradient(100deg, #be123c, #dc2626); color: #fff; font-size: .82rem; font-weight: 800;
      box-shadow: 0 4px 14px rgb(190 18 60 / .45); animation: shine 2.8s ease-in-out 1s 2;
    }
    @keyframes shine { 50% { transform: scale(1.08); } }
    @media (prefers-reduced-motion: reduce) { :host { animation: none; } }
    mat-icon { width: 15px; height: 15px; font-size: 15px; }
  `,
})
export class DealPin {
  readonly discount = input.required<number>();
}
