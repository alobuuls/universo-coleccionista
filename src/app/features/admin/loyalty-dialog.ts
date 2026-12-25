import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CODES_API } from '../../core/contact';
import { GiftCodesDialog } from './gift-codes-dialog';

const KEY = 'uc-admin-key';

interface Prize { id: string; code: string; at: string; percent: number; maxPrice: number | null; soloAlgunos: boolean; usado: boolean }
interface Entry { at: string; n: number; motivo: string }
interface Member { usuario: string; nombre: string; telefono?: string; registrado?: boolean; sellos: number; premios: Prize[]; historial: Entry[] }

const safe = {
  get: () => { try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; } },
  set: (v: string) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* sin almacenamiento */ } },
};

/** Clientes del programa de sellos: crear usuarios, sumar sellos y entregar premios. */
@Component({
  selector: 'app-loyalty-dialog',
  imports: [MatButtonModule, MatDialogModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 mat-dialog-title><mat-icon aria-hidden="true">loyalty</mat-icon> Clientes y sellos</h2>
    <mat-dialog-content>
      @if (!connected()) {
        <p class="lead">Escribe tu <strong>clave de administración</strong> (la que guardaste en Cloudflare como ADMIN_KEY). Se guarda solo en este navegador.</p>
        <form (submit)="$event.preventDefault(); connect()">
          <label for="ak">Clave de administración</label>
          <input id="ak" type="password" autocomplete="off" [value]="key()" (input)="key.set($any($event.target).value)" />
          @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
          <button mat-flat-button type="submit" [disabled]="busy() || !key().trim()">{{ busy() ? 'Conectando…' : 'Conectar' }}</button>
        </form>
      } @else {
        <form class="new" (submit)="$event.preventDefault(); create()">
          <div>
            <label for="nu">Usuario</label>
            <input id="nu" placeholder="maria" autocapitalize="none" [value]="newUser()" (input)="newUser.set($any($event.target).value)" />
          </div>
          <div>
            <label for="nn">Nombre</label>
            <input id="nn" placeholder="María Pérez" [value]="newName()" (input)="newName.set($any($event.target).value)" />
          </div>
          <button mat-flat-button type="submit" [disabled]="busy() || newUser().trim().length < 3">Crear cliente</button>
        </form>
        @if (tempKey(); as t) {
          <p class="found" role="status"><mat-icon aria-hidden="true">key</mat-icon><span>Clave temporal de <strong>&#64;{{ t.usuario }}</strong>: <strong class="tk">{{ t.clave }}</strong>. Pásasela por WhatsApp; no se vuelve a mostrar.</span></p>
        }
        <p class="hint">Los clientes se registran solos desde «Mis sellos» y aparecen aquí. También puedes crearlos tú: se les da una clave temporal.</p>

        <div class="bar">
          <input type="search" aria-label="Buscar cliente" placeholder="Buscar cliente…" [value]="query()" (input)="query.set($any($event.target).value)" />
          <input aria-label="Motivo del sello" placeholder="Motivo (ej. Compra llavero)" [value]="reason()" (input)="reason.set($any($event.target).value)" />
        </div>

        @for (m of shown(); track m.usuario) {
          <article class="member" [class.ready]="m.sellos >= meta()">
            <header>
              <div>
                <strong>{{ m.nombre }}</strong>
                <span class="user">&#64;{{ m.usuario }}@if (m.telefono) { · <a [href]="'https://wa.me/' + m.telefono" target="_blank" rel="noopener">{{ m.telefono }}</a> }</span>
              </div>
              <span class="count" [attr.aria-label]="m.sellos + ' de ' + meta() + ' sellos'">
                @for (n of slots(); track n) { <i [class.on]="n <= m.sellos"></i> }
                <b>{{ m.sellos }}/{{ meta() }}</b>
              </span>
            </header>

            <div class="row">
              <input class="amt" type="number" min="0" step="1000" inputmode="numeric" [attr.aria-label]="'Valor de la compra de ' + m.nombre" placeholder="Compra $" [value]="amounts()[m.usuario] ?? ''" (input)="setAmount(m.usuario, $any($event.target).value)" />
              <button mat-flat-button type="button" [disabled]="busy() || stampsFor(m) < 1" (click)="addPurchase(m)">{{ stampsFor(m) > 0 ? 'Sumar ' + stampsFor(m) + (stampsFor(m) === 1 ? ' sello' : ' sellos') : 'Sumar sellos' }}</button>
              <button mat-stroked-button type="button" [disabled]="busy()" (click)="add(m, 1)">+1</button>
              <button mat-stroked-button type="button" [disabled]="busy() || m.sellos < 1" (click)="add(m, -1)">−1</button>
              <button mat-button type="button" [disabled]="busy()" (click)="reset(m)">Reiniciar clave</button>
              <button mat-icon-button type="button" aria-label="Eliminar cliente" (click)="remove(m)"><mat-icon>delete</mat-icon></button>
            </div>

            @for (p of m.premios; track p.id) {
              <p class="gift" [class.done]="p.usado">
                <mat-icon aria-hidden="true">{{ p.usado ? 'check_circle' : 'redeem' }}</mat-icon>
                <span><strong>{{ p.code }}</strong> · {{ p.percent }} %@if (p.maxPrice) { · menos de {{ p.maxPrice }} }@if (p.soloAlgunos) { · solo algunos productos } · {{ p.usado ? 'usado' : 'disponible' }}</span>
                @if (!p.usado) { <button mat-button type="button" (click)="editCode(p)">Editar</button> }
              </p>
            }
          </article>
        } @empty {
          <p class="hint">{{ members().length ? 'Ningún cliente coincide.' : 'Aún no hay clientes. Crea el primero arriba.' }}</p>
        }
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      @if (connected()) { <button mat-button type="button" (click)="disconnect()">Cambiar clave</button> }
      <button mat-button type="button" mat-dialog-close>Cerrar</button>
    </mat-dialog-actions>
  `,
  styles: `
    h2 { display: flex; align-items: center; gap: 8px; }
    .lead, .hint { color: var(--muted); margin: 0 0 12px; font-size: .92rem; }
    label { display: block; font-weight: 600; margin: 8px 0 4px; }
    input { width: 100%; box-sizing: border-box; height: 44px; padding: 0 12px; border: 1px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); font: inherit; }
    input:focus-visible { outline: 2px solid var(--brand); outline-offset: 1px; }
    .error { color: var(--danger); margin: 6px 0; }
    .new { display: grid; grid-template-columns: 1fr 1fr auto; gap: 10px; align-items: end; margin-bottom: 8px; }
    .bar { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 8px 0 14px; }
    .member { padding: 14px; margin-bottom: 10px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); }
    .member.ready { border-color: var(--accent); box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 30%, transparent); }
    header { display: flex; justify-content: space-between; gap: 10px; align-items: center; flex-wrap: wrap; }
    .user { margin-left: 8px; color: var(--muted); font-size: .88rem; }
    .count { display: inline-flex; gap: 5px; align-items: center; }
    .count i { width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--line); }
    .count i.on { background: var(--brand); border-color: var(--brand); }
    .count b { margin-left: 6px; }
    .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 10px; }
    .found { display: flex; align-items: center; gap: 10px; margin: 10px 0; padding: 10px; border-radius: 10px; background: var(--brand-soft); }
    .tk { font-family: monospace; font-size: 1.1rem; letter-spacing: .08em; user-select: all; }
    .amt { width: 130px; }
    .verify { margin: 4px 0 14px; padding: 12px; border: 1px dashed var(--brand); border-radius: 14px; }
    .vrow { display: grid; grid-template-columns: 1fr auto; gap: 8px; }
    .found { display: flex; align-items: center; gap: 10px; margin: 10px 0 0; padding: 10px; border-radius: 10px; background: var(--brand-soft); }
    .found span { flex: 1; } .found.used { opacity: .7; }
    .gift { display: flex; align-items: center; gap: 8px; margin: 10px 0 0; padding: 8px 10px; border-radius: 10px; background: var(--brand-soft); }
    .gift span { flex: 1; } .gift.done { opacity: .6; }
    @media (max-width: 600px) { .new, .bar { grid-template-columns: 1fr; } }
  `,
})
export class LoyaltyDialog implements OnInit {
  private readonly snack = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);
  protected readonly stampValue = signal(25000);
  protected readonly tempKey = signal<{ usuario: string; clave: string } | null>(null);
  protected readonly amounts = signal<Record<string, string>>({});

  protected readonly key = signal(safe.get());
  protected readonly connected = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly meta = signal(7);
  protected readonly members = signal<Member[]>([]);
  protected readonly query = signal('');
  protected readonly reason = signal('');
  protected readonly newUser = signal('');
  protected readonly newName = signal('');

  protected readonly slots = computed(() => Array.from({ length: this.meta() }, (_, i) => i + 1));
  protected readonly shown = computed(() => {
    const q = this.query().trim().toLowerCase();
    return q ? this.members().filter((m) => `${m.nombre} ${m.usuario}`.toLowerCase().includes(q)) : this.members();
  });

  ngOnInit() {
    if (this.key()) void this.connect();
  }

  private async call(op: string, data: object = {}): Promise<{ ok: boolean; reason?: string; [k: string]: unknown } | null> {
    this.busy.set(true);
    try {
      const res = await fetch(`${CODES_API}/fidelidad/admin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': this.key().trim() },
        body: JSON.stringify({ op, ...data }),
      });
      if (res.status === 403) {
        this.connected.set(false);
        safe.set('');
        this.error.set('Clave incorrecta. Debe ser la misma ADMIN_KEY que guardaste en Cloudflare.');
        return null;
      }
      return await res.json();
    } catch {
      this.error.set('No hay conexión con el bot. Revisa tu internet.');
      this.snack.open('No hay conexión con el bot.', 'Entendido');
      return null;
    } finally {
      this.busy.set(false);
    }
  }

  protected async connect() {
    this.error.set('');
    const r = await this.call('listar');
    if (!r?.ok) return;
    safe.set(this.key().trim());
    this.members.set(r['usuarios'] as Member[]);
    this.meta.set(r['meta'] as number);
    this.stampValue.set((r['valorSello'] as number) || 25000);
    this.connected.set(true);
  }

  protected disconnect() {
    safe.set('');
    this.key.set('');
    this.connected.set(false);
  }

  private replace(u: Member) {
    this.members.update((list) => list.map((m) => (m.usuario === u.usuario ? u : m)));
  }

  private readonly texts: Record<string, string> = {
    existe: 'Ese usuario ya existe.', 'usuario-corto': 'El usuario necesita al menos 3 letras o números.',
    'faltan-sellos': 'Aún no tiene los sellos necesarios.', 'no-existe': 'Ya no existe.', texto: 'Escribe cuál es el premio.',
  };
  private fail(r: { reason?: string } | null) {
    if (r) this.snack.open(this.texts[r.reason ?? ''] ?? 'No se pudo completar. Inténtalo de nuevo.', 'Entendido');
  }

  protected async create() {
    const r = await this.call('crear', { usuario: this.newUser(), nombre: this.newName() });
    if (!r?.ok) return this.fail(r);
    this.members.update((l) => [...l, r['usuario'] as Member].sort((a, b) => a.nombre.localeCompare(b.nombre)));
    this.newUser.set('');
    this.newName.set('');
    this.tempKey.set({ usuario: (r['usuario'] as Member).usuario, clave: r['clave'] as string });
  }

  protected async add(m: Member, n: number) {
    const r = await this.call('sumar', { usuario: m.usuario, n, motivo: this.reason() });
    if (!r?.ok) return this.fail(r);
    this.replace(r['usuario'] as Member);
  }

  protected setAmount(user: string, v: string) {
    this.amounts.update((a) => ({ ...a, [user]: v }));
  }

  protected stampsFor(m: Member): number {
    const n = Math.floor(Number(this.amounts()[m.usuario] ?? 0) / this.stampValue());
    return Number.isFinite(n) && n > 0 ? Math.min(n, 20) : 0;
  }

  protected async addPurchase(m: Member) {
    const n = this.stampsFor(m);
    const monto = Number(this.amounts()[m.usuario]);
    const r = await this.call('sumar', { usuario: m.usuario, n, motivo: `Compra $${monto.toLocaleString('es-CO')}` });
    if (!r?.ok) return this.fail(r);
    this.replace(r['usuario'] as Member);
    this.amounts.update((a) => ({ ...a, [m.usuario]: '' }));
  }

  protected editCode(p: Prize) {
    this.dialog.open(GiftCodesDialog, { width: '720px', maxWidth: '95vw', data: { search: p.code } });
  }

  protected async reset(m: Member) {
    if (!confirm(`¿Reiniciar la clave de ${m.nombre}? La actual dejará de servir.`)) return;
    const r = await this.call('reiniciar', { usuario: m.usuario });
    if (!r?.ok) return this.fail(r);
    this.tempKey.set({ usuario: m.usuario, clave: r['clave'] as string });
  }

  protected async remove(m: Member) {
    if (!confirm(`¿Eliminar a ${m.nombre}? Se pierden sus sellos.`)) return;
    const r = await this.call('eliminar', { usuario: m.usuario });
    if (!r?.ok) return this.fail(r);
    this.members.update((l) => l.filter((x) => x.usuario !== m.usuario));
  }
}
