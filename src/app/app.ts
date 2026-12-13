import { Component, computed, inject } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Analytics } from './core/analytics';
import { CatalogService } from './core/catalog.service';
import { FACEBOOK, INSTAGRAM, STORE_NAME, WHATSAPP, whatsappUrl } from './core/contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatProgressBarModule, MatIconModule],
  template: `
    <a class="skip" href="#contenido" (click)="$event.preventDefault(); main.focus()">Ir al contenido</a>
    @if (busy()) {
      <mat-progress-bar class="progress" mode="indeterminate" aria-label="Cargando" />
    }
    <header>
      <a class="brand" routerLink="/">
        <img src="logo.svg" alt="" width="32" height="32" />
        {{ name }}
      </a>
    </header>
    <main #main id="contenido" tabindex="-1">
      <router-outlet />
    </main>
    <footer>
      <p>{{ name }}</p>
      <ul>
        <li><a [href]="whatsapp" target="_blank" rel="noopener"><mat-icon aria-hidden="true">chat</mat-icon> WhatsApp {{ phone }}</a></li>
        <li><a [href]="facebook" target="_blank" rel="noopener"><mat-icon aria-hidden="true">thumb_up</mat-icon> Facebook</a></li>
        <li><a [href]="instagram" target="_blank" rel="noopener"><mat-icon aria-hidden="true">photo_camera</mat-icon> Instagram</a></li>
      </ul>
      <small>&#64;universo_coleccionista.shop</small>
    </footer>
  `,
  styles: `
    header { width: min(1200px, 100% - 32px); margin-inline: auto; padding-top: 20px; }
    .brand { display: inline-flex; align-items: center; gap: 10px; font: 800 1.35rem var(--font-display); }
    :host { display: flex; flex-direction: column; min-height: 100vh; }
    main { flex: 1; outline: none; }
    footer { background: var(--ink); color: #fff; padding: 32px 16px; text-align: center; }
    footer p { margin: 0 0 12px; font: 700 1.2rem var(--font-display); }
    footer ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 24px; list-style: none; margin: 0 0 12px; padding: 0; }
    footer a { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; }
    footer a:hover { color: var(--accent); }
    footer a:focus-visible { outline-color: var(--accent); }
    footer small { opacity: .7; }
    .progress { position: fixed; top: 0; left: 0; z-index: 10; }
    .skip { position: absolute; left: -999px; }
    .skip:focus { left: 16px; top: 8px; z-index: 20; background: var(--surface); padding: 8px 12px; border-radius: 8px; }
  `,
})
export class App {
  protected readonly name = STORE_NAME;
  protected readonly phone = WHATSAPP.label;
  protected readonly whatsapp = whatsappUrl('Hola, quiero más información.');
  protected readonly facebook = FACEBOOK;
  protected readonly instagram = INSTAGRAM;
  private readonly router = inject(Router);
  private readonly catalog = inject(CatalogService);
  constructor() {
    inject(Analytics).start();
  }

  protected readonly busy = computed(
    () => this.catalog.loading() || !!this.router.currentNavigation(),
  );
}
