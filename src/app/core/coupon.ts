import { Injectable, computed, signal } from '@angular/core';
import { AppliedCode, CODES_API } from './contact';

const KEY = 'uc-codigo';

const MESSAGES: Record<string, string> = {
  'no-existe': 'Ese código no es válido. Revisa que lo hayas escrito bien.',
  usado: 'Ese código ya fue canjeado.',
  'demasiados-intentos': 'Demasiados intentos. Prueba de nuevo en una hora.',
  'otro-producto': 'Ese código no sirve para este producto.',
  'precio-alto': 'Ese código solo sirve para productos de menor precio.',
};
const NETWORK = 'No pudimos verificar el código. Revisa tu conexión e intenta de nuevo.';

const load = (): AppliedCode | null => {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    return v?.code && v?.percent > 0 ? v : null;
  } catch { return null; }
};
const save = (v: AppliedCode | null) => {
  try { v ? sessionStorage.setItem(KEY, JSON.stringify(v)) : sessionStorage.removeItem(KEY); } catch { /* sin almacenamiento */ }
};

/**
 * Código de descuento de un solo uso. Se valida sin gastarlo al "Aplicar" y se gasta
 * (en el servidor, una sola vez en el mundo) cuando la persona toca "Comprar por WhatsApp".
 */
@Injectable({ providedIn: 'root' })
export class Coupon {
  /** Código aplicado en esta sesión (o null). */
  readonly applied = signal<AppliedCode | null>(load());
  readonly busy = signal(false);
  readonly message = signal('');
  readonly active = computed(() => !!this.applied());

  private async post(path: string, body: object): Promise<{ ok: boolean; percent?: number; ids?: string[]; maxPrice?: number; reason?: string }> {
    const res = await fetch(`${CODES_API}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  }

  /** Comprueba el código (sin gastarlo). */
  async apply(raw: string): Promise<boolean> {
    const code = raw.trim().toUpperCase();
    if (!code) { this.message.set('Escribe tu código.'); return false; }
    this.busy.set(true);
    this.message.set('');
    try {
      const r = await this.post('/codigo/validar', { code });
      if (r.ok && r.percent) {
        this.applied.set({ code, percent: r.percent, ...(r.ids ? { ids: r.ids } : {}), ...(r.maxPrice ? { maxPrice: r.maxPrice } : {}) });
        save(this.applied());
        return true;
      }
      this.message.set(MESSAGES[r.reason ?? ''] ?? MESSAGES['no-existe']);
      return false;
    } catch {
      this.message.set(NETWORK);
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  /** Gasta el código. Si alguien más lo gastó antes, devuelve false y el descuento se quita. */
  async redeem(productId: string, productName: string, productIds: string[] = [productId]): Promise<boolean> {
    const current = this.applied();
    if (!current) return true;
    this.busy.set(true);
    try {
      const r = await this.post('/codigo/canjear', { code: current.code, productId, productIds, detail: productName });
      if (r.ok) { this.clear(); return true; }
      this.message.set(MESSAGES[r.reason ?? ''] ?? MESSAGES['no-existe']);
      if (r.reason !== 'otro-producto' && r.reason !== 'precio-alto') this.clear(false);
      return false;
    } catch {
      this.message.set(NETWORK);
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  clear(resetMessage = true) {
    this.applied.set(null);
    save(null);
    if (resetMessage) this.message.set('');
  }
}
