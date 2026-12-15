import { Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LikesService } from '../core/likes';
import { CatalogItem } from '../core/product';

@Component({
  selector: 'app-like-button',
  imports: [MatButtonModule, MatIconModule],
  template: `
    @if (compact()) {
      <button mat-icon-button type="button" class="round" [class.on]="liked()" [attr.aria-pressed]="liked()"
        [attr.aria-label]="'Me gusta ' + product().name" (click)="likes.toggle(product())">
        <mat-icon>{{ liked() ? 'favorite' : 'favorite_border' }}</mat-icon>
      </button>
    } @else {
      <button mat-stroked-button type="button" class="wide" [class.on]="liked()" [attr.aria-pressed]="liked()" (click)="likes.toggle(product())">
        <mat-icon>{{ liked() ? 'favorite' : 'favorite_border' }}</mat-icon> {{ liked() ? 'Te gusta' : 'Me gusta' }}
      </button>
    }
  `,
  styles: `
    .round { background: var(--surface); box-shadow: 0 2px 10px rgb(31 27 58 / .16); }
    .wide { width: 100%; height: 48px; }
    .on mat-icon { color: #e6004c; animation: pop .35s var(--ease); }
    @keyframes pop { 50% { scale: 1.35; } }
    @media (prefers-reduced-motion: reduce) { .on mat-icon { animation: none; } }
  `,
})
export class LikeButton {
  readonly product = input.required<CatalogItem>();
  readonly compact = input(false);
  protected readonly likes = inject(LikesService);
  protected readonly liked = computed(() => this.likes.has(this.product()));
}
