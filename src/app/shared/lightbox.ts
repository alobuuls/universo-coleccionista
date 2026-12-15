import { Component, inject, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Carousel } from './carousel';

export interface LightboxData {
  images: string[];
  alt: string;
  start: number;
}

/** Foto en grande: se desliza con el dedo, las flechas o el teclado; Escape la cierra. */
@Component({
  selector: 'app-lightbox',
  imports: [Carousel, MatButtonModule, MatDialogModule, MatIconModule],
  host: { '(keydown.arrowleft)': 'step(-1)', '(keydown.arrowright)': 'step(1)' },
  template: `
    <button mat-icon-button type="button" class="close" mat-dialog-close aria-label="Cerrar">
      <mat-icon>close</mat-icon>
    </button>
    <app-carousel [images]="data.images" [alt]="data.alt" [start]="data.start" [eager]="true" />
  `,
  styles: `
    :host { display: block; position: relative; background: #fff; }
    .close { position: absolute; top: 8px; right: 8px; z-index: 3; background: var(--surface); }
  `,
})
export class Lightbox {
  protected readonly data = inject<LightboxData>(MAT_DIALOG_DATA);
  private readonly carousel = viewChild.required(Carousel);

  protected step(delta: number) {
    const i = this.carousel().index() + delta;
    if (i >= 0 && i < this.data.images.length) this.carousel().go(i);
  }
}
