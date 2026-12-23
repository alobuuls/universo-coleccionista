import { httpResource } from '@angular/common/http';
import { computed, effect, Injectable, signal } from '@angular/core';

/** Contenido de public/data/ofertas.json. `hasta` va en hora de Colombia: "2026-12-25T12:01". Vacío = sin fecha límite. */
export interface OffersConfig {
  hasta?: string;
  /** Promo "lleva 3 y el 4.º al 50 %" (se aplica al de menor precio). */
  cuarto?: boolean;
}

const OFFSET = '-05:00'; // Colombia no tiene horario de verano

/** "2026-12-25T12:01" (hora de Colombia) → Date. Devuelve null si está vacío o mal escrito. */
export function parseDeadline(hasta?: string | null): Date | null {
  const text = (hasta ?? '').trim().replace(' ', 'T');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(text)) return null;
  const date = new Date(`${text}${text.length === 16 ? ':00' : ''}${OFFSET}`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export interface TimeLeft {
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function timeLeft(deadline: Date, now: number): TimeLeft {
  const total = Math.max(0, deadline.getTime() - now);
  const s = Math.floor(total / 1000);
  return { total, days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

/** "jueves, 25 de diciembre, 12:01 p. m." en hora de Colombia. */
export const formatDeadline = (date: Date) =>
  new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: 'America/Bogota' }).format(date);

/** Para el campo de fecha y hora del admin ("2026-12-25T12:01", hora de Colombia). */
export function toInputValue(date: Date | null): string {
  if (!date) return '';
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date).map((x) => [x.type, x.value]),
  );
  return `${p['year']}-${p['month']}-${p['day']}T${p['hour']}:${p['minute']}`;
}

/** Fecha límite de las ofertas y cuenta regresiva. Sin fecha en ofertas.json, las ofertas no vencen. */
@Injectable({ providedIn: 'root' })
export class Offers {
  private readonly resource = httpResource<OffersConfig>(() => ({ url: 'data/ofertas.json', headers: { 'Cache-Control': 'no-cache' } }));
  /** Cambio recién publicado desde el admin (GitHub Pages tarda 1-2 min en reflejarlo). */
  private readonly override = signal<string | null>(null);
  private readonly overrideCuarto = signal<boolean | null>(null);

  /** Mientras se lee ofertas.json no se sabe si hay ofertas vigentes. */
  readonly loading = this.resource.isLoading;
  readonly hasta = computed(() => this.override() ?? (this.resource.hasValue() ? (this.resource.value().hasta ?? '') : ''));
  /** Promo del 4.º producto al 50 %: se enciende desde el admin y vence junto con las ofertas. */
  readonly cuartoConfig = computed(() => this.overrideCuarto() ?? (this.resource.hasValue() ? !!this.resource.value().cuarto : false));
  readonly cuarto = computed(() => this.active() && this.cuartoConfig());
  readonly deadline = computed(() => parseDeadline(this.hasta()));
  /** Reloj: se actualiza cada segundo solo mientras falta tiempo. */
  readonly now = signal(Date.now());
  /** Sin fecha límite, o la fecha todavía no llega. */
  readonly active = computed(() => {
    const d = this.deadline();
    return !d || this.now() < d.getTime();
  });
  readonly left = computed(() => {
    const d = this.deadline();
    return d ? timeLeft(d, this.now()) : null;
  });

  constructor() {
    effect((onCleanup) => {
      const d = this.deadline();
      this.now.set(Date.now());
      if (!d || Date.now() >= d.getTime()) return;
      const id = setInterval(() => {
        this.now.set(Date.now());
        if (Date.now() >= d.getTime()) clearInterval(id);
      }, 1000);
      onCleanup(() => clearInterval(id));
    });
  }

  /** Muestra de inmediato lo que se acaba de publicar. */
  setLocal(hasta: string, cuarto?: boolean) {
    this.override.set(hasta);
    if (cuarto !== undefined) this.overrideCuarto.set(cuarto);
  }
}
