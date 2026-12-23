import { ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CatalogService } from '../../core/catalog.service';
import { publicName } from '../../core/catalog.utils';
import { Offers } from '../../core/offers';
import { botUrl, STORE_NAME, WHATSAPP, WHATSAPP_BOT, whatsappUrl } from '../../core/contact';
import { CatalogItem } from '../../core/product';
import { SocialIcon } from '../../shared/social-icon';
import { answer, askAbout, ChatConfig, money, Reply, START_CHIPS, stockText } from './chat-bot';

interface Message extends Reply {
  from: 'bot' | 'me';
}

/** Asistente flotante: responde con el catálogo y pasa a WhatsApp cuando hace falta. */
@Component({
  selector: 'app-chat',
  imports: [FormsModule, MatIconModule, RouterLink, SocialIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      @if (open()) {
        <section class="panel" role="dialog" aria-label="Asistente de la tienda" (keydown.escape)="close()">
          <header>
            <div>
              <strong>Asistente de {{ store }}</strong>
              <small>Respuestas automáticas · también por WhatsApp</small>
            </div>
            <button type="button" class="x" aria-label="Cerrar el asistente" (click)="close()"><mat-icon>close</mat-icon></button>
          </header>

          <nav class="contacts" aria-label="WhatsApp de la tienda">
            <a [href]="botHref" target="_blank" rel="noopener">
              <app-social-icon name="whatsapp" />
              <span><b>Dudas</b> · pregunta por WhatsApp<small>{{ botLabel }}</small></span>
            </a>
            <a [href]="ordersHref" target="_blank" rel="noopener">
              <app-social-icon name="whatsapp" />
              <span><b>Pedidos y compras</b><small>{{ ordersLabel }}</small></span>
            </a>
          </nav>

          <div class="log" #log role="log" aria-live="polite">
            @for (m of messages(); track $index) {
              <div class="row" [class.me]="m.from === 'me'">
                <div class="bubble">{{ m.text }}</div>
                @if (m.products?.length) {
                  <ul class="cards">
                    @for (p of m.products; track p.id) {
                      <li>
                        <a [routerLink]="['/producto', p.id]" (click)="onNavigate()">
                          <img [src]="p.images[0]" alt="" loading="lazy" referrerpolicy="no-referrer" />
                          <span class="info">
                            <b>{{ name(p) }}</b>
                            <span class="price">
                              {{ money(p.finalPrice) }}
                              @if (p.discount > 0) { <s>{{ money(p.price) }}</s> <em>-{{ p.discount }}%</em> }
                            </span>
                            <small [class.out]="p.stock <= 0">{{ stock(p) }}</small>
                          </span>
                        </a>
                        <a class="ask" [href]="ask(p)" target="_blank" rel="noopener">Preguntar por WhatsApp</a>
                      </li>
                    }
                  </ul>
                }
                @if (m.links?.length) {
                  <div class="links">
                    @for (l of m.links; track l.label) {
                      @if (l.url) {
                        <a [href]="l.url" target="_blank" rel="noopener">@if (l.icon) { <app-social-icon [name]="l.icon" /> } {{ l.label }}</a>
                      } @else {
                        <a [routerLink]="l.route" [queryParams]="l.query" (click)="onNavigate()">{{ l.label }}</a>
                      }
                    }
                  </div>
                }
                @if (m.whatsapp) {
                  <a class="wa" [href]="wa(m.whatsapp)" target="_blank" rel="noopener"><app-social-icon name="whatsapp" /> Continuar por WhatsApp</a>
                }
                @if (m.chips?.length && $last) {
                  <div class="chips">
                    @for (c of m.chips; track c) { <button type="button" (click)="send(c)">{{ c }}</button> }
                  </div>
                }
              </div>
            }
            @if (typing()) { <div class="row"><div class="bubble dots" aria-label="Escribiendo"><i></i><i></i><i></i></div></div> }
          </div>

          <form (submit)="submit($event)">
            <input name="q" [(ngModel)]="text" autocomplete="off" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" maxlength="200" #field />
            <button type="submit" aria-label="Enviar" [disabled]="!text.trim()"><mat-icon>send</mat-icon></button>
          </form>
        </section>
      }
      <button type="button" class="fab" [class.on]="open()" [attr.aria-expanded]="open()" (click)="toggle()">
        <mat-icon>{{ open() ? 'close' : 'forum' }}</mat-icon>
        <span>{{ open() ? 'Cerrar' : '¿Dudas?' }}</span>
      </button>
    }
  `,
  styles: `
    :host { --g: #128c4a; }
    .fab {
      position: fixed; left: max(16px, env(safe-area-inset-left)); bottom: max(16px, env(safe-area-inset-bottom)); z-index: 9;
      display: inline-flex; align-items: center; gap: 8px; height: 52px; padding: 0 18px 0 14px; border: 0; border-radius: 999px; cursor: pointer;
      background: var(--brand); color: var(--on-brand); font: 700 .95rem var(--font-body);
      box-shadow: 0 6px 18px rgb(0 0 0 / .28); transition: transform .2s ease, box-shadow .2s ease;
    }
    .fab:hover { transform: translateY(-2px); box-shadow: 0 8px 22px rgb(0 0 0 / .36); }
    .fab:focus-visible, button:focus-visible, a:focus-visible, input:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    @media (max-width: 480px) { .fab.on { display: none; } }
    .panel {
      position: fixed; left: max(16px, env(safe-area-inset-left)); bottom: 84px; z-index: 11;
      width: min(380px, calc(100vw - 32px)); height: min(560px, calc(100dvh - 110px));
      display: flex; flex-direction: column; overflow: hidden; border-radius: 20px;
      background: var(--surface); color: var(--ink); border: 1px solid var(--line); box-shadow: 0 18px 50px rgb(0 0 0 / .3);
      animation: pop .22s ease;
    }
    @keyframes pop { from { opacity: 0; transform: translateY(12px) scale(.97); } }
    @media (max-width: 480px) { .panel { inset: 8px; bottom: max(8px, env(safe-area-inset-bottom)); width: auto; height: auto; } }
    header { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding: 14px 14px 12px 16px; background: var(--brand); color: var(--on-brand); }
    header strong { display: block; font: 700 1rem var(--font-display); }
    header small { display: block; margin-top: 2px; opacity: .85; font-size: .75rem; line-height: 1.3; }
    .x { flex: none; width: 36px; height: 36px; display: grid; place-items: center; padding: 0; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; }
    .log { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 12px; overscroll-behavior: contain; }
    .row { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
    .row.me { align-items: flex-end; }
    .contacts { display: grid; gap: 6px; padding: 8px 12px; border-bottom: 1px solid var(--line); background: var(--surface); }
    .contacts a { display: flex; align-items: center; gap: 10px; padding: 7px 10px; border: 1px solid var(--line); border-radius: 12px; color: var(--ink); text-decoration: none; font-size: .85rem; line-height: 1.25; }
    .contacts a:hover { border-color: var(--brand); }
    .contacts small { display: block; color: var(--muted); font-size: .76rem; }
    .bubble { max-width: 88%; padding: 10px 14px; border-radius: 16px 16px 16px 4px; background: var(--brand-soft); white-space: pre-line; line-height: 1.45; font-size: .93rem; }
    .me .bubble { border-radius: 16px 16px 4px 16px; background: var(--brand); color: var(--on-brand); }
    .dots { display: inline-flex; gap: 4px; padding: 14px; }
    .dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); animation: blink 1s infinite ease-in-out; }
    .dots i:nth-child(2) { animation-delay: .15s; } .dots i:nth-child(3) { animation-delay: .3s; }
    @keyframes blink { 50% { opacity: .25; } }
    .cards { list-style: none; margin: 0; padding: 0; width: 100%; display: grid; gap: 8px; }
    .cards li { border: 1px solid var(--line); border-radius: 14px; overflow: hidden; background: var(--bg); }
    .cards li > a:first-child { display: flex; gap: 10px; padding: 8px; color: inherit; text-decoration: none; }
    .cards img { width: 64px; height: 64px; flex: none; object-fit: contain; border-radius: 10px; background: #fff; }
    .info { display: flex; flex-direction: column; gap: 2px; min-width: 0; font-size: .85rem; }
    .info b { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.25; }
    .price { font-weight: 700; } .price s { color: var(--muted); font-weight: 400; margin-left: 4px; } .price em { color: var(--danger); font-style: normal; margin-left: 4px; }
    .info small { color: var(--muted); } .info small.out { color: var(--danger); }
    .ask { display: block; padding: 8px; text-align: center; border-top: 1px solid var(--line); font-size: .82rem; color: var(--brand); text-decoration: none; font-weight: 600; }
    .wa { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 16px; border-radius: 999px; background: var(--g); color: #fff; text-decoration: none; font-weight: 700; font-size: .9rem; }
    .wa app-social-icon { width: 20px; height: 20px; } .wa app-social-icon ::ng-deep path { fill: #fff; }
    .links { display: flex; flex-direction: column; gap: 6px; width: 100%; }
    .links a { display: inline-flex; align-items: center; gap: 10px; min-height: 42px; padding: 0 16px; border: 1px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); text-decoration: none; font-weight: 600; font-size: .9rem; }
    .links a:hover { border-color: var(--brand); }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chips button { min-height: 36px; padding: 0 14px; border: 1px solid var(--brand); border-radius: 999px; background: transparent; color: var(--brand); font: 600 .85rem var(--font-body); cursor: pointer; }
    .chips button:hover { background: var(--brand-soft); }
    form { display: flex; gap: 8px; padding: 10px; border-top: 1px solid var(--line); }
    form input { flex: 1; min-width: 0; height: 44px; padding: 0 14px; border: 1px solid var(--line); border-radius: 999px; background: var(--bg); color: var(--ink); font: inherit; font-size: 16px; }
    form button { width: 44px; height: 44px; flex: none; display: grid; place-items: center; padding: 0; border: 0; border-radius: 50%; background: var(--brand); color: var(--on-brand); cursor: pointer; }
    form button:disabled { opacity: .4; cursor: default; }
    @media (prefers-reduced-motion: reduce) { .panel { animation: none; } .fab { transition: none; } .dots i { animation: none; } }
  `,
})
export class Chat {
  private readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly offers = inject(Offers);
  private readonly log = viewChild<ElementRef<HTMLElement>>('log');
  private readonly field = viewChild<ElementRef<HTMLInputElement>>('field');

  protected readonly store = STORE_NAME;
  protected readonly money = money;
  protected text = '';
  protected readonly open = signal(false);
  protected readonly typing = signal(false);
  protected readonly messages = signal<Message[]>([]);
  private readonly url = signal(this.router.url);
  /** No aparece en el panel de administración. */
  protected readonly visible = computed(() => !this.url().startsWith('/admin'));
  private config: ChatConfig = {};
  private loaded = false;

  constructor() {
    const sub = this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => this.url.set(e.urlAfterRedirects));
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }

  protected name = (p: CatalogItem) => publicName(p.name);
  protected stock = stockText;
  protected readonly botHref = botUrl('Hola, tengo una duda.');
  protected readonly botLabel = WHATSAPP_BOT.label;
  protected readonly ordersHref = whatsappUrl('Hola, quiero hacer un pedido.');
  protected readonly ordersLabel = WHATSAPP.label;
  protected ask = (p: CatalogItem) => botUrl(askAbout(p, new URL(`producto/${encodeURIComponent(p.id)}`, document.baseURI).href));
  protected wa = (text: string) => whatsappUrl(text);

  protected toggle() {
    this.open() ? this.close() : this.openPanel();
  }

  private openPanel() {
    this.open.set(true);
    if (!this.messages().length) {
      this.messages.set([{ from: 'bot', text: `¡Hola! 👋 Soy el asistente automático de ${STORE_NAME}. Te ayudo a encontrar productos, ver precios y ofertas, y a saber cómo comprar. ¿Qué buscas?`, chips: START_CHIPS }]);
    }
    if (!this.loaded) {
      this.loaded = true;
      fetch('data/chatbot.json', { cache: 'no-cache' })
        .then((r) => (r.ok ? r.json() : {}))
        .then((c: ChatConfig) => (this.config = c ?? {}))
        .catch(() => {});
    }
    setTimeout(() => this.field()?.nativeElement.focus(), 50);
  }

  protected close() {
    this.open.set(false);
  }

  /** En celulares el panel ocupa casi toda la pantalla: se cierra al abrir un producto. */
  protected onNavigate() {
    if (window.matchMedia('(max-width: 480px)').matches) this.close();
  }

  protected submit(event: Event) {
    event.preventDefault();
    this.send(this.text);
  }

  protected send(raw: string) {
    const text = raw.trim();
    if (!text || this.typing()) return;
    this.text = '';
    // Los botones de respuesta rápida ya no se ofrecen en mensajes anteriores.
    this.messages.update((list) => [...list.map((m) => ({ ...m, chips: undefined })), { from: 'me', text }]);
    this.scroll();
    this.typing.set(true);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      this.typing.set(false);
      this.messages.update((list) => [...list, { from: 'bot', ...answer(text, this.catalog.products(), { ...this.config, combo: this.offers.cuarto() }) }]);
      this.scroll();
    }, calm ? 0 : 450);
  }

  private scroll() {
    setTimeout(() => {
      const el = this.log()?.nativeElement;
      el?.scrollTo({ top: el.scrollHeight });
    }, 0);
  }
}
