import { DOCUMENT } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { STORE_NAME } from '../core/contact';
import { CatalogItem } from '../core/product';

@Component({
  selector: 'app-share-button',
  imports: [MatButtonModule, MatIconModule, MatMenuModule],
  template: `
    @if (compact()) {
      <button mat-icon-button type="button" class="round" [matMenuTriggerFor]="menu" [attr.aria-label]="'Compartir ' + product().name">
        <mat-icon>share</mat-icon>
      </button>
    } @else {
      <button mat-stroked-button type="button" class="wide" [matMenuTriggerFor]="menu">
        <mat-icon>share</mat-icon> Compartir
      </button>
    }
    <mat-menu #menu="matMenu">
      <a mat-menu-item [href]="whatsapp()" target="_blank" rel="noopener"><mat-icon>chat</mat-icon>WhatsApp</a>
      <a mat-menu-item [href]="facebook()" target="_blank" rel="noopener"><mat-icon>thumb_up</mat-icon>Facebook</a>
      @if (canShare) {
        <button mat-menu-item type="button" (click)="native()"><mat-icon>photo_camera</mat-icon>Instagram y más</button>
      } @else {
        <button mat-menu-item type="button" (click)="copy('Enlace copiado. Pégalo en Instagram.')"><mat-icon>photo_camera</mat-icon>Copiar para Instagram</button>
      }
      <button mat-menu-item type="button" (click)="copy('Enlace copiado')"><mat-icon>link</mat-icon>Copiar enlace</button>
    </mat-menu>
  `,
  styles: `
    .round { background: rgb(255 255 255 / .94); box-shadow: 0 2px 10px rgb(31 27 58 / .16); }
    .wide { width: 100%; height: 48px; }
  `,
})
export class ShareButton {
  readonly product = input.required<CatalogItem>();
  readonly compact = input(false);

  private readonly document = inject(DOCUMENT);
  private readonly snack = inject(MatSnackBar);
  protected readonly canShare = typeof navigator.share === 'function';

  private link() {
    return new URL(`producto/${encodeURIComponent(this.product().id)}`, this.document.baseURI).href;
  }

  private text() {
    return `${this.product().name} en ${STORE_NAME}`;
  }

  protected whatsapp() {
    return `https://wa.me/?text=${encodeURIComponent(`${this.text()}\n${this.link()}`)}`;
  }

  protected facebook() {
    return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.link())}`;
  }

  protected native() {
    // Si la persona cierra el menú del sistema, no es un error.
    navigator.share({ title: this.product().name, text: this.text(), url: this.link() }).catch(() => {});
  }

  protected async copy(message: string) {
    try {
      await navigator.clipboard.writeText(this.link());
      this.snack.open(message, undefined, { duration: 2500 });
    } catch {
      this.snack.open(`Copia este enlace: ${this.link()}`, 'Cerrar');
    }
  }
}
