import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export interface RankingItem {
  name: string;
  sold: number;
  available: number;
}

/** Barras horizontales: lo vendido (color) dentro de todo lo que hubo (fondo suave), de mayor a menor. */
@Component({
  selector: 'app-ranking',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="legend" aria-hidden="true"><span class="sold">Vendidos</span><span class="all">Del total</span></div>
    @if (top().length) {
      <ol>
        @for (r of top(); track r.name) {
          <li>
            <span class="name" [title]="r.name">{{ r.name }}</span>
            <span class="track" [style.width.%]="(r.total / max()) * 100"><i [style.width.%]="r.total ? (r.sold / r.total) * 100 : 0"></i></span>
            <span class="num">{{ r.sold }} de {{ r.total }}</span>
          </li>
        }
      </ol>
    } @else {
      <p class="none">Todavía no hay ventas para mostrar.</p>
    }
  `,
  styles: `
    ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
    li { display: grid; grid-template-columns: minmax(80px, 150px) 1fr auto; align-items: center; gap: 4px 12px; }
    .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .9rem; }
    .track { display: block; height: 14px; min-width: 6px; border-radius: 0 4px 4px 0; background: var(--brand-soft); overflow: hidden; }
    .track i { display: block; height: 100%; min-width: 0; background: var(--brand); border-radius: 0 4px 4px 0; }
    .track i:not([style*='width: 0%']) { min-width: 4px; }
    .num { min-width: 64px; text-align: right; font-size: .85rem; color: var(--muted); font-variant-numeric: tabular-nums; }
    .legend { display: flex; gap: 16px; margin-bottom: 10px; color: var(--muted); font-size: .8rem; }
    .legend span::before { content: ''; display: inline-block; width: 12px; height: 12px; margin-right: 6px; border-radius: 3px; vertical-align: -1px; }
    .legend .sold::before { background: var(--brand); }
    .legend .all::before { background: var(--brand-soft); border: 1px solid var(--line); }
    .none { margin: 0; color: var(--muted); }
    @media (max-width: 520px) { li { grid-template-columns: 1fr auto; } .track { grid-column: 1 / -1; grid-row: 2; } }
  `,
})
export class Ranking {
  readonly items = input.required<RankingItem[]>();
  readonly limit = input(8);

  protected readonly top = computed(() =>
    this.items()
      .filter((i) => i.sold > 0)
      .map((i) => ({ ...i, total: i.sold + i.available }))
      .sort((a, b) => b.sold - a.sold || b.total - a.total)
      .slice(0, this.limit()),
  );
  protected readonly max = computed(() => Math.max(1, ...this.top().map((i) => i.total)));
}
