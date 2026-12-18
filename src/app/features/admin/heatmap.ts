import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { scaleLinear } from 'd3-scale';

export interface HeatDay {
  /** AAAA-MM-DD */
  date: string;
  long: string;
  value: number;
  text: string;
}

const CELL = 22, GAP = 4, LEFT = 22, TOP = 18;
const NAMES = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/** Mapa de calor: una columna por semana y una fila por día; más oscuro = más ventas. */
@Component({
  selector: 'app-heatmap',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure (mouseleave)="hover.set(-1)">
      <svg [attr.viewBox]="'0 0 ' + geo().w + ' ' + geo().h" role="img" [attr.aria-label]="alt()">
        @for (n of names; track $index) {
          <text class="axis" [attr.x]="0" [attr.y]="TOP + $index * (CELL + GAP) + CELL / 2 + 4">{{ n }}</text>
        }
        @for (m of geo().months; track m.x) {
          <text class="axis" [attr.x]="m.x" [attr.y]="11">{{ m.label }}</text>
        }
        @for (c of geo().cells; track c.date) {
          <rect
            class="cell"
            [class.zero]="!c.value"
            [class.on]="hover() === $index"
            [attr.x]="c.x" [attr.y]="c.y" [attr.width]="CELL" [attr.height]="CELL" rx="5"
            [style.fill]="c.fill"
            (pointerenter)="hover.set($index)" (click)="hover.set($index)"
          />
        }
      </svg>
      @if (tip(); as t) {
        <div class="tip" role="status" [style.left.%]="t.left" [style.top.%]="t.top">{{ t.text }}</div>
      }
      <div class="legend" aria-hidden="true">
        Menos
        @for (p of [0, 25, 50, 75, 100]; track p) { <i [style.background]="p ? mix(p) : 'var(--line)'"></i> }
        Más
      </div>
    </figure>
  `,
  styles: `
    figure { position: relative; margin: 0; }
    svg { display: block; width: 100%; max-width: 720px; height: auto; }
    .axis { fill: var(--muted); font: 11px var(--font-body); }
    .cell { stroke: transparent; stroke-width: 2; }
    .cell.zero { fill: var(--line); opacity: .55; }
    .cell.on { stroke: var(--ink); }
    .tip {
      position: absolute; transform: translateX(-50%); pointer-events: none; white-space: nowrap;
      padding: 6px 10px; border-radius: 10px; background: var(--ink); color: var(--bg); font-size: .85rem; box-shadow: 0 6px 18px rgb(0 0 0 / .25);
    }
    .legend { display: flex; align-items: center; gap: 4px; margin-top: 8px; color: var(--muted); font-size: .8rem; }
    .legend i { width: 14px; height: 14px; border-radius: 4px; }
  `,
})
export class Heatmap {
  protected readonly CELL = CELL;
  protected readonly TOP = TOP;
  protected readonly GAP = GAP;
  protected readonly names = NAMES;

  /** Días seguidos, del más antiguo al más reciente. */
  readonly days = input.required<HeatDay[]>();
  readonly alt = input('Mapa de calor de ventas por día');

  protected readonly hover = signal(-1);
  protected mix = (p: number) => `color-mix(in srgb, var(--brand) ${p}%, var(--brand-soft))`;

  protected readonly geo = computed(() => {
    const days = this.days();
    const max = Math.max(1, ...days.map((d) => d.value));
    const level = scaleLinear().domain([0, max]).range([22, 100]);
    const first = days.length ? (new Date(`${days[0].date}T00:00:00Z`).getUTCDay() + 6) % 7 : 0;
    const months: { x: number; label: string }[] = [];
    const cells = days.map((d, i) => {
      const col = Math.floor((first + i) / 7), row = (first + i) % 7;
      const x = LEFT + col * (CELL + GAP);
      const month = Number(d.date.slice(5, 7)) - 1;
      if (row === 0 || i === 0) {
        const last = months[months.length - 1];
        if (!last || last.label !== MONTHS[month]) months.push({ x, label: MONTHS[month] });
      }
      return { date: d.date, value: d.value, x, y: TOP + row * (CELL + GAP), fill: d.value ? this.mix(level(d.value)) : '' };
    });
    const cols = Math.floor((first + days.length - 1) / 7) + 1;
    return { cells, months, w: LEFT + cols * (CELL + GAP), h: TOP + 7 * (CELL + GAP) };
  });

  protected readonly tip = computed(() => {
    const d = this.days()[this.hover()];
    const c = this.geo().cells[this.hover()];
    if (!d || !c) return null;
    const { w, h } = this.geo();
    return { text: `${d.long}: ${d.text}`, top: Math.max(((c.y - 34) / h) * 100, 0), left: Math.min(Math.max(((c.x + CELL / 2) / w) * 100, 16), 84) };
  });
}
