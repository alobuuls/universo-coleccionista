import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { formatDeadline, Offers, parseDeadline, timeLeft, toInputValue } from '../../core/offers';
import { publishData } from './github';

export interface OffersDialogData {
  token: string;
}

@Component({
  selector: 'app-offers-dialog',
  imports: [MatButtonModule, MatDialogModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 mat-dialog-title><mat-icon aria-hidden="true">timer</mat-icon> Fecha límite de las ofertas</h2>
    <mat-dialog-content>
      <p class="lead">
        Hasta esa fecha y hora los clientes ven la cuenta regresiva y los descuentos. Cuando llega, los descuentos
        dejan de aplicarse solos en la tienda y el cartel desaparece. La hora es la de Colombia.
      </p>

      <label class="switch">
        <input type="checkbox" [checked]="enabled()" (change)="enabled.set(!enabled())" />
        <span>Poner fecha límite</span>
      </label>

      @if (enabled()) {
        <label class="field" for="hasta">Las ofertas terminan el</label>
        <input id="hasta" type="datetime-local" step="60" [value]="value()" (input)="value.set($any($event.target).value)" />

        <div class="quick" role="group" aria-label="Atajos">
          @for (d of [1, 3, 7]; track d) {
            <button type="button" mat-stroked-button (click)="inDays(d)">En {{ d }} {{ d === 1 ? 'día' : 'días' }}</button>
          }
        </div>

        @if (preview(); as p) {
          <p class="preview" [class.past]="p.past" role="status">
            <mat-icon aria-hidden="true">{{ p.past ? 'warning' : 'schedule' }}</mat-icon>
            <span>
              <strong>{{ p.text }}</strong><br />
              {{ p.left }}
            </span>
          </p>
        } @else {
          <p class="preview past" role="status"><mat-icon aria-hidden="true">warning</mat-icon><span>Elige una fecha y una hora.</span></p>
        }
      } @else {
        <p class="preview" role="status"><mat-icon aria-hidden="true">all_inclusive</mat-icon><span>Sin fecha límite: los descuentos no vencen.</span></p>
      }

      <hr />
      <label class="switch">
        <input type="checkbox" [checked]="cuarto()" (change)="cuarto.set(!cuarto())" />
        <span>Promo: lleva 3 y el 4.º al 50 %</span>
      </label>
      <p class="hint">
        El 50 % se aplica al producto de menor precio de los 4. Se muestra en el inicio y termina junto con las ofertas.
      </p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button type="button" mat-dialog-close>Cancelar</button>
      <button mat-flat-button type="button" [disabled]="busy() || !valid()" (click)="save()">{{ busy() ? 'Publicando…' : 'Guardar y publicar' }}</button>
    </mat-dialog-actions>
  `,
  styles: `
    h2 { display: flex; align-items: center; gap: 8px; }
    .lead { margin: 0 0 16px; color: var(--muted); }
    .switch { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; font-weight: 600; cursor: pointer; }
    .switch input { width: 20px; height: 20px; accent-color: var(--brand); }
    .field { display: block; margin-bottom: 6px; font-weight: 600; }
    input[type=datetime-local] { width: 100%; height: 48px; padding: 0 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); font: inherit; }
    input[type=datetime-local]:focus-visible { outline: 2px solid var(--brand); outline-offset: 1px; }
    hr { border: 0; border-top: 1px solid var(--line); margin: 18px 0 14px; }
    .hint { margin: -6px 0 0 30px; color: var(--muted); font-size: .9rem; }
    .quick { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
    .preview { display: flex; gap: 12px; align-items: flex-start; margin: 12px 0 0; padding: 12px 14px; border-radius: 12px; background: var(--brand-soft); color: var(--ink); }
    .preview mat-icon { color: var(--brand); flex: none; }
    .preview.past { background: color-mix(in srgb, var(--warning) 18%, var(--surface)); }
    .preview.past mat-icon { color: var(--warning); }
  `,
})
export class OffersDialog {
  private readonly ref = inject<MatDialogRef<OffersDialog, string | undefined>>(MatDialogRef);
  private readonly data = inject<OffersDialogData>(MAT_DIALOG_DATA);
  private readonly offers = inject(Offers);
  private readonly snack = inject(MatSnackBar);

  protected readonly enabled = signal(!!this.offers.deadline());
  protected readonly value = signal(toInputValue(this.offers.deadline()));
  protected readonly cuarto = signal(this.offers.cuartoConfig());
  protected readonly busy = signal(false);

  protected readonly preview = computed(() => {
    const d = parseDeadline(this.value());
    if (!d) return null;
    const t = timeLeft(d, Date.now());
    const past = d.getTime() <= Date.now();
    const parts = [`${t.days} ${t.days === 1 ? 'día' : 'días'}`, `${t.hours} h`, `${t.minutes} min`];
    return { past, text: formatDeadline(d), left: past ? 'Esa fecha ya pasó: los descuentos se quitarían de inmediato.' : `Faltan ${parts.join(', ')}.` };
  });
  protected readonly valid = computed(() => !this.enabled() || !!parseDeadline(this.value()));

  protected inDays(days: number) {
    const d = new Date(Date.now() + days * 86_400_000);
    this.value.set(toInputValue(d));
  }

  protected async save() {
    const hasta = this.enabled() ? this.value() : '';
    this.busy.set(true);
    try {
      const result = await publishData(this.data.token, 'ofertas.json', JSON.stringify({ hasta, cuarto: this.cuarto() }, null, 2) + '\n', 'Actualiza las ofertas (fecha límite y promo del 4.º)');
      this.offers.setLocal(hasta, this.cuarto());
      this.snack.open(
        result.sourceError
          ? `Publicado en la tienda, pero NO se guardó en la rama principal: ${result.sourceError}`
          : 'Listo. En 1 o 2 minutos todos verán la nueva fecha. Haz git pull en tu computador.',
        'Entendido',
      );
      this.ref.close(hasta);
    } catch (e) {
      this.snack.open(e instanceof Error ? e.message : 'No se pudo publicar. Revisa tu conexión.', 'Entendido');
    } finally {
      this.busy.set(false);
    }
  }
}
