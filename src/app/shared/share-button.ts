import { DOCUMENT } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { STORE_NAME } from '../core/contact';
import { CatalogItem } from '../core/product';
import { SocialIcon } from './social-icon';

@Component({
  selector: 'app-share-button',
  imports: [MatButtonModule, MatIconModule, MatMenuModule, SocialIcon],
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
      <a mat-menu-item [href]="whatsapp()" target="_blank" rel="noopener"><app-social-icon matMenuItemIcon name="whatsapp" />WhatsApp</a>
      <a mat-menu-item [href]="facebook()" target="_blank" rel="noopener"><app-social-icon matMenuItemIcon name="facebook" />Facebook</a>
      @if (canShare) {
        <button mat-menu-item type="button" (click)="native()"><app-social-icon matMenuItemIcon name="instagram" />Instagram y más</button>
      } @else {
        <button mat-menu-item type="button" (click)="copy('Enlace copiado. Pégalo en Instagram.')"><app-social-icon matMenuItemIcon name="instagram" />Copiar para Instagram</button>
      }
      <button mat-menu-item type="button" (click)="copy('Enlace copiado')"><mat-icon>link</mat-icon>Copiar enlace</button>
    </mat-menu>
  `,
  styles: `
    .round { background: var(--surface); box-shadow: 0 2px 10px rgb(31 27 58 / .16); }
    .wide { width: 100%; height: 48px; }
    app-social-icon[matMenuItemIcon] { margin-right: 12px; vertical-align: middle; }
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
