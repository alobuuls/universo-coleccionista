import { ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { STORE_NAME, whatsappUrl } from '../../core/contact';
import { Loyalty, Prize } from '../../core/loyalty';

type Stage = 'shake' | 'open' | 'code';
const COLORS = ['#f5b301', '#ff5d8f', '#5b8def', '#3ccf91', '#ffffff', '#b06cff'];

@Component({
  selector: 'app-loyalty',
  imports: [MatButtonModule, MatIconModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <h1>Mis sellos</h1>

      @if (loyalty.client(); as c) {
        <section class="card" aria-labelledby="hi">
          <div class="head">
            <h2 id="hi">Hola, {{ c.nombre }}</h2>
            <button mat-button type="button" (click)="loyalty.logout()">Salir</button>
          </div>

          <ol class="stamps" [attr.aria-label]="c.sellos + ' de ' + c.meta + ' sellos'">
            @for (n of slots(); track n) {
              <li [class.on]="n <= c.sellos" [class.gift]="n === c.meta">
                <mat-icon aria-hidden="true">{{ n === c.meta ? 'redeem' : n <= c.sellos ? 'check' : 'star_outline' }}</mat-icon>
              </li>
            }
          </ol>

          <p class="progress" role="status">
            @if (c.sellos >= c.meta) {
              <strong>¡Completaste tus {{ c.meta }} sellos!</strong> Abre tu regalo: es un código de descuento solo para ti.
            } @else {
              Llevas <strong>{{ c.sellos }}</strong> de {{ c.meta }}. Te {{ c.meta - c.sellos === 1 ? 'falta' : 'faltan' }}
              <strong>{{ c.meta - c.sellos }}</strong> {{ c.meta - c.sellos === 1 ? 'sello' : 'sellos' }} para tu regalo.
            }
          </p>
          @if (c.sellos >= c.meta) {
            <button mat-flat-button type="button" class="open" [disabled]="loyalty.busy()" (click)="open()">
              <mat-icon aria-hidden="true">redeem</mat-icon> Abrir mi regalo
            </button>
          }
          @if (loyalty.error()) { <p class="error" role="alert">{{ loyalty.error() }}</p> }
        </section>

        @if (c.premios.length) {
          <section aria-labelledby="pz">
            <h2 id="pz">Tus códigos de regalo</h2>
            <ul class="prizes">
              @for (p of c.premios; track p.id) {
                <li [class.used]="p.usado">
                  <div class="code-row">
                    <strong class="code">{{ p.code }}</strong>
                    <span class="state" [class.free]="!p.usado">{{ p.usado ? 'Usado' : 'Disponible' }}</span>
                  </div>
                  <span class="rule">{{ rule(p) }}</span>
                  <div class="acts">
                    <button mat-stroked-button type="button" (click)="copy(p.code)"><mat-icon>content_copy</mat-icon> Copiar</button>
                    @if (!p.usado) { <a mat-flat-button routerLink="/">Usar en la tienda</a> }
                  </div>
                </li>
              }
            </ul>
            <p class="hint">Pega el código en la página del producto, en «¿Tienes un código de descuento?». Sirve una sola vez.</p>
          </section>
        }

        @if (c.historial.length) {
          <section aria-labelledby="hs">
            <h2 id="hs">Movimientos</h2>
            <ul class="log">
              @for (h of c.historial; track h.at) {
                <li>
                  <span class="n" [class.minus]="h.n < 0">{{ h.n > 0 ? '+' : '' }}{{ h.n }}</span>
                  <span>{{ h.motivo }}</span>
                  <time [attr.datetime]="h.at">{{ day(h.at) }}</time>
                </li>
              }
            </ul>
          </section>
        }
      } @else {
        <section class="card" aria-labelledby="login">
          <div class="tabs" role="tablist" aria-label="Acceso">
            <button type="button" role="tab" [attr.aria-selected]="mode() === 'in'" [class.on]="mode() === 'in'" (click)="setMode('in')">Entrar</button>
            <button type="button" role="tab" [attr.aria-selected]="mode() === 'up'" [class.on]="mode() === 'up'" (click)="setMode('up')">Crear cuenta</button>
          </div>
          <h2 id="login">{{ mode() === 'in' ? 'Entra para ver tus sellos' : 'Crea tu cuenta gratis' }}</h2>
          <form (submit)="$event.preventDefault(); submit()">
            @if (mode() === 'up') {
              <label for="n">Tu nombre</label>
              <input id="n" autocomplete="name" [value]="name()" (input)="name.set($any($event.target).value)" />
            }
            <label for="u">Usuario</label>
            <input id="u" autocomplete="username" autocapitalize="none" [value]="user()" (input)="user.set($any($event.target).value)" />
            <label for="k">Clave</label>
            <input id="k" type="password" [attr.autocomplete]="mode() === 'in' ? 'current-password' : 'new-password'" [attr.minlength]="mode() === 'up' ? 6 : null" [value]="pass()" (input)="pass.set($any($event.target).value)" />
            @if (mode() === 'up') {
              <p class="hint">Mínimo 6 caracteres.</p>
              <label for="t">WhatsApp (opcional)</label>
              <input id="t" type="tel" inputmode="tel" autocomplete="tel" placeholder="300 123 4567" [value]="phone()" (input)="phone.set($any($event.target).value)" />
            }
            @if (loyalty.error()) { <p class="error" role="alert">{{ loyalty.error() }}</p> }
            <button mat-flat-button type="submit" [disabled]="loyalty.busy() || !user().trim() || !pass().trim()">
              {{ loyalty.busy() ? 'Un momento…' : mode() === 'in' ? 'Entrar' : 'Crear mi cuenta' }}
            </button>
          </form>
          <p class="help">¿Olvidaste tu clave? <a [href]="ask" target="_blank" rel="noopener">Escríbenos por WhatsApp</a> y te la reiniciamos.</p>
        </section>
      }

      <section class="how" aria-labelledby="how">
        <h2 id="how">Cómo funciona</h2>
        <ol>
          <li>Crea tu cuenta en {{ store }} (es gratis) y haz tus compras.</li>
          <li>Por cada $25.000 en compras te sumamos 1 sello.</li>
          <li>Con {{ loyalty.client()?.meta ?? 7 }} sellos abres un regalo: un código de <strong>50 %</strong> de descuento de un solo uso, para productos de menos de $50.000 (ya con su descuento).</li>
        </ol>
        <a mat-button routerLink="/">Volver a la tienda</a>
      </section>
    </div>

    @if (gift(); as g) {
      <div class="overlay" role="dialog" aria-modal="true" aria-label="Tu regalo" (keydown.escape)="close()">
        <div class="stage" [attr.data-stage]="g.stage">
          @if (g.stage !== 'code') {
            <div class="box" aria-hidden="true">
              <div class="lid"><i class="bow l"></i><i class="bow r"></i></div>
              <div class="base"></div>
              <div class="glow"></div>
            </div>
            <p class="wait" aria-live="polite">{{ g.stage === 'shake' ? 'Tienes un regalo…' : '¡Se abre!' }}</p>
          }
          @if (g.stage !== 'shake') {
            <div class="confetti" aria-hidden="true">
              @for (c of confetti; track $index) {
                <span [style.--dx.px]="c.dx" [style.--dy.px]="c.dy" [style.--r.deg]="c.r" [style.--d.ms]="c.d" [style.background]="c.color"></span>
              }
            </div>
          }
          @if (g.stage === 'code') {
            <div class="reveal">
              <mat-icon aria-hidden="true">celebration</mat-icon>
              <h2>¡Felicidades!</h2>
              <p>Este es tu código de regalo:</p>
              <strong class="big" #codeBox tabindex="-1">{{ g.code }}</strong>
              <p class="rule2">50 % de descuento en un producto de menos de $50.000 (ya con su descuento). Un solo uso.</p>
              <div class="acts">
                <button mat-flat-button type="button" (click)="copy(g.code)"><mat-icon>content_copy</mat-icon> Copiar código</button>
                <button mat-button type="button" #closeBtn (click)="close()">Listo</button>
              </div>
            </div>
          }
        </div>
      </div>
    }
  `,
  styles: `
    .page { width: min(720px, 100% - 32px); margin-inline: auto; padding: 24px 0 56px; display: grid; gap: 20px; }
    h1 { margin: 0; } h2 { margin: 0 0 10px; font-family: var(--font-display); font-size: 1.2rem; }
    .card { padding: 20px; border-radius: var(--radius); background: var(--surface); border: 1px solid var(--line); }
    .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; h2 { margin: 0; } }
    .stamps { display: flex; gap: 8px; list-style: none; margin: 18px 0 12px; padding: 0; flex-wrap: wrap; }
    .stamps li { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; border: 2px dashed var(--line); color: var(--muted); transition: transform .3s var(--ease), background .3s; }
    .stamps li.on { border: 2px solid var(--brand); background: var(--brand); color: #fff; transform: rotate(-6deg); }
    .stamps li.gift { border-color: var(--accent); color: var(--accent); }
    .stamps li.gift.on { background: var(--accent); color: var(--on-accent); }
    .progress { margin: 0 0 14px; }
    .open { height: 52px; font-size: 1.05rem; animation: nudge 2s ease-in-out infinite; }
    @keyframes nudge { 50% { transform: scale(1.03); } }
    form { display: grid; gap: 6px; }
    label { font-weight: 600; margin-top: 6px; }
    input { height: 48px; padding: 0 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); font: inherit; }
    input:focus-visible { outline: 2px solid var(--brand); outline-offset: 1px; }
    .tabs { display: flex; gap: 6px; padding: 4px; margin-bottom: 12px; border-radius: 12px; background: var(--brand-soft); }
    .tabs button { flex: 1; height: 38px; border: 0; border-radius: 9px; background: none; color: var(--ink); font: inherit; font-weight: 600; cursor: pointer; }
    .tabs button.on { background: var(--surface); box-shadow: 0 1px 4px rgb(0 0 0 / .15); color: var(--brand); }
    .hint { margin: 0; color: var(--muted); font-size: .85rem; }
    form button { margin-top: 10px; align-self: start; }
    .error { margin: 8px 0 0; color: var(--danger); }
    .help, .hint { margin: 14px 0 0; color: var(--muted); font-size: .92rem; }
    .prizes, .log { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
    .prizes li { display: grid; gap: 8px; padding: 14px; border-radius: 14px; background: var(--brand-soft); border: 1px dashed var(--brand); }
    .prizes li.used { opacity: .6; border-style: solid; border-color: var(--line); }
    .code-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .code { font-family: ui-monospace, monospace; font-size: 1.25rem; letter-spacing: .04em; }
    .state { font-size: .8rem; font-weight: 700; color: var(--muted); } .state.free { color: var(--brand); }
    .rule { color: var(--muted); font-size: .9rem; }
    .acts { display: flex; gap: 8px; flex-wrap: wrap; }
    .log li { display: flex; gap: 12px; align-items: baseline; padding: 8px 0; border-bottom: 1px solid var(--line); }
    .log .n { min-width: 2.5ch; font-weight: 800; color: var(--brand); } .log .n.minus { color: var(--muted); }
    .log time { margin-left: auto; color: var(--muted); font-size: .85rem; }
    .how ol { margin: 0 0 8px; padding-left: 20px; display: grid; gap: 4px; color: var(--muted); }
    @media (max-width: 480px) { .stamps li { width: 40px; height: 40px; } }

    /* Regalo animado */
    .overlay { position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: 16px; background: radial-gradient(circle at 50% 40%, rgb(40 20 90 / .82), rgb(10 8 30 / .94)); animation: fade .3s ease-out; overflow: hidden; }
    @keyframes fade { from { opacity: 0; } }
    .stage { position: relative; display: grid; justify-items: center; width: min(420px, 100%); }
    .box { position: relative; width: 150px; height: 150px; animation: shake 1.6s ease-in-out both; }
    [data-stage=open] .box { animation: pop .9s ease-out both; }
    .base { position: absolute; bottom: 0; left: 8px; right: 8px; height: 100px; border-radius: 6px 6px 12px 12px; background: linear-gradient(90deg, #6b3df0 0 42%, #ffd23f 42% 58%, #6b3df0 58%); box-shadow: 0 14px 30px rgb(0 0 0 / .45); }
    .lid { position: absolute; top: 14px; left: 0; right: 0; height: 40px; z-index: 2; border-radius: 8px; background: linear-gradient(90deg, #7d52ff 0 42%, #ffd23f 42% 58%, #7d52ff 58%); transform-origin: 0 100%; }
    [data-stage=open] .lid { animation: lid .9s cubic-bezier(.3, 1.4, .5, 1) both; }
    .bow { position: absolute; top: -26px; width: 36px; height: 30px; border: 6px solid #ffd23f; border-radius: 50% 50% 0 50%; }
    .bow.l { left: 50%; transform: translateX(-98%) rotate(-12deg); }
    .bow.r { left: 50%; transform: translateX(-2%) scaleX(-1) rotate(-12deg); }
    .glow { position: absolute; left: 50%; top: 40px; width: 10px; height: 10px; border-radius: 50%; opacity: 0; transform: translateX(-50%); background: #fff8d0; box-shadow: 0 0 80px 50px rgb(255 224 120 / .9); }
    [data-stage=open] .glow { animation: glow .9s ease-out both; }
    @keyframes shake { 0%, 100% { transform: rotate(0); } 10% { transform: rotate(-6deg) translateY(-4px); } 20% { transform: rotate(6deg); } 30% { transform: rotate(-8deg) translateY(-6px); } 40% { transform: rotate(8deg); } 50% { transform: rotate(-4deg); } 60% { transform: rotate(4deg) scale(1.04); } 80% { transform: scale(1.12); } }
    @keyframes pop { 0% { transform: scale(1.12); } 40% { transform: scale(.94); } 100% { transform: scale(1); opacity: 0; } }
    @keyframes lid { to { transform: translateY(-120px) rotate(-35deg); opacity: 0; } }
    @keyframes glow { 0% { opacity: 0; } 40% { opacity: 1; } 100% { opacity: 0; } }
    .wait { margin: 28px 0 0; color: #fff; font-weight: 600; font-size: 1.1rem; }
    .confetti { position: absolute; left: 50%; top: 40%; width: 0; height: 0; pointer-events: none; }
    .confetti span { position: absolute; width: 9px; height: 14px; border-radius: 2px; opacity: 0; animation: burst 1.6s cubic-bezier(.2, .8, .3, 1) var(--d) both; }
    @keyframes burst { 0% { opacity: 1; transform: translate(0, 0) rotate(0); } 60% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--dx), calc(var(--dy) + 220px)) rotate(var(--r)); } }
    .reveal { position: relative; z-index: 1; display: grid; justify-items: center; gap: 6px; padding: 26px 22px; border-radius: 24px; background: var(--surface); text-align: center; animation: rise .55s cubic-bezier(.2, 1.3, .4, 1) both; box-shadow: 0 24px 60px rgb(0 0 0 / .5); }
    @keyframes rise { from { opacity: 0; transform: translateY(40px) scale(.8); } }
    .reveal mat-icon { width: 44px; height: 44px; font-size: 44px; color: var(--accent); }
    .reveal h2 { margin: 0; font-size: 1.6rem; } .reveal p { margin: 0; color: var(--muted); }
    .big { margin: 8px 0; padding: 12px 18px; border-radius: 14px; border: 2px dashed var(--brand); background: var(--brand-soft); font-family: ui-monospace, monospace; font-size: 1.6rem; letter-spacing: .06em; user-select: all; }
    .rule2 { font-size: .9rem; }
    .reveal .acts { justify-content: center; margin-top: 8px; }
    @media (prefers-reduced-motion: reduce) {
      .open, .box, .lid, .glow, .confetti span, .reveal, .overlay, [data-stage=open] .box { animation: none !important; }
      .confetti { display: none; }
    }
  `,
})
export default class LoyaltyPage {
  protected readonly loyalty = inject(Loyalty);
  private readonly snack = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly store = STORE_NAME;
  protected readonly user = signal('');
  protected readonly pass = signal('');
  protected readonly name = signal('');
  protected readonly phone = signal('');
  protected readonly mode = signal<'in' | 'up'>('in');
  protected readonly ask = whatsappUrl('Hola Uc Shop, olvidé mi clave del programa de sellos.');
  protected readonly slots = computed(() => Array.from({ length: this.loyalty.client()?.meta ?? 7 }, (_, i) => i + 1));

  protected readonly gift = signal<{ stage: Stage; code: string } | null>(null);
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private timers: number[] = [];

  /** Confeti: posiciones al azar, repartidas en abanico. */
  protected readonly confetti = Array.from({ length: 34 }, (_, i) => ({
    dx: Math.round((Math.random() - 0.5) * 380),
    dy: -Math.round(60 + Math.random() * 190),
    r: Math.round((Math.random() - 0.5) * 900),
    d: Math.round(i * 12),
    color: COLORS[i % COLORS.length],
  }));

  constructor() {
    this.destroyRef.onDestroy(() => this.timers.forEach(clearTimeout));
  }

  protected setMode(m: 'in' | 'up') {
    this.mode.set(m);
    this.loyalty.error.set('');
  }

  protected submit() {
    const usuario = this.user().trim();
    const clave = this.pass();
    if (this.mode() === 'in') void this.loyalty.login(usuario, clave);
    else void this.loyalty.register({ usuario, nombre: this.name().trim(), telefono: this.phone().trim(), clave });
  }

  protected async open() {
    this.loyalty.error.set('');
    const code = await this.loyalty.openPrize();
    if (!code) {
      this.loyalty.error.set('No pudimos abrir tu regalo. Inténtalo de nuevo.');
      return;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.gift.set({ stage: 'code', code });
      return;
    }
    this.gift.set({ stage: 'shake', code });
    this.timers.push(
      window.setTimeout(() => this.gift.update((g) => g && { ...g, stage: 'open' }), 1700),
      window.setTimeout(() => {
        this.gift.update((g) => g && { ...g, stage: 'code' });
        setTimeout(() => this.closeBtn()?.nativeElement.focus());
      }, 2500),
    );
  }

  protected close() {
    this.timers.forEach(clearTimeout);
    this.gift.set(null);
  }

  protected rule(p: Prize) {
    const parts = [`${p.percent ?? 50} % de descuento`];
    if (p.maxPrice) parts.push(`en productos de menos de $${new Intl.NumberFormat('es-CO').format(p.maxPrice)} (ya con su descuento)`);
    else if (p.soloAlgunos) parts.push('en los productos que te indicamos');
    else parts.push('en cualquier producto');
    return `${parts.join(' ')}. Un solo uso.`;
  }

  protected async copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      this.snack.open('Código copiado.', 'Listo', { duration: 2500 });
    } catch {
      this.snack.open('No se pudo copiar. Mantén pulsado el código para copiarlo.', 'Entendido');
    }
  }

  protected day(iso: string) {
    return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', timeZone: 'America/Bogota' }).format(new Date(iso));
  }
}
