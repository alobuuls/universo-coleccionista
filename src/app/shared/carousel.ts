import { Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { PLACEHOLDER } from '../core/product';

/** Carrusel con scroll-snap nativo: se desliza con el dedo, con flechas o con puntos. */
@Component({
  selector: 'app-carousel',
  imports: [MatIconModule, RouterLink],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class Carousel {
  readonly images = input.required<string[]>();
  readonly alt = input.required<string>();
  /** Si se indica, tocar la imagen navega a esa ruta. */
  readonly link = input<string[] | null>(null);
  readonly eager = input(false);
  readonly transitionName = input('');

  protected readonly index = signal(0);
  /** Foto más lejana visitada: solo se descargan hasta la siguiente. */
  protected readonly reached = signal(0);
  protected readonly loaded = signal<ReadonlySet<number>>(new Set());
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  go(i: number) {
    this.reached.update((r) => Math.max(r, i));
    const el = this.track().nativeElement;
    el.scrollTo({ left: el.clientWidth * i, behavior: 'smooth' });
  }

  protected onScroll() {
    const el = this.track().nativeElement;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    this.index.set(i);
    this.reached.update((r) => Math.max(r, i));
  }

  protected markLoaded(i: number) {
    this.loaded.update((set) => new Set(set).add(i));
  }

  protected onError(event: Event, i: number) {
    const img = event.target as HTMLImageElement;
    if (!img.src.endsWith(PLACEHOLDER)) img.src = PLACEHOLDER;
    else this.markLoaded(i);
  }
}
