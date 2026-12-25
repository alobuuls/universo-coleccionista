import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CatalogService } from '../../core/catalog.service';
import { CODES_API } from '../../core/contact';
import { normalize } from '../../core/fuzzy';

const KEY = 'uc-admin-key';
const LIMIT = 60;
const PAGE = 40;
const key = {
  get: () => { try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; } },
  set: (v: string) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* sin almacenamiento */ } },
};

interface CodeRow {
  id: string;
  code: string | null;
  percent: number;
  usado: boolean;
  usadoEl: string | null;
  producto: string | null;
  detalle: string | null;
  lote: string | null;
  ids: string[] | null;
  maxPrice: number | null;
}

/** Opcional: abre la lista ya filtrada (por ejemplo con el código de un cliente). */
export interface GiftCodesData {
  search?: string;
}
type View = 'list' | 'form' | 'made';
type Filter = 'todos' | 'libres' | 'usados';

const ERRORS: Record<string, string> = {
  usado: 'Ese código ya se usó y no se puede cambiar.',
  'no-existe': 'Ese código ya no existe.',
  existe: 'Ya existe un código igual. Elige otro.',
  'precio-alto': 'Ese código solo sirve para productos de menor precio.',
  'codigo-propio': 'Un código propio necesita al menos 5 letras o números y la cantidad en 1.',
  datos: 'Revisa los datos: el descuento va de 1 a 100 y hasta 200 códigos por lote.',
};

