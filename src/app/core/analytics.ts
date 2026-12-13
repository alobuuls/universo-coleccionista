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

/** Visitas con GoatCounter. Se activa al escribir el código en public/data/estadisticas.json. */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  /** Código del sitio ('' = sin configurar). */
  readonly code = signal('');
  private queue: Parameters<NonNullable<GoatCounter['count']>>[0][] = [];

  start() {
    this.router.events.subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      const path = event.urlAfterRedirects.split('?')[0];
      if (!path.startsWith('/admin')) this.count({ path });
    });

    this.http.get<{ goatcounter?: string }>('data/estadisticas.json').subscribe({
      next: ({ goatcounter }) => {
        if (!goatcounter || !/^[a-z0-9-]+$/i.test(goatcounter)) return;
        this.code.set(goatcounter);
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
    if (window.goatcounter?.count) window.goatcounter.count(visit);
    else if (this.queue.length < 20) this.queue.push(visit);
  }
}
