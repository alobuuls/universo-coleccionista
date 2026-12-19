import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SocialIcon } from '../../shared/social-icon';
import { MAX_IMAGES } from '../../core/product';
import { realPhotos, Row } from './admin.utils';
import { captionFor, Connection, HANDLE, markPosted, notJpeg, publishPhotos } from './instagram';

export interface InstagramData {
  row: Row;
  account: Connection | null;
}

/** "connect" = el usuario quiere conectar Instagram primero. */
export type InstagramResult = 'connect' | undefined;

@Component({
  selector: 'app-instagram-dialog',
  imports: [MatButtonModule, MatDialogModule, MatFormFieldModule, MatIconModule, MatInputModule, SocialIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 mat-dialog-title><app-social-icon name="instagram" /> Publicar en Instagram</h2>
    <mat-dialog-content>
      @if (done(); as d) {
        <div class="done" role="status">
          <mat-icon>check_circle</mat-icon>
          <p><strong>Publicado en &#64;{{ account?.username || handle }}</strong></p>
          @if (d.url) { <a mat-stroked-button [href]="d.url" target="_blank" rel="noopener">Ver la publicación</a> }
        </div>
      } @else {
        <p class="to">
          @if (account) { Se publicará en <strong>&#64;{{ account.username || handle }}</strong>. }
          @else { Instagram no está conectado: puedes preparar el post y publicarlo a mano, o conectarlo para que se publique solo. }
        </p>
        @if (data.row.sold) { <p class="warn"><mat-icon>info</mat-icon> Este producto está marcado como vendido.</p> }

        @if (photos.length) {
          <h3>Fotos <span>(toca para elegir; con 2 o más sale un carrusel)</span></h3>
          <div class="photos" role="group" aria-label="Fotos del producto">
            @for (src of photos; track src) {
              <button type="button" class="ph" [class.on]="order(src) > 0" [attr.aria-pressed]="order(src) > 0" (click)="toggle(src)">
                <img [src]="src" alt="" referrerpolicy="no-referrer" loading="lazy" />
                @if (order(src) > 0) { <b>{{ order(src) }}</b> }
              </button>
            }
          </div>
          @if (formatWarning()) { <p class="warn"><mat-icon>warning</mat-icon> Instagram solo acepta fotos JPG y alguna de las elegidas parece otro formato; si falla, elige otra.</p> }
        } @else {
          <p class="warn"><mat-icon>warning</mat-icon> Este producto no tiene fotos. Agrega una al editarlo.</p>
        }

        <mat-form-field class="wide">
          <mat-label>Texto del post</mat-label>
          <textarea matInput rows="12" maxlength="2200" [value]="caption()" (input)="caption.set($any($event.target).value)"></textarea>
          <mat-hint>Lleva nombre, precio (y el de antes si hay oferta), enlace y WhatsApp. Puedes editarlo.</mat-hint>
        </mat-form-field>

        @if (busy()) { <p class="step" role="status"><mat-icon>hourglass_top</mat-icon> {{ step() }}</p> }
        @if (error()) { <p class="err" role="alert">{{ error() }}</p> }
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      @if (done()) {
        <button mat-flat-button type="button" mat-dialog-close>Listo</button>
      } @else {
        <button mat-button type="button" [disabled]="busy()" mat-dialog-close>Cancelar</button>
        <button mat-button type="button" [disabled]="busy()" (click)="copy()"><mat-icon>content_copy</mat-icon> Copiar texto</button>
        @if (selected().length) {
          <a mat-button [href]="selected()[0]" target="_blank" rel="noopener"><mat-icon>image</mat-icon> Abrir foto</a>
        }
        @if (account) {
          <button mat-flat-button type="button" [disabled]="busy() || !selected().length" (click)="publish()">
            <mat-icon>send</mat-icon> {{ busy() ? 'Publicando…' : 'Publicar ahora' }}
          </button>
        } @else {
          <a mat-button href="https://www.instagram.com/" target="_blank" rel="noopener">Abrir Instagram</a>
          <button mat-flat-button type="button" [mat-dialog-close]="'connect'"><mat-icon>link</mat-icon> Conectar Instagram</button>
        }
      }
    </mat-dialog-actions>
  `,
  styles: `
    h2 { display: flex; align-items: center; gap: 10px; }
    .to { margin: 0 0 8px; color: var(--muted); }
    h3 { margin: 12px 0 8px; font: 600 .95rem var(--font-body); }
    h3 span { color: var(--muted); font-weight: 400; font-size: .85rem; }
    .photos { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 8px; margin-bottom: 12px; }
    .ph { position: relative; padding: 0; border: 2px solid var(--line); border-radius: 12px; overflow: hidden; background: #fff; aspect-ratio: 1; cursor: pointer; }
    .ph img { width: 100%; height: 100%; object-fit: contain; display: block; }
    .ph.on { border-color: var(--brand); box-shadow: 0 0 0 2px var(--brand); }
    .ph b { position: absolute; top: 4px; left: 4px; min-width: 22px; height: 22px; padding: 0 6px; display: grid; place-items: center; border-radius: 999px; background: var(--brand); color: var(--on-brand); font-size: .8rem; }
    .ph:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
    .wide { width: 100%; }
    .warn { display: flex; align-items: flex-start; gap: 8px; margin: 8px 0; padding: 8px 12px; border-radius: 10px; background: var(--warning); color: var(--ink); font-size: .9rem; }
    .warn mat-icon { flex: none; width: 20px; height: 20px; font-size: 20px; }
    .step { display: flex; align-items: center; gap: 8px; color: var(--muted); }
    .err { margin: 8px 0 0; color: var(--danger); }
    .done { display: grid; justify-items: center; gap: 8px; padding: 16px 0; text-align: center; }
    .done mat-icon { width: 48px; height: 48px; font-size: 48px; color: #1a7f4b; }
    .done p { margin: 0; }
  `,
})
export class InstagramDialog {
  protected readonly data = inject<InstagramData>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<InstagramDialog, InstagramResult>>(MatDialogRef);
  private readonly snack = inject(MatSnackBar);

  protected readonly handle = HANDLE;
  protected readonly account = this.data.account;
  protected readonly photos = realPhotos(this.data.row).filter((src) => /^https?:\/\//i.test(src)).slice(0, MAX_IMAGES);

  /** Por defecto va la primera foto del producto. */
  protected readonly selected = signal<string[]>(this.photos.slice(0, 1));
  protected readonly caption = signal(captionFor(this.data.row));
  protected readonly busy = signal(false);
  protected readonly step = signal('');
  protected readonly error = signal('');
  protected readonly done = signal<{ url: string | null } | null>(null);
  protected readonly formatWarning = computed(() => this.selected().some(notJpeg));

  protected order(src: string) {
    return this.selected().indexOf(src) + 1;
  }

  protected toggle(src: string) {
    if (this.busy()) return;
    if (!this.selected().includes(src) && this.selected().length >= 10) {
      this.error.set('Instagram permite hasta 10 fotos por publicación.');
      return;
    }
    this.error.set('');
    this.selected.update((list) => (list.includes(src) ? list.filter((s) => s !== src) : [...list, src]));
  }

  protected async copy() {
    try {
      await navigator.clipboard.writeText(this.caption());
      this.snack.open('Texto copiado', undefined, { duration: 2500 });
    } catch {
      this.snack.open('No se pudo copiar. Selecciona el texto y cópialo a mano.', 'Entendido');
    }
  }

  protected async publish() {
    if (!this.account || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      const { url } = await publishPhotos(this.account, this.selected(), this.caption(), { onStep: (s) => this.step.set(s) });
      markPosted(this.data.row.id, url);
      this.done.set({ url });
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'No se pudo publicar.');
    } finally {
      this.busy.set(false);
    }
  }
}
