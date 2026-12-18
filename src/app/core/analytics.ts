import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

interface GoatCounter {
  no_onload?: boolean;
  count?: (options: { path: string; title?: string; event?: boolean }) => void;
}
declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

const FLAG = 'no-contar';
const read = () => { try { return localStorage.getItem(FLAG) === '1'; } catch { return false; } };

/** Visitas con GoatCounter. Se activa al escribir el código en public/data/estadisticas.json. */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  /** Código del sitio ('' = sin configurar). */
  readonly code = signal('');
  /** Este navegador no cuenta visitas (el tuyo, el de tu pareja…). Se guarda en el propio navegador. */
  readonly ignored = signal(read());
  private queue: Parameters<NonNullable<GoatCounter['count']>>[0][] = [];

  /** Marca o desmarca este navegador para que sus visitas no se cuenten. */
  setIgnored(value: boolean) {
    try {
      if (value) localStorage.setItem(FLAG, '1');
      else localStorage.removeItem(FLAG);
    } catch { /* sin almacenamiento: no se puede recordar */ }
    this.ignored.set(read());
  }

  start() {
    // Enlace para excluir un celular: abrir la tienda con ?contar=no (y ?contar=si para volver a contar).
    const choice = new URLSearchParams(location.search).get('contar');
    if (choice === 'no' || choice === 'si') {
      this.setIgnored(choice === 'no');
      const url = new URL(location.href);
      url.searchParams.delete('contar');
      history.replaceState(history.state, '', url);
    }

    this.router.events.subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      const path = event.urlAfterRedirects.split('?')[0];
      if (!path.startsWith('/admin')) this.count({ path });
    });

    this.http.get<{ goatcounter?: string }>('data/estadisticas.json').subscribe({
      next: ({ goatcounter }) => {
        if (!goatcounter || !/^[a-z0-9-]+$/i.test(goatcounter)) return;
        this.code.set(goatcounter);
        if (this.ignored()) return; // ni siquiera se carga el contador
        window.goatcounter = { no_onload: true };
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://gc.zgo.at/count.js';
        script.dataset['goatcounter'] = `https://${goatcounter}.goatcounter.com/count`;
        script.onload = () => {
          this.queue.splice(0).forEach((visit) => window.goatcounter?.count?.(visit));
        };
        document.head.append(script);
      },
      error: () => {},
    });
  }

  count(visit: { path: string; title?: string; event?: boolean }) {
    if (this.ignored()) return;
    if (window.goatcounter?.count) window.goatcounter.count(visit);
    else if (this.queue.length < 20) this.queue.push(visit);
  }
}
