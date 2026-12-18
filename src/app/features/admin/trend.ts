import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { scaleLinear } from 'd3-scale';
import { area, curveMonotoneX, line } from 'd3-shape';

export interface Point {
  label: string;
  long: string;
  value: number;
  text: string;
}

const W = 720, H = 260, PAD = { l: 50, r: 14, t: 18, b: 30 };

/** Línea con área suave (D3): sirve para ver cómo va creciendo lo vendido. Cursor con guía y globo. */
@Component({
  selector: 'app-trend',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure (mouseleave)="hover.set(-1)">
      <svg [attr.viewBox]="'0 0 ' + W + ' ' + H" role="img" [attr.aria-label]="alt()" (pointermove)="move($event)" (pointerdown)="move($event)">
        @for (t of geo().ticks; track t.y) {
          <line class="grid" [attr.x1]="PAD.l" [attr.x2]="W - PAD.r" [attr.y1]="t.y" [attr.y2]="t.y" />
          <text class="axis" [attr.x]="PAD.l - 6" [attr.y]="t.y + 4" text-anchor="end">{{ t.label }}</text>
        }
        @for (x of geo().xs; track x.i) {
          <text class="axis" [attr.x]="x.x" [attr.y]="H - 8" text-anchor="middle">{{ x.label }}</text>
        }
        <path class="fill" [attr.d]="geo().area" />
        <path class="line" [attr.d]="geo().line" />
        @if (geo().dots[hover()]; as d) {
          <line class="guide" [attr.x1]="d.x" [attr.x2]="d.x" [attr.y1]="PAD.t" [attr.y2]="H - PAD.b" />
          <circle class="dot" [attr.cx]="d.x" [attr.cy]="d.y" r="5" />
        } @else if (geo().dots.length) {
          <circle class="dot" [attr.cx]="geo().dots[geo().dots.length - 1].x" [attr.cy]="geo().dots[geo().dots.length - 1].y" r="5" />
        }
      </svg>
      @if (tip(); as t) {
        <div class="tip" role="status" [style.left.%]="t.left" [style.top.%]="t.top">{{ t.text }}</div>
      }
      <details>
        <summary>Ver como tabla</summary>
        <table>
          <tbody>
            @for (p of points(); track $index) {
              <tr><th scope="row">{{ p.long }}</th><td>{{ p.text }}</td></tr>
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
    .axis { fill: var(--muted); font: 12px var(--font-body); }
    .fill { fill: var(--brand); opacity: .16; }
    .line { fill: none; stroke: var(--brand); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
    .guide { stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; }
    .dot { fill: var(--brand); stroke: var(--surface); stroke-width: 2; }
    .tip {
      position: absolute; transform: translateX(-50%); pointer-events: none; white-space: nowrap;
      padding: 6px 10px; border-radius: 10px; background: var(--ink); color: var(--bg); font-size: .85rem; box-shadow: 0 6px 18px rgb(0 0 0 / .25);
    }
    details { margin-top: 8px; color: var(--muted); font-size: .9rem; }
    summary { cursor: pointer; padding: 6px 0; }
    table { border-collapse: collapse; width: 100%; max-height: 240px; display: block; overflow: auto; }
    th, td { text-align: left; padding: 4px 12px 4px 0; border-bottom: 1px solid var(--line); font-weight: 400; color: var(--ink); }
  `,
})
export class Trend {
  protected readonly W = W;
  protected readonly H = H;
  protected readonly PAD = PAD;

  readonly points = input.required<Point[]>();
  readonly format = input<(n: number) => string>((n) => String(n));
  readonly alt = input('Gráfica de línea');

  protected readonly hover = signal(-1);

  protected readonly geo = computed(() => {
    const pts = this.points();
    const n = pts.length;
    const top = Math.max(1, ...pts.map((p) => p.value));
    const y = scaleLinear().domain([0, top]).nice(4).range([H - PAD.b, PAD.t]);
    const x = scaleLinear().domain([0, Math.max(n - 1, 1)]).range([PAD.l, W - PAD.r]);
    const curve = { x: (_: Point, i: number) => (n === 1 ? (PAD.l + W - PAD.r) / 2 : x(i)), y: (p: Point) => y(p.value) };
    const every = Math.ceil(n / 6);
    return {
      line: line<Point>().x(curve.x).y(curve.y).curve(curveMonotoneX)(pts) ?? '',
      area: area<Point>().x(curve.x).y0(y(0)).y1(curve.y).curve(curveMonotoneX)(pts) ?? '',
      dots: pts.map((p, i) => ({ x: curve.x(p, i), y: curve.y(p) })),
      ticks: y.ticks(4).map((v) => ({ y: y(v), label: this.format()(v) })),
      xs: pts.map((p, i) => ({ i, x: curve.x(p, i), label: p.label })).filter((_, i) => i % every === 0),
    };
  });

  protected move(event: PointerEvent) {
    const box = (event.currentTarget as SVGElement).getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * W;
    const dots = this.geo().dots;
    let best = -1, gap = Infinity;
    dots.forEach((d, i) => { const g = Math.abs(d.x - px); if (g < gap) { gap = g; best = i; } });
    this.hover.set(best);
  }

  protected readonly tip = computed(() => {
    const i = this.hover();
    const p = this.points()[i];
    const d = this.geo().dots[i];
    return p && d ? { text: `${p.long}: ${p.text}`, top: Math.max(((d.y - 44) / H) * 100, 0), left: Math.min(Math.max((d.x / W) * 100, 18), 82) } : null;
  });
}
