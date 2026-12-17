import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

export interface Bar {
  /** Texto corto bajo la barra. */
  label: string;
  /** Nombre completo para el globo y la tabla. */
  long: string;
  value: number;
  /** Valor ya escrito para leer ("3 vendidos"). */
  text: string;
}

const W = 640, H = 240, PAD = { l: 48, r: 8, t: 26, b: 28 };

/** Barras 1 serie: marcas finas con punta redonda, rejilla tenue, globo al pasar y tabla de respaldo. */
@Component({
  selector: 'app-bars',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure (mouseleave)="hover.set(-1)">
      <svg [attr.viewBox]="'0 0 ' + W + ' ' + H" role="img" [attr.aria-label]="alt()">
        @for (t of geo().ticks; track t.y) {
          <line class="grid" [attr.x1]="PAD.l" [attr.x2]="W - PAD.r" [attr.y1]="t.y" [attr.y2]="t.y" />
          <text class="axis" [attr.x]="PAD.l - 6" [attr.y]="t.y + 4" text-anchor="end">{{ t.label }}</text>
        }
        @for (b of geo().bars; track $index) {
          @if (b.path) {
            <path class="bar" [class.on]="hover() === $index" [attr.d]="b.path" />
          }
          @if (b.tick) {
            <text class="axis" [attr.x]="b.cx" [attr.y]="H - 8" text-anchor="middle">{{ b.label }}</text>
          }
          <rect class="hit" [attr.x]="b.slotX" [attr.y]="0" [attr.width]="b.slot" [attr.height]="H - PAD.b" (pointerenter)="hover.set($index)" (click)="hover.set($index)" />
        }
        @if (geo().best; as best) {
          <text class="best" [attr.x]="best.x" [attr.y]="best.y" text-anchor="middle">{{ best.text }}</text>
        }
      </svg>
      @if (tip(); as t) {
        <div class="tip" role="status" [style.left.%]="t.left" [style.top.%]="t.top">{{ t.text }}</div>
      }
      <details>
        <summary>Ver como tabla</summary>
        <table>
          <tbody>
            @for (b of bars(); track $index) {
              <tr><th scope="row">{{ b.long }}</th><td>{{ b.text }}</td></tr>
            }
          </tbody>
        </table>
      </details>
    </figure>
  `,
  styles: `
    figure { position: relative; margin: 0; }
    svg { display: block; width: 100%; height: auto; touch-action: pan-y; }
    .grid { stroke: var(--line); stroke-width: 1; }
    .axis { fill: var(--muted); font: 11px var(--font-body); }
    .bar { fill: var(--brand); transition: opacity .15s; }
    .bar.on { filter: brightness(.85); }
    .best { fill: var(--ink); font: 700 12px var(--font-body); }
    .hit { fill: transparent; cursor: default; }
    .tip {
      position: absolute; transform: translateX(-50%); pointer-events: none; white-space: nowrap;
      padding: 6px 10px; border-radius: 10px; background: var(--ink); color: var(--bg); font-size: .85rem; box-shadow: 0 6px 18px rgb(0 0 0 / .25);
    }
    details { margin-top: 8px; color: var(--muted); font-size: .9rem; }
    summary { cursor: pointer; padding: 6px 0; }
    table { border-collapse: collapse; width: 100%; max-height: 240px; display: block; overflow: auto; }
    th, td { text-align: left; padding: 4px 12px 4px 0; border-bottom: 1px solid var(--line); font-weight: 400; color: var(--ink); }
    @media (prefers-reduced-motion: reduce) { .bar { transition: none; } }
  `,
})
export class Bars {
  protected readonly W = W;
  protected readonly H = H;
  protected readonly PAD = PAD;

  readonly bars = input.required<Bar[]>();
  /** Posición de la barra destacada (se rotula directamente), o -1. */
  readonly best = input(-1);
  /** Cómo se escribe un número en el eje vertical. */
  readonly format = input<(n: number) => string>((n) => String(n));
  readonly alt = input('Gráfica de barras');

  protected readonly hover = signal(-1);

  protected readonly geo = computed(() => {
    const bars = this.bars();
    const max = niceMax(Math.max(1, ...bars.map((b) => b.value)));
    const plotH = H - PAD.t - PAD.b;
    const slot = (W - PAD.l - PAD.r) / Math.max(bars.length, 1);
    const width = Math.max(2, Math.min(28, slot * 0.7)); // hueco de al menos 2 px entre barras contiguas
    const every = Math.ceil(bars.length / 7);
    const y = (v: number) => PAD.t + plotH - (v / max) * plotH;

    const out = bars.map((b, i) => {
      const cx = PAD.l + slot * (i + 0.5);
      const h = (b.value / max) * plotH;
      const r = Math.min(4, width / 2, h);
      const x = cx - width / 2;
      const bottom = PAD.t + plotH;
      const path = b.value > 0
        ? `M${x},${bottom}V${bottom - h + r}a${r},${r} 0 0 1 ${r},${-r}h${width - 2 * r}a${r},${r} 0 0 1 ${r},${r}V${bottom}Z`
        : '';
      return { path, top: b.value > 0 ? y(b.value) : PAD.t + plotH, cx, slotX: PAD.l + slot * i, slot, label: b.label, tick: i % every === 0 };
    });
    const bi = this.best();
    const best = bi >= 0 && bars[bi]?.value > 0 ? { x: out[bi].cx, y: y(bars[bi].value) - 6, text: this.format()(bars[bi].value) } : null;
    const ticks = [0, 1, 2, 3, 4].map((k) => ({ y: y((max / 4) * k), label: this.format()((max / 4) * k) }));
    return { bars: out, ticks, best };
  });

  protected readonly tip = computed(() => {
    const i = this.hover();
    const b = this.bars()[i];
    if (!b) return null;
    const cx = this.geo().bars[i].cx;
    return { text: `${b.long}: ${b.text}`, top: Math.max(((this.geo().bars[i].top - 44) / H) * 100, 0), left: Math.min(Math.max((cx / W) * 100, 16), 84) };
  });
}

/** Tope "redondo" del eje (1, 2, 4, 8 × 10^n) para que las cuatro divisiones queden en números limpios. */
function niceMax(v: number) {
  if (v <= 40) return Math.ceil(v / 4) * 4; // conteos: 0, 1, 2, 3, 4… sin decimales
  const pow = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 2, 4, 8, 10]) if (m * pow >= v) return m * pow;
  return 10 * pow;
}