/** Códigos de descuento: ver todos, crear (al azar o propio), editar % y productos, y borrar los que no se han usado. */
@Component({
  selector: 'app-gift-codes-dialog',
  imports: [CurrencyPipe, DatePipe, MatButtonModule, MatDialogModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 mat-dialog-title><mat-icon aria-hidden="true">card_giftcard</mat-icon> Códigos de descuento</h2>
    <mat-dialog-content>
      @if (!connected()) {
        <p class="lead">Escribe tu <strong>clave de administración</strong> (la ADMIN_KEY de Cloudflare). Se guarda solo en este navegador.</p>
        <form (submit)="$event.preventDefault(); connect()">
          <label for="gk">Clave de administración</label>
          <input id="gk" type="password" autocomplete="off" [value]="adminKey()" (input)="adminKey.set($any($event.target).value)" />
          @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
          <button mat-flat-button type="submit" [disabled]="busy() || !adminKey().trim()">{{ busy() ? 'Conectando…' : 'Conectar' }}</button>
        </form>
      } @else if (view() === 'made') {
        <p class="ok" role="status">
          <mat-icon aria-hidden="true">check_circle</mat-icon>
          <span>Listo: <strong>{{ made().length }}</strong> {{ made().length === 1 ? 'código' : 'códigos' }} de <strong>{{ percent() }}%</strong>.</span>
        </p>
        <textarea readonly rows="8" aria-label="Códigos generados" [value]="made().join('\\n')"></textarea>
        <div class="row">
          <button mat-flat-button type="button" (click)="copy(made())"><mat-icon>content_copy</mat-icon> Copiar todos</button>
          <button mat-stroked-button type="button" (click)="download(made(), percent())"><mat-icon>download</mat-icon> Descargar CSV</button>
          <button mat-button type="button" (click)="view.set('list')">Ver la lista</button>
        </div>
      } @else if (view() === 'form') {
        <form class="grid" (submit)="$event.preventDefault(); save()">
          <h3 class="wide">{{ editing() ? 'Editar código ' + (editing()!.code ?? '(antiguo)') : 'Crear códigos' }}</h3>
          <div>
            <label for="gp">Descuento (%)</label>
            <input id="gp" type="number" min="1" max="100" inputmode="numeric" [value]="percent()" (input)="percent.set(+$any($event.target).value)" />
            <small>100 = el producto sale gratis.</small>
          </div>
          @if (!editing()) {
            <div>
              <label for="gc">Cantidad de códigos</label>
              <input id="gc" type="number" min="1" max="200" inputmode="numeric" [value]="count()" (input)="count.set(+$any($event.target).value)" />
            </div>
            @if (count() === 1) {
              <div class="wide">
                <label for="gx">Código propio (opcional)</label>
                <input id="gx" placeholder="Déjalo vacío para que se genere al azar. Ej: UC-NAVIDAD" maxlength="24" autocapitalize="characters" [value]="custom()" (input)="custom.set($any($event.target).value)" />
              </div>
            }
          }
          <div class="wide">
            <label for="gm">Precio máximo del producto (opcional)</label>
            <input id="gm" type="number" min="0" step="1000" inputmode="numeric" placeholder="Ej: 50000" [value]="maxPrice() || ''" (input)="maxPrice.set(+$any($event.target).value)" />
            <small>El código solo vale en productos que cuesten menos de ese valor, ya con su descuento.</small>
          </div>
          <div class="wide">
            <label for="gn">Nombre del lote (opcional)</label>
            <input id="gn" placeholder="Sorteo Navidad, regalo para Ana…" maxlength="60" [value]="note()" (input)="note.set($any($event.target).value)" />
          </div>

          <fieldset class="wide">
            <legend>¿En qué productos se puede canjear?</legend>
            <label class="opt"><input type="radio" name="r" [checked]="restrict() === 'all'" (change)="restrict.set('all')" /> En cualquier producto</label>
            <label class="opt"><input type="radio" name="r" [checked]="restrict() === 'some'" (change)="restrict.set('some')" /> Solo en los que elija</label>
          </fieldset>

          @if (restrict() === 'some') {
            <div class="wide picker">
              <input type="search" aria-label="Buscar producto" placeholder="Buscar producto…" [value]="query()" (input)="query.set($any($event.target).value)" />
              <div class="row">
                <span class="count"><strong>{{ picked().size }}</strong> elegido(s)</span>
                <button mat-button type="button" (click)="pickShown()">Elegir los {{ shown().length }} que se ven</button>
                <button mat-button type="button" (click)="picked.set(emptySet)" [disabled]="!picked().size">Quitar todos</button>
              </div>
              <ul>
                @for (p of shown(); track p.id) {
                  <li>
                    <label>
                      <input type="checkbox" [checked]="picked().has(p.id)" (change)="toggle(p.id)" />
                      <span class="n">{{ p.name }}</span>
                      <span class="pr">{{ p.finalPrice | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</span>
                    </label>
                  </li>
                } @empty { <li class="none">Ningún producto coincide.</li> }
              </ul>
              @if (more()) { <p class="hint">Se muestran los primeros {{ limit }}. Afina la búsqueda para ver otros.</p> }
            </div>
          }

          @if (error()) { <p class="error wide" role="alert">{{ error() }}</p> }
          <div class="row wide">
            <button mat-flat-button type="submit" [disabled]="!canSave()">{{ busy() ? 'Guardando…' : editing() ? 'Guardar cambios' : 'Generar códigos' }}</button>
            <button mat-button type="button" (click)="view.set('list')">Cancelar</button>
          </div>
        </form>
      } @else {
        <div class="row top">
          <button mat-flat-button type="button" (click)="newCodes()"><mat-icon>add</mat-icon> Crear códigos</button>
          <span class="stats">{{ stats().libres }} disponibles · {{ stats().usados }} usados · {{ items().length }} en total</span>
        </div>

        @if (legacy() > 0) {
          <details class="legacy">
            <summary>{{ legacy() }} {{ legacy() === 1 ? 'código antiguo no se puede mostrar' : 'códigos antiguos no se pueden mostrar' }}. ¿Quieres verlos?</summary>
            <p class="hint">Esos códigos se guardaron cifrados. Pega aquí la lista original (la columna de códigos de tu CSV del sorteo, uno por línea) y quedarán visibles.</p>
            <textarea rows="4" aria-label="Códigos antiguos" placeholder="UC-XXXX-XXXX" [value]="oldText()" (input)="oldText.set($any($event.target).value)"></textarea>
            <button mat-stroked-button type="button" [disabled]="busy() || !oldText().trim()" (click)="adopt()">Recuperar</button>
          </details>
        }

        <div class="bar">
          <input type="search" aria-label="Buscar código" placeholder="Buscar código, lote o producto…" [value]="search()" (input)="search.set($any($event.target).value); page.set(1)" />
          <div class="chips" role="group" aria-label="Filtrar">
            @for (f of filters; track f.id) {
              <button type="button" class="chip" [class.on]="filter() === f.id" [attr.aria-pressed]="filter() === f.id" (click)="filter.set(f.id); page.set(1)">{{ f.label }}</button>
            }
          </div>
        </div>

        <ul class="codes">
          @for (r of visible(); track r.id) {
            <li [class.used]="r.usado">
              <div class="main">
                <strong class="code">{{ r.code ?? 'Código antiguo' }}</strong>
                <span class="pct">{{ r.percent }}%</span>
                @if (r.usado) {
                  <span class="state used">Usado {{ r.usadoEl | date: 'd MMM, h:mm a' }}</span>
                } @else {
                  <span class="state free">Disponible</span>
                }
              </div>
              <div class="meta">
                @if (r.lote) { <span>Lote: {{ r.lote }}</span> }
                <span>{{ scope(r) }}</span>
                @if (r.usado && (r.detalle || r.producto)) { <span>Se usó en: {{ r.detalle || r.producto }}</span> }
              </div>
              <div class="acts">
                @if (r.code) { <button mat-icon-button type="button" aria-label="Copiar código" (click)="copy([r.code])"><mat-icon>content_copy</mat-icon></button> }
                @if (!r.usado) {
                  <button mat-icon-button type="button" aria-label="Editar código" (click)="edit(r)"><mat-icon>edit</mat-icon></button>
                  <button mat-icon-button type="button" aria-label="Eliminar código" [disabled]="busy()" (click)="remove(r)"><mat-icon>delete_outline</mat-icon></button>
                }
              </div>
            </li>
          } @empty {
            <li class="none">{{ items().length ? 'Ningún código coincide.' : 'Todavía no hay códigos. Crea el primero.' }}</li>
          }
        </ul>
        @if (hasMore()) { <button mat-button type="button" (click)="page.set(page() + 1)">Ver más ({{ filtered().length - visible().length }})</button> }
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      @if (connected()) { <button mat-button type="button" (click)="disconnect()">Cambiar clave</button> }
      <button mat-button type="button" mat-dialog-close>Cerrar</button>
    </mat-dialog-actions>
  `,
  styles: `
    h2 { display: flex; align-items: center; gap: 8px; }
    h3 { margin: 0; font-size: 1.05rem; }
    .lead { color: var(--muted); margin: 0 0 12px; }
    label { display: block; font-weight: 600; margin: 8px 0 4px; }
    input:not([type=checkbox]):not([type=radio]), textarea { width: 100%; box-sizing: border-box; padding: 0 12px; border: 1px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); font: inherit; }
    input:not([type=checkbox]):not([type=radio]) { height: 44px; }
    textarea { padding: 10px 12px; font-family: ui-monospace, monospace; }
    input:focus-visible, textarea:focus-visible { outline: 2px solid var(--brand); outline-offset: 1px; }
    small, .hint { color: var(--muted); font-size: .85rem; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .grid > * { min-width: 0; }
    .wide { grid-column: 1 / -1; }
    fieldset { border: 1px solid var(--line); border-radius: 12px; padding: 8px 12px; margin: 0; }
    .opt { display: flex; gap: 8px; align-items: center; font-weight: 500; }
    .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }
    .row.top { margin-top: 0; } .stats { color: var(--muted); font-size: .9rem; }
    .count { margin-right: auto; }
    .picker ul { list-style: none; margin: 0; padding: 0; max-height: 240px; overflow: auto; border: 1px solid var(--line); border-radius: 12px; }
    .picker li label { display: flex; gap: 10px; align-items: center; margin: 0; padding: 8px 12px; font-weight: 500; cursor: pointer; }
    .picker li:nth-child(even) { background: var(--brand-soft); }
    .picker .n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .picker .pr { color: var(--muted); font-variant-numeric: tabular-nums; }
    .none { padding: 14px; color: var(--muted); list-style: none; }
    .error { color: var(--danger); margin: 4px 0; }
    .ok { display: flex; gap: 8px; align-items: center; margin: 0 0 8px; } .ok mat-icon { color: var(--brand); }
    .legacy { margin: 4px 0 12px; padding: 10px 12px; border: 1px dashed var(--brand); border-radius: 12px; }
    .legacy summary { cursor: pointer; font-weight: 600; } .legacy textarea { margin: 8px 0; }
    .bar { display: grid; gap: 8px; margin-bottom: 10px; }
    .chips { display: flex; gap: 6px; flex-wrap: wrap; }
    .chip { height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font: inherit; cursor: pointer; }
    .chip.on { background: var(--brand); border-color: var(--brand); color: #fff; }
    .codes { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
    .codes li:not(.none) { display: grid; grid-template-columns: 1fr auto; gap: 4px 8px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
    .codes li.used { opacity: .7; }
    .main { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .code { font-family: ui-monospace, monospace; letter-spacing: .02em; }
    .pct { padding: 1px 8px; border-radius: 999px; background: var(--brand-soft); color: var(--brand); font-weight: 700; font-size: .85rem; }
    .state { font-size: .8rem; font-weight: 600; } .state.free { color: var(--brand); } .state.used { color: var(--muted); }
    .meta { grid-column: 1; display: flex; flex-wrap: wrap; gap: 4px 12px; color: var(--muted); font-size: .85rem; }
    .acts { grid-row: 1 / span 2; grid-column: 2; display: flex; align-items: center; }
    @media (max-width: 560px) { .grid { grid-template-columns: minmax(0, 1fr); } }
  `,
})
export class GiftCodesDialog implements OnInit {
  private readonly snack = inject(MatSnackBar);
  private readonly catalog = inject(CatalogService);

  protected readonly limit = LIMIT;
  protected readonly emptySet = new Set<string>();
  protected readonly filters: { id: Filter; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'libres', label: 'Disponibles' },
    { id: 'usados', label: 'Usados' },
  ];

  protected readonly adminKey = signal(key.get());
  protected readonly connected = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly view = signal<View>('list');

  protected readonly items = signal<CodeRow[]>([]);
  private readonly data = inject<GiftCodesData | null>(MAT_DIALOG_DATA, { optional: true });
  protected readonly search = signal(this.data?.search ?? '');
  protected readonly filter = signal<Filter>('todos');
  protected readonly page = signal(1);
  protected readonly oldText = signal('');

  // Formulario (crear o editar)
  protected readonly editing = signal<CodeRow | null>(null);
  protected readonly percent = signal(100);
  protected readonly count = signal(1);
  protected readonly custom = signal('');
  protected readonly note = signal('');
  protected readonly maxPrice = signal(0);
  protected readonly restrict = signal<'all' | 'some'>('all');
  protected readonly query = signal('');
  protected readonly picked = signal<Set<string>>(new Set());
  protected readonly made = signal<string[]>([]);

  protected readonly stats = computed(() => {
    const usados = this.items().filter((r) => r.usado).length;
    return { usados, libres: this.items().length - usados };
  });
  protected readonly legacy = computed(() => this.items().filter((r) => !r.code).length);
  protected readonly filtered = computed(() => {
    const q = normalize(this.search());
    const f = this.filter();
    return this.items().filter(
      (r) =>
        (f === 'todos' || (f === 'usados') === r.usado) &&
        (!q || normalize(`${r.code ?? ''} ${r.lote ?? ''} ${r.detalle ?? ''} ${r.producto ?? ''}`).includes(q)),
    );
  });
  protected readonly visible = computed(() => this.filtered().slice(0, this.page() * PAGE));
  protected readonly hasMore = computed(() => this.filtered().length > this.visible().length);

  private readonly matches = computed(() => {
    const q = normalize(this.query());
    return this.catalog.products().filter((p) => !p.sold && (!q || normalize(`${p.name} ${p.collection ?? ''} ${p.category}`).includes(q)));
  });
  protected readonly shown = computed(() => this.matches().slice(0, LIMIT));
  protected readonly more = computed(() => this.matches().length > LIMIT);
  protected readonly canSave = computed(
    () => !this.busy() && this.percent() >= 1 && this.percent() <= 100 && (!!this.editing() || (this.count() >= 1 && this.count() <= 200)) && (this.restrict() === 'all' || this.picked().size > 0),
  );

  ngOnInit() {
    if (this.adminKey()) void this.connect();
  }

  private async call(op: string, data: object = {}) {
    this.busy.set(true);
    try {
      const res = await fetch(`${CODES_API}/codigos/admin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': this.adminKey().trim() },
        body: JSON.stringify({ op, ...data }),
      });
      if (res.status === 403) {
        this.connected.set(false);
        key.set('');
        this.error.set('Clave incorrecta. Debe ser la misma ADMIN_KEY que guardaste en Cloudflare.');
        return null;
      }
      return await res.json();
    } catch {
      this.error.set('No hay conexión con el servidor. Revisa tu internet.');
      return null;
    } finally {
      this.busy.set(false);
    }
  }

  private async reload() {
    const r = await this.call('listar');
    if (Array.isArray(r)) this.items.set(r as CodeRow[]);
    return !!r;
  }

  protected async connect() {
    this.error.set('');
    if (!(await this.reload())) return;
    key.set(this.adminKey().trim());
    this.connected.set(true);
  }

  protected disconnect() {
    key.set('');
    this.adminKey.set('');
    this.connected.set(false);
  }

  /** Nombres de los productos de un código (o "Cualquier producto"). */
  protected scope(r: CodeRow): string {
    const cap = r.maxPrice ? `Menos de $${new Intl.NumberFormat('es-CO').format(r.maxPrice)}` : '';
    if (!r.ids) return cap ? `${cap} (ya con descuento)` : 'Cualquier producto';
    if (cap) return `${cap} · solo productos elegidos`;
    const names = this.catalog.products().filter((p) => p.ids.some((id) => r.ids!.includes(id))).map((p) => p.name);
    if (!names.length) return 'Productos elegidos (ya no están en la tienda)';
    return names.length <= 2 ? names.join(' · ') : `${names.slice(0, 2).join(' · ')} y ${names.length - 2} más`;
  }

  protected newCodes() {
    this.editing.set(null);
    this.percent.set(100);
    this.count.set(1);
    this.maxPrice.set(0);
    this.custom.set('');
    this.note.set('');
    this.restrict.set('all');
    this.query.set('');
    this.picked.set(new Set());
    this.error.set('');
    this.view.set('form');
  }

  protected edit(r: CodeRow) {
    this.editing.set(r);
    this.percent.set(r.percent);
    this.maxPrice.set(r.maxPrice ?? 0);
    this.note.set(r.lote ?? '');
    this.restrict.set(r.ids ? 'some' : 'all');
    this.query.set('');
    this.picked.set(new Set(r.ids ? this.catalog.products().filter((p) => p.ids.some((id) => r.ids!.includes(id))).map((p) => p.id) : []));
    this.error.set('');
    this.view.set('form');
  }

  protected toggle(id: string) {
    this.picked.update((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  protected pickShown() {
    this.picked.update((s) => new Set([...s, ...this.shown().map((p) => p.id)]));
  }

  /** Todos los ids de cada producto elegido (si hay varias unidades iguales, todas valen). */
  private chosenIds() {
    return this.restrict() === 'some' ? this.catalog.products().filter((p) => this.picked().has(p.id)).flatMap((p) => p.ids) : [];
  }

  protected async save() {
    this.error.set('');
    const target = this.editing();
    if (target) {
      const r = await this.call('editar', { id: target.id, percent: this.percent(), note: this.note(), ids: this.chosenIds(), maxPrice: this.maxPrice() > 0 ? this.maxPrice() : null });
      if (!r?.ok) return void (r && this.error.set(ERRORS[r.reason] ?? 'No se pudo guardar.'));
      await this.reload();
      this.snack.open('Código actualizado.', 'Listo', { duration: 3000 });
      this.view.set('list');
      return;
    }
    const r = await this.call('crear', { percent: this.percent(), count: this.count(), note: this.note(), ids: this.chosenIds(), maxPrice: this.maxPrice() > 0 ? this.maxPrice() : null, custom: this.count() === 1 ? this.custom() : '' });
    if (!r?.ok) return void (r && this.error.set(ERRORS[r.reason] ?? 'No se pudo crear.'));
    this.made.set(r.codes as string[]);
    await this.reload();
    this.view.set('made');
  }

  protected async remove(r: CodeRow) {
    if (!confirm(`¿Eliminar el código ${r.code ?? 'antiguo'}? Esta acción no se puede deshacer.`)) return;
    const res = await this.call('eliminar', { id: r.id });
    if (!res?.ok) return void this.snack.open(ERRORS[res?.reason] ?? 'No se pudo eliminar.', 'Entendido');
    this.items.update((l) => l.filter((x) => x.id !== r.id));
  }

  protected async adopt() {
    const codes = this.oldText().split(/[\s,;]+/).filter((c) => /[A-Za-z0-9]{6,}/.test(c));
    const res = await this.call('adoptar', { codes });
    if (!res?.ok) return;
    this.oldText.set('');
    await this.reload();
    this.snack.open(`${res.updated} códigos recuperados.`, 'Listo', { duration: 4000 });
  }

  protected async copy(codes: string[]) {
    try {
      await navigator.clipboard.writeText(codes.join('\n'));
      this.snack.open(codes.length === 1 ? 'Código copiado.' : 'Códigos copiados.', 'Listo', { duration: 3000 });
    } catch {
      this.snack.open('No se pudo copiar. Selecciónalo y cópialo a mano.', 'Entendido');
    }
  }

  protected download(codes: string[], percent: number) {
    const csv = `codigo,descuento\n${codes.map((c) => `${c},${percent}%`).join('\n')}\n`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `codigos-${percent}pct.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
}
