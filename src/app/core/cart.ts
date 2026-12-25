import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Analytics } from './analytics';
import { CatalogService } from './catalog.service';
import { whatsappUrl } from './contact';
import { Loyalty } from './loyalty';
import { Offers } from './offers';
import { CatalogItem } from './product';

const KEY = 'uc-carrito';
export const COMBO_SIZE = 4;

/**
 * Promo "lleva 3 y el 4.º al 50 %": los productos se ordenan del más caro al más barato y se agrupan de a 4;
 * en cada grupo completo se rebaja a la mitad el más barato. Devuelve el descuento de cada precio recibido.
 */
export function comboDiscounts(prices: number[]): number[] {
  const order = prices.map((price, index) => ({ price, index })).sort((a, b) => b.price - a.price || a.index - b.index);
  const out = prices.map(() => 0);
  for (let g = COMBO_SIZE - 1; g < order.length; g += COMBO_SIZE) out[order[g].index] = Math.round(order[g].price / 2);
  return out;
}

export interface CartLine {
  item: CatalogItem;
  qty: number;
  /** Unidades que el cliente quería pero ya no hay (para avisarle). */
  wanted: number;
  /** Descuento de la promo repartido en esta línea. */
  combo: number;
  total: number;
}

const money = (n: number) => `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(n)}`;

/** Carrito: se guarda en este navegador y se valida contra las unidades que quedan. */
@Injectable({ providedIn: 'root' })
export class Cart {
  private readonly catalog = inject(CatalogService);
  private readonly offers = inject(Offers);
  private readonly loyalty = inject(Loyalty);
  private readonly analytics = inject(Analytics);
  private readonly document = inject(DOCUMENT);

  private readonly saved = signal<{ id: string; qty: number }[]>(this.read());

  readonly lines = computed<CartLine[]>(() => {
    const products = this.catalog.products();
    const base = this.saved()
      .map((s) => ({ item: products.find((p) => p.ids.includes(s.id)), wanted: s.qty }))
      .filter((x): x is { item: CatalogItem; wanted: number } => !!x.item)
      .map((x) => ({ item: x.item, wanted: x.wanted, qty: Math.min(x.wanted, x.item.stock) }));
    const units = base.flatMap((l, i) => Array.from({ length: l.qty }, () => ({ i, price: l.item.finalPrice })));
    const halves = this.offers.cuarto() ? comboDiscounts(units.map((u) => u.price)) : units.map(() => 0);
    const combo = base.map(() => 0);
    units.forEach((u, k) => (combo[u.i] += halves[k]));
    return base.map((l, i) => ({ ...l, combo: combo[i], total: l.item.finalPrice * l.qty - combo[i] }));
  });

  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly subtotal = computed(() => this.lines().reduce((n, l) => n + l.item.finalPrice * l.qty, 0));
  readonly discount = computed(() => this.lines().reduce((n, l) => n + l.combo, 0));
  readonly total = computed(() => this.subtotal() - this.discount());
  /** Cuántos productos más hacen falta para el siguiente 50 %, si la promo está activa. */
  readonly missing = computed(() => (this.offers.cuarto() && this.count() > 0 ? COMBO_SIZE - 1 - ((this.count() - 1) % COMBO_SIZE) : 0));

  constructor() {
    effect(() => this.write(this.saved()));
    window.addEventListener('storage', (e) => {
      if (e.key === KEY) this.saved.set(this.read());
    });
  }

  qtyOf(item: CatalogItem) {
    return this.lines().find((l) => l.item.ids.some((id) => item.ids.includes(id)))?.qty ?? 0;
  }

  /** Suma una unidad sin pasar de las que quedan. Devuelve false si ya no hay más. */
  add(item: CatalogItem, n = 1): boolean {
    const current = this.qtyOf(item);
    const next = Math.min(current + n, item.stock);
    if (next <= current) return false;
    this.set(item, next);
    return true;
  }

  set(item: CatalogItem, qty: number) {
    const q = Math.max(0, Math.min(Math.trunc(qty), item.stock));
    const others = this.saved().filter((s) => !item.ids.includes(s.id));
    this.saved.set(q ? [...others, { id: item.id, qty: q }] : others);
  }

  remove(item: CatalogItem) {
    this.set(item, 0);
  }

  clear() {
    this.saved.set([]);
  }

  /** Mensaje del pedido para WhatsApp: productos, cantidades, promo y total. */
  message(): string {
    const lines = this.lines().filter((l) => l.qty > 0);
    const out = ['Hola Uc Shop, quiero hacer este pedido:', ''];
    lines.forEach((l, i) => {
      out.push(`${i + 1}. ${l.item.name} x${l.qty} · ${money(l.item.finalPrice)} c/u = ${money(l.item.finalPrice * l.qty)}`);
      if (l.combo) out.push(`   Promo 4.º al 50 %: −${money(l.combo)}`);
      out.push(`   ${new URL(`producto/${l.item.id}`, this.document.baseURI).href}`);
    });
    out.push('');
    out.push(`Productos: ${this.count()}`);
    if (this.discount()) {
      out.push(`Subtotal: ${money(this.subtotal())}`);
      out.push(`Descuento promo 4.º al 50 %: −${money(this.discount())}`);
    }
    out.push(`TOTAL: ${money(this.total())}`);
    const user = this.loyalty.client()?.usuario;
    if (user) out.push(`Mi usuario de sellos: ${user}`);
    return out.join('\n');
  }

  checkoutUrl() {
    return whatsappUrl(this.message());
  }

  countCheckout() {
    this.analytics.count({ path: 'carrito/pedido', title: 'Pedido desde el carrito', event: true });
  }

  private read(): { id: string; qty: number }[] {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
      return Array.isArray(v) ? v.filter((x) => x && typeof x.id === 'string' && x.qty > 0).map((x) => ({ id: x.id, qty: Math.trunc(x.qty) })) : [];
    } catch {
      return [];
    }
  }

  private write(value: { id: string; qty: number }[]) {
    try {
      localStorage.setItem(KEY, JSON.stringify(value));
    } catch { /* sin almacenamiento: dura la visita */ }
  }
}
