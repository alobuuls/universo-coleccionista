import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatBadgeModule } from '@angular/material/badge';
import { LikesService } from './core/likes';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { ThemeService } from './core/theme';
import { Cart } from './core/cart';
import { Analytics } from './core/analytics';
import { CatalogService } from './core/catalog.service';
import { MatIconModule } from '@angular/material/icon';
import { Chat } from './features/chat/chat';
import { Snow } from './shared/snow';
import { SocialIcon } from './shared/social-icon';
import { FACEBOOK, INSTAGRAM, STORE_NAME, WHATSAPP, whatsappUrl } from './core/contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatProgressBarModule, MatButtonModule, MatIconModule, MatMenuModule, MatBadgeModule, SocialIcon, Snow, Chat],
  template: `
    <a class="skip" href="#contenido" (click)="$event.preventDefault(); main.focus()">Ir al contenido</a>
    @if (busy()) {
      <mat-progress-bar class="progress" mode="indeterminate" aria-label="Cargando" />
    }
    <header class="bar" [class.scrolled]="scrolled()">
      <div class="inner">
      <a class="brand" routerLink="/">
        <img src="logo.png"  alt="Logo Universo Coleccionista" title="Logo Universo Coleccionista" />
        <span>{{ name }}</span>
      </a>
      <span class="tools">
      <a mat-icon-button routerLink="/favoritos" [matBadge]="liked()" [matBadgeHidden]="!liked()" matBadgeSize="medium" aria-hidden="false"
        [attr.aria-label]="'Mis me gusta: ' + liked()">
        <mat-icon>favorite</mat-icon>
      </a>
      <a mat-icon-button routerLink="/carrito" [matBadge]="cart.count()" [matBadgeHidden]="!cart.count()" matBadgeSize="medium" aria-hidden="false"
        [attr.aria-label]="'Mi carrito: ' + cart.count() + ' productos'">
        <mat-icon>shopping_cart</mat-icon>
      </a>
      <a mat-icon-button routerLink="/sellos" aria-label="Mis sellos y premios"><mat-icon>loyalty</mat-icon></a>
      <button mat-icon-button type="button" [matMenuTriggerFor]="themes" aria-label="Cambiar tema">
        <mat-icon>{{ icon() }}</mat-icon>
      </button>
      <mat-menu #themes="matMenu">
        @for (o of options; track o.value) {
          <button mat-menu-item type="button" (click)="theme.set(o.value)" [attr.aria-current]="theme.theme() === o.value">
            <mat-icon>{{ o.icon }}</mat-icon>
            {{ o.label }} @if (theme.theme() === o.value) { ✓ }
          </button>
        }
      </mat-menu>
      </span>
      </div>
    </header>
    <div class="slot" aria-hidden="true"></div>
    <main #main id="contenido" tabindex="-1">
      <router-outlet />
    </main>
    <footer>
      <p>{{ name }}</p>
      <ul>
        <li><a [href]="whatsapp" target="_blank" rel="noopener"><app-social-icon name="whatsapp" /> Pedidos y dudas · {{ phone }}</a></li>
        <li><a [href]="facebook" target="_blank" rel="noopener"><app-social-icon name="facebook" /> Facebook</a></li>
        <li><a [href]="instagram" target="_blank" rel="noopener"><app-social-icon name="instagram" /> Instagram</a></li>
      </ul>
      <small>&#64;universo_coleccionista.shop</small>
    </footer>
    <app-snow />
    <app-chat />
    <button type="button" class="top" [class.show]="showTop()" [attr.tabindex]="showTop() ? 0 : -1" aria-label="Ir arriba" (click)="toTop()">
      <mat-icon>keyboard_arrow_up</mat-icon>
    </button>
  `,
  styles: `
    /* El header queda fijo: arriba es grande y al bajar se encoge y toma fondo con desenfoque. */
    :host {
      --logo-big: clamp(4.5rem, 14vw, 7rem); --logo-small: 3rem; --pad-big: .75rem; --pad-small: .35rem;
      --header-small: calc(var(--logo-small) + 2 * var(--pad-small));
      display: flex; flex-direction: column; min-height: 100vh;
    }
    .slot { height: calc(var(--logo-big) + 2 * var(--pad-big)); flex: none; }
    header.bar {
      position: fixed; inset: 0 0 auto 0; z-index: 8;
      transition: background-color .3s ease, box-shadow .3s ease, backdrop-filter .3s ease;
    }
    header.bar.scrolled {
      background: color-mix(in srgb, var(--bg) 82%, transparent);
      -webkit-backdrop-filter: blur(14px) saturate(1.4); backdrop-filter: blur(14px) saturate(1.4);
      box-shadow: 0 1px 0 var(--line), 0 10px 24px -14px rgb(0 0 0 / .3);
    }
    .inner {
      width: min(1200px, 100% - 32px); margin-inline: auto; padding-block: var(--pad-big);
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
      transition: padding .3s cubic-bezier(.4, 0, .2, 1);
    }
    .scrolled .inner { padding-block: var(--pad-small); }
    .tools { display: flex; align-items: center; gap: 4px; }
    .brand { display: inline-flex; align-items: center; gap: 10px; font: 800 1.5rem var(--font-display); color: var(--brand); transition: font-size .3s cubic-bezier(.4, 0, .2, 1); }
    .brand img { object-fit: contain; height: var(--logo-big); transition: height .3s cubic-bezier(.4, 0, .2, 1); }
    .scrolled .brand { font-size: 1.2rem; }
    .scrolled .brand img { height: var(--logo-small); }
    @media (max-width: 400px) {
    .brand span { display: none; }
    }
    main { flex: 1; outline: none; }
    footer { background: var(--footer); color: #fff; padding: 32px 16px; text-align: center; }
    footer p { margin: 0 0 12px; font: 700 1.2rem var(--font-display); }
    footer ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 24px; list-style: none; margin: 0 0 12px; padding: 0; }
    footer a { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; }
    footer a:hover { color: var(--accent); }
    footer a:focus-visible { outline-color: var(--accent); }
    footer small { opacity: .7; }
    .progress { position: fixed; top: 0; left: 0; z-index: 10; }
    .top {
      position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom)); z-index: 9;
      width: 48px; height: 48px; display: grid; place-items: center; padding: 0; cursor: pointer;
      border: 0; border-radius: 50%; color: var(--on-accent, #1f1b3a); background: var(--accent, #ffb547);
      box-shadow: 0 6px 18px rgb(0 0 0 / .28);
      opacity: 0; visibility: hidden; transform: translateY(14px) scale(.85);
      transition: opacity .25s ease, transform .25s ease, visibility 0s linear .25s, box-shadow .2s ease;
    }
    .top.show { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
    .top:hover { box-shadow: 0 8px 22px rgb(0 0 0 / .36); transform: translateY(-2px); }
    .top:active { transform: scale(.94); }
    @media (prefers-reduced-motion: reduce) { .top, .top.show, header.bar, .inner, .brand, .brand img { transition: none; } }
    .skip { position: absolute; left: -999px; }
    .skip:focus { left: 16px; top: 8px; z-index: 20; background: var(--surface); padding: 8px 12px; border-radius: 8px; }
  `,
})
export class App {
  protected readonly name = STORE_NAME;
  protected readonly theme = inject(ThemeService);
  protected readonly cart = inject(Cart);
  protected readonly options = [
    { value: 'light', label: 'Claro', icon: 'light_mode' },
    { value: 'dark', label: 'Oscuro', icon: 'dark_mode' },
    { value: 'auto', label: 'Como el sistema', icon: 'brightness_auto' },
  ] as const;
  protected readonly icon = computed(() => this.options.find((o) => o.value === this.theme.theme())!.icon);
  protected readonly phone = WHATSAPP.label;
  protected readonly whatsapp = whatsappUrl('Hola, quiero hacer un pedido.');
  protected readonly facebook = FACEBOOK;
  protected readonly instagram = INSTAGRAM;
  private readonly router = inject(Router);
  private readonly catalog = inject(CatalogService);
  constructor() {
    inject(Analytics).start();
    const onScroll = () => {
      this.showTop.set(window.scrollY > 500);
      this.scrolled.set(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    inject(DestroyRef).onDestroy(() => window.removeEventListener('scroll', onScroll));
    onScroll();
    this.reloadIfOutdated();
  }

  /** Si se publicó una versión nueva y el navegador guardó la anterior, se recarga una sola vez. */
  private reloadIfOutdated() {
    const mine = document.querySelector('meta[name="build"]')?.getAttribute('content');
    if (!mine) return;
    fetch('version.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((latest: { v?: string } | null) => {
        if (!latest?.v || latest.v === mine) return;
        try {
          if (sessionStorage.getItem('recarga') === latest.v) return;
          sessionStorage.setItem('recarga', latest.v);
        } catch { /* sin sessionStorage: se recarga igual, una vez por visita de la página */ }
        location.reload();
      })
      .catch(() => {});
  }

  protected readonly showTop = signal(false);
  protected readonly scrolled = signal(false);
  protected toTop() {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  }

  private readonly likes = inject(LikesService);
  protected readonly liked = computed(() => this.likes.pick(this.catalog.products()).filter((p) => !p.sold).length);

  protected readonly busy = computed(
    () => this.catalog.loading() || !!this.router.currentNavigation(),
  );
}
