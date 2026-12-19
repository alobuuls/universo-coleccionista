import { MAX_IMAGES } from '../../core/product';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Row, today } from './admin.utils';

export interface EditData {
  row: Row;
  isNew: boolean;
  categories: string[];
  collections: string[];
}

@Component({
  selector: 'app-edit-dialog',
  imports: [FormsModule, MatButtonModule, MatCheckboxModule, MatDialogModule, MatFormFieldModule, MatInputModule],
  template: `
    <h2 mat-dialog-title>{{ data.isNew ? 'Nuevo producto' : 'Editar producto' }}</h2>
    <form #form="ngForm" (ngSubmit)="save()">
      <mat-dialog-content>
        <mat-form-field class="wide">
          <mat-label>Nombre</mat-label>
          <input matInput name="name" required [(ngModel)]="model.name" />
        </mat-form-field>
        <mat-form-field>
          <mat-label>Precio (COP)</mat-label>
          <input matInput type="number" name="price" required min="0" [(ngModel)]="model.price" />
        </mat-form-field>
        <mat-form-field>
          <mat-label>Descuento real (%)</mat-label>
          <input matInput type="number" name="sale" min="0" max="90" [(ngModel)]="model.sale" />
          <mat-hint>El cliente paga el precio menos este porcentaje</mat-hint>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Categoría</mat-label>
          <input matInput name="category" required list="categorias" [(ngModel)]="model.category" />
          <datalist id="categorias">@for (c of data.categories; track c) { <option [value]="c"></option> }</datalist>
        </mat-form-field>
        <mat-form-field>
          <mat-label>Colección</mat-label>
          <input matInput name="collection" list="colecciones" [(ngModel)]="model.collection" />
          <datalist id="colecciones">@for (c of data.collections; track c) { <option [value]="c"></option> }</datalist>
        </mat-form-field>
        <mat-form-field class="wide">
          <mat-label>Fotos (una URL por línea, máximo 15)</mat-label>
          <textarea matInput name="images" rows="4" [(ngModel)]="images"></textarea>
        </mat-form-field>
        <mat-form-field class="wide">
          <mat-label>Enlace del sitio oficial</mat-label>
          <input matInput type="url" name="sourceUrl" [(ngModel)]="model.sourceUrl" />
        </mat-form-field>
        <mat-checkbox name="featured" [(ngModel)]="model.featured">Destacado</mat-checkbox>
        <mat-checkbox name="isnew" [(ngModel)]="model.new">Nuevo</mat-checkbox>
        <mat-checkbox name="sold" [(ngModel)]="model.sold">Vendido</mat-checkbox>
        <mat-checkbox name="reference" [(ngModel)]="model.referenceImage">Foto de referencia</mat-checkbox>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button type="button" mat-dialog-close>Cancelar</button>
        <button mat-flat-button type="submit" [disabled]="form.invalid">Guardar</button>
      </mat-dialog-actions>
    </form>
  `,
  styles: `
    mat-dialog-content { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; padding-top: 8px !important; }
    .wide { grid-column: 1 / -1; }
    @media (max-width: 560px) { mat-dialog-content { grid-template-columns: minmax(0, 1fr); } }
  `,
})
export class EditDialog {
  protected readonly data = inject<EditData>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<EditDialog, Row>>(MatDialogRef);
  protected model: Row = { ...this.data.row, sale: this.data.row.sale ?? this.data.row.discount };
  protected images = (this.data.row.images ?? []).join('\n');

  protected save() {
    const m = this.model;
    const row: Row = {
      ...m,
      name: m.name.trim(),
      category: m.category.trim(),
      collection: m.collection?.trim() || null,
      images: this.images.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, MAX_IMAGES),
      sourceUrl: m.sourceUrl?.trim() || undefined,
      sale: m.sale ? Math.min(Math.max(m.sale, 0), 90) : undefined,
      discount: undefined,
      sold: m.sold || undefined,
      featured: m.featured || undefined,
      new: m.new || undefined,
      referenceImage: m.referenceImage || undefined,
      soldAt: m.sold ? (m.soldAt ?? today()) : undefined,
    };
    this.ref.close(row);
  }
}
