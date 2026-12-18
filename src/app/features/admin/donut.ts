import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { arc, pie } from 'd3-shape';

export interface Slice {
  name: string;
  value: number;
  /** Cómo se lee el valor ("3 vendidos" o "$ 120.000"). */
  text: string;
  /** Color propio (si no, se usa la paleta en orden). */
  color?: string;
}

const R = 100;

/** Dona o pastel con D3 (d3-shape): rebanadas con hueco, leyenda con valores y porcentajes, y el centro cambia al pasar el cursor. */
@Component({
  selector: 'app-donut',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (total() > 0) {
      <figure (mouseleave)="hover.set(-1)">
        <svg viewBox="-110 -110 220 220" role="img" [attr.aria-label]="alt()">
          @for (a of arcs(); track a.name) {
            <path
              class="slice"
              [class.dim]="hover() >= 0 && hover() !== $index"
              [attr.d]="a.path"
              [style.fill]="a.color"
              [style.transform]="hover() === $index ? a.shift : 'none'"
              (pointerenter)="hover.set($index)"
              (click)="hover.set($index)"
            />
          }
          @if (inner() > 0) {
            <text class="big" y="-2" text-anchor="middle">{{ center().top }}</text>
            <text class="small" y="18" text-anchor="middle">{{ center().bottom }}</text>
          }
        </svg>
        <ul>
          @for (a of arcs(); track a.name) {
            <li [class.on]="hover() === $index" (pointerenter)="hover.set($index)">
              <i [style.background]="a.color"></i>
              <span class="name" [title]="a.name">{{ a.name }}</span>
              <span class="num">{{ a.text }}</span>
              <b>{{ a.pct }}</b>
            </li>
          }
        </ul>
      </figure>
    } @else {
      <p class="none">{{ empty() }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
      --s1: light-dark(#257de0, #338ced);
      --s2: light-dark(#f47230, #e76624);
      --s3: light-dark(#00b894, #00a888);
      --s4: light-dark(#f2a600, #d28e05);
      --s5: light-dark(#ee7fac, #e24d8b);
      --s6: light-dark(#6a4ce2, #9887ef);
      --other: light-dark(#9aa0a6, #6b7076);
    }
    figure { margin: 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 16px 24px; }
    svg { flex: none; width: min(220px, 100%); height: auto; overflow: visible; }
    .slice { stroke: var(--surface); stroke-width: 2; transition: transform .18s ease, opacity .18s; cursor: default; }
    .slice.dim { opacity: .45; }
    .big { fill: var(--ink); font: 800 30px var(--font-display); }
    .small { fill: var(--muted); font: 12px var(--font-body); }
    ul { flex: 1 1 180px; min-width: 0; list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
    li { display: grid; grid-template-columns: 12px minmax(0, 1fr) auto 44px; align-items: center; gap: 8px; padding: 5px 8px; border-radius: 8px; font-size: .9rem; }
    li.on { background: var(--brand-soft); }
    li i { width: 12px; height: 12px; border-radius: 4px; }
    .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .num { color: var(--muted); font-variant-numeric: tabular-nums; }
    b { text-align: right; font-variant-numeric: tabular-nums; }
    .none { margin: 0; color: var(--muted); }
    @media (prefers-reduced-motion: reduce) { .slice { transition: none; } }
  `,
})
export class Donut {
  readonly slices = input.required<Slice[]>();
  /** 0 = pastel; 0.62 = dona. */
  readonly inner = input(0.62);
  /** Texto del centro cuando no se señala nada. */
  readonly centerTop = input('');
  readonly centerBottom = input('');
  readonly alt = input('Gráfica circular');
  readonly empty = input('Todavía no hay ventas para mostrar.');

  protected readonly hover = signal(-1);

  private readonly live = computed(() => this.slices().filter((s) => s.value > 0));
  protected readonly total = computed(() => this.live().reduce((n, s) => n + s.value, 0));

  protected readonly arcs = computed(() => {
    const list = this.live();
    const total = this.total();
    const shape = arc().cornerRadius(3);
    return pie<Slice>().sort(null).value((s) => s.value)(list).map((d, i) => {
      const s = d.data;
      const mid = (d.startAngle + d.endAngle) / 2 - Math.PI / 2;
      const share = (s.value / total) * 100;
      return {
        name: s.name,
        text: s.text,
        color: s.color ?? `var(--s${i + 1})`,
        path: shape({ innerRadius: R * this.inner(), outerRadius: R, startAngle: d.startAngle, endAngle: d.endAngle }) ?? '',
        shift: `translate(${(Math.cos(mid) * 5).toFixed(1)}px, ${(Math.sin(mid) * 5).toFixed(1)}px)`,
        pct: share > 0 && share < 1 ? '<1%' : `${Math.round(share)}%`,
      };
    });
  });

  protected readonly center = computed(() => {
    const a = this.arcs()[this.hover()];
    return a ? { top: a.pct, bottom: a.name.length > 18 ? `${a.name.slice(0, 17)}…` : a.name } : { top: this.centerTop(), bottom: this.centerBottom() };
  });
}
