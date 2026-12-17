import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { Row } from './admin.utils';

interface Change { row: Row; from: number; to: number }

@Component({
  selector: 'app-round-dialog',
  imports: [CurrencyPipe, MatButtonModule, MatDialogModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 mat-dialog-title>Terminar precios en 900</h2>
    <mat-dialog-content>
      <p class="intro">
        Cambiarán <strong>{{ changes.length }}</strong> precios. Los que ya terminan en 900 no se tocan.
        Un 25.000 pasa a 24.900 y, desde 20.000, un 51.765 pasa a 49.900 (si queda a 3.000 o menos de un 4.900 o 9.900).
        Los productos que bajan más de 3.000 aparecen marcados.
      </p>
      <table>
        <thead><tr><th scope="col">Producto</th><th scope="col">Antes</th><th scope="col">Después</th></tr></thead>
        <tbody>
          @for (c of changes; track $index) {
            <tr [class.big]="c.from - c.to > 3000">
              <th scope="row">{{ c.row.name }}</th>
              <td>{{ c.from | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</td>
              <td>{{ c.to | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button type="button" mat-dialog-close>Cancelar</button>
      <button mat-flat-button type="button" [mat-dialog-close]="true">Cambiar {{ changes.length }} precios</button>
    </mat-dialog-actions>
  `,
  styles: `
    .intro { margin: 0 0 12px; color: var(--muted); }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 6px 8px; text-align: left; border-bottom: 1px solid var(--line); font-weight: 400; }
    th { max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    thead th { color: var(--muted); font-size: .85rem; }
    td { text-align: right; white-space: nowrap; }
    td:last-child { font-weight: 700; }
    .big td:last-child { color: var(--danger); }
  `,
})
export class RoundDialog {
  protected readonly changes = inject<Change[]>(MAT_DIALOG_DATA);
}
