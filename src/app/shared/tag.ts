import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CatalogItem } from '../core/product';

@Component({
  selector: 'app-tag',
  imports: [MatIconModule],
  template: `<mat-icon aria-hidden="true">{{ kind() === 'Nuevo' ? 'auto_awesome' : kind() === 'Destacado' ? 'star' : 'local_fire_department' }}</mat-icon>{{ kind() }}`,
  host: { '[class.featured]': "kind() === 'Destacado'", '[class.last]': "kind() === 'Última unidad'" },
  styles: `
    :host {
      position: relative; overflow: hidden; display: inline-flex; align-items: center; gap: 5px; width: fit-content;
      padding: 7px 14px 7px 11px; border-radius: 999px; color: #fff; font-size: .88rem; font-weight: 800;
      background: linear-gradient(100deg, #e6004c, #ff5a1f); box-shadow: 0 4px 14px rgb(230 0 76 / .45);
    }
    :host(.featured) { background: linear-gradient(100deg, #6a11cb, #d9048e); box-shadow: 0 4px 14px rgb(160 10 190 / .45); }
    :host(.last) { background: linear-gradient(100deg, #00695c, #00897b); box-shadow: 0 4px 14px rgb(0 121 107 / .45); }
    /* Destello que cruza la etiqueta */
    :host::after {
      content: ''; position: absolute; inset: 0; translate: -120% 0;
      background: linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .6) 50%, transparent 70%);
      animation: shine 2.6s ease-in-out infinite;
    }
    mat-icon { width: 17px; height: 17px; font-size: 17px; }
    @keyframes shine { 55%, 100% { translate: 120% 0; } }
  `,
})
export class Tag {
  readonly kind = input.required<NonNullable<CatalogItem['tag']>>();
}
