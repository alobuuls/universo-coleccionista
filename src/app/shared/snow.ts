import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';

type Flake = { x: number; y: number; r: number; vy: number; drift: number; phase: number; a: number };

/**
 * Nieve muy sutil: pocos copos pequeños y translúcidos sobre toda la página.
 * No recibe clics, se detiene si la pestaña está oculta y no aparece con "reducir movimiento".
 */
@Component({
  selector: 'app-snow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #c aria-hidden="true"></canvas>`,
  styles: `
    :host { position: fixed; inset: 0; z-index: 8; pointer-events: none; }
    canvas { width: 100%; height: 100%; display: block; }
  `,
})
export class Snow {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('c');

  constructor() {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    if (calm.matches) return;

    const destroyRef = inject(DestroyRef);
    // afterNextRender no hace falta: el canvas ya existe cuando corre el timeout.
    const start = setTimeout(() => this.run(destroyRef), 0);
    destroyRef.onDestroy(() => clearTimeout(start));
  }

  private run(destroyRef: DestroyRef) {
    const canvas = this.canvas().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1, flakes: Flake[] = [], raf = 0, last = 0, dark = false;

    const readTheme = () => {
      const forced = document.documentElement.dataset['theme'];
      dark = forced ? forced === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    };
    const make = (initial: boolean): Flake => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -10,
      r: 1 + Math.random() * 1.8,
      vy: 14 + Math.random() * 20,
      drift: 6 + Math.random() * 10,
      phase: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.35,
    });
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(Math.max(w / 45, 14), 32)); // pocos: 14 en celular, hasta 32 en pantallas grandes
      flakes = Array.from({ length: count }, () => make(true));
    };
    const frame = (t: number) => {
      const dt = Math.min((t - (last || t)) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      // Blanco en tema oscuro; azul grisáceo claro en tema claro, para que se note sin molestar.
      ctx.fillStyle = dark ? '#ffffff' : '#8fa6c9';
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.x += Math.sin(t / 1800 + f.phase) * f.drift * dt;
        if (f.y > h + 10) Object.assign(f, make(false), { x: Math.random() * w });
        ctx.globalAlpha = f.a * (dark ? 0.8 : 1);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
    };

    readTheme(); resize();
    const observer = new MutationObserver(readTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const scheme = matchMedia('(prefers-color-scheme: dark)');
    scheme.addEventListener('change', readTheme);
    addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(frame);

    destroyRef.onDestroy(() => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      scheme.removeEventListener('change', readTheme);
      removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    });
  }
}
