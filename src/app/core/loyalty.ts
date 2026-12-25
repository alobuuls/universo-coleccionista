import { Injectable, signal } from '@angular/core';
import { CODES_API } from './contact';

/** Un regalo ya abierto: un código de descuento de un solo uso. */
export interface Prize {
  id: string;
  code: string;
  at: string;
  percent: number | null;
  /** El código solo vale en productos de menos de este precio (ya con descuento). */
  maxPrice: number | null;
  /** Solo vale en algunos productos elegidos por el admin. */
  soloAlgunos: boolean;
  usado: boolean;
}
export interface StampEntry {
  at: string;
  n: number;
  motivo: string;
}
/** Lo que ve el cliente de su propia cuenta. */
export interface LoyaltyClient {
  usuario: string;
  nombre: string;
  sellos: number;
  meta: number;
  premios: Prize[];
  historial: StampEntry[];
}

const STORE = 'uc-sellos';
const MESSAGES: Record<string, string> = {
  datos: 'Usuario o clave incorrectos.',
  bloqueado: 'Demasiados intentos. Prueba de nuevo en una hora.',
  existe: 'Ese usuario ya existe. Elige otro o entra con tu clave.',
  'usuario-corto': 'El usuario necesita al menos 3 letras o números.',
  'clave-corta': 'La clave necesita al menos 6 caracteres.',
};

/** Sesión del programa de sellos: usuario + token de sesión (nunca la clave), guardados solo en este navegador. */
@Injectable({ providedIn: 'root' })
export class Loyalty {
  readonly client = signal<LoyaltyClient | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');

  constructor() {
    const saved = this.read();
    if (saved) void this.enter('entrar', { usuario: saved.usuario, token: saved.token }, true);
  }

  login(usuario: string, clave: string) {
    return this.enter('entrar', { usuario, clave });
  }

  register(d: { usuario: string; nombre: string; telefono: string; clave: string }) {
    return this.enter('registrar', d);
  }

  private async enter(path: 'entrar' | 'registrar', body: object, silent = false): Promise<boolean> {
    this.busy.set(true);
    this.error.set('');
    try {
      const res = await fetch(`${CODES_API}/fidelidad/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { ok: boolean; reason?: string; cliente?: LoyaltyClient; token?: string };
      if (data.ok && data.cliente) {
        this.client.set(data.cliente);
        const token = data.token ?? this.read()?.token;
        if (token) this.write({ usuario: data.cliente.usuario, token });
        return true;
      }
      if (!silent) this.error.set(MESSAGES[data.reason ?? ''] ?? 'No se pudo completar. Inténtalo de nuevo.');
      if (data.reason === 'datos') this.write(null);
      return false;
    } catch {
      if (!silent) this.error.set('No pudimos conectarnos. Revisa tu internet e inténtalo de nuevo.');
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  private async call<T>(path: string, extra: object = {}): Promise<T | null> {
    const saved = this.read();
    if (!saved) return null;
    try {
      const res = await fetch(`${CODES_API}/fidelidad/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...saved, ...extra }),
      });
      return (await res.json()) as T;
    } catch {
      return null;
    }
  }

  /** Cambia los sellos completos por un regalo. Devuelve el código nuevo o null si falló. */
  async openPrize(): Promise<string | null> {
    this.busy.set(true);
    const r = await this.call<{ ok: boolean; cliente?: LoyaltyClient; nuevo?: string }>('abrir');
    this.busy.set(false);
    if (!r?.ok || !r.cliente) return null;
    this.client.set(r.cliente);
    return r.nuevo ?? null;
  }

  logout() {
    this.client.set(null);
    this.write(null);
  }

  private read(): { usuario: string; token: string } | null {
    try {
      return JSON.parse(localStorage.getItem(STORE) ?? 'null');
    } catch {
      return null;
    }
  }
  private write(value: { usuario: string; token: string } | null) {
    try {
      if (value) localStorage.setItem(STORE, JSON.stringify(value));
      else localStorage.removeItem(STORE);
    } catch { /* sin almacenamiento */ }
  }
}
