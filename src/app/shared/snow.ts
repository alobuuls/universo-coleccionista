import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';

type Flake = {
  x: number; y: number;
  /** Tamaño en px de pantalla. */
  size: number;
  /** Profundidad 0 (lejos) a 1 (cerca): decide tamaño, velocidad y brillo. */
  z: number;
  vy: number;
  sway: number; swayFreq: number; phase: number;
  rot: number; spin: number;
  a: number;
  sprite: number;
};

const SPRITE = 64; // px CSS del dibujo base de cada copo

/**
 * Nieve realista y liviana: cristales de 6 puntas y copos suaves con 3 capas de profundidad,
 * viento que cambia, balanceo y giro lento. Los dibujos se crean una sola vez (sprites) y cada
 * cuadro solo los estampa, así que gasta muy poca CPU. No recibe clics, se detiene si la pestaña
 * está oculta y no aparece con "reducir movimiento".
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
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const destroyRef = inject(DestroyRef);
    const start = setTimeout(() => this.run(destroyRef), 0);
    destroyRef.onDestroy(() => clearTimeout(start));
  }

  /** Cristal de nieve: 6 brazos con ramas. `v` cambia el largo y la forma de las ramas. */
  private crystal(dpr: number, dark: boolean, v: number): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = c.height = SPRITE * dpr;
    const g = c.getContext('2d')!;
    g.scale(dpr, dpr);
    g.translate(SPRITE / 2, SPRITE / 2);
    g.lineCap = 'round';
    g.strokeStyle = dark ? '#f4f9ff' : '#7d9cc9';
    const R = SPRITE / 2 - 4;
    const branches = [[0.38, 0.28], [0.62, 0.2], ...(v === 1 ? [[0.8, 0.12]] : [])];
    const tip = v === 2;

    g.shadowColor = dark ? 'rgba(180,210,255,.9)' : 'rgba(255,255,255,.9)';
    g.shadowBlur = 3;
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -R); g.stroke();
      g.lineWidth = 1.5;
      for (const [at, len] of branches) {
        const y = -R * at, l = R * len;
        g.beginPath();
        g.moveTo(0, y); g.lineTo(-l * 0.8, y - l * 0.7);
        g.moveTo(0, y); g.lineTo(l * 0.8, y - l * 0.7);
        g.stroke();
      }
      if (tip) { // punta en "Y"
        g.beginPath(); g.moveTo(-R * 0.14, -R * 0.86); g.lineTo(0, -R); g.lineTo(R * 0.14, -R * 0.86); g.stroke();
      }
      g.restore();
    }
    // centro hexagonal
    g.shadowBlur = 0;
    g.fillStyle = dark ? '#ffffff' : '#a9c0e3';
    g.beginPath();
    for (let i = 0; i < 6; i++) g.lineTo(Math.cos((i * Math.PI) / 3) * 3.2, Math.sin((i * Math.PI) / 3) * 3.2);
    g.fill();
    return c;
  }

  /** Copo suave y redondo (como nieve desenfocada). */
  private puff(dpr: number, dark: boolean): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = c.height = SPRITE * dpr;
    const g = c.getContext('2d')!;
    g.scale(dpr, dpr);
    const m = SPRITE / 2;
    const grad = g.createRadialGradient(m, m, 0, m, m, m);
    const rgb = dark ? '255,255,255' : '150,175,215';
    grad.addColorStop(0, `rgba(${rgb},.95)`);
    grad.addColorStop(0.45, `rgba(${rgb},.55)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, SPRITE, SPRITE);
    return c;
  }

  private run(destroyRef: DestroyRef) {
    const canvas = this.canvas().nativeElement;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1, flakes: Flake[] = [], raf = 0, last = 0, dark = false;
    let sprites: HTMLCanvasElement[] = []; // 0-2 cristales, 3 copo suave
    let resizeTimer = 0;

    const readTheme = () => {
      const forced = document.documentElement.dataset['theme'];
      const next = forced ? forced === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      if (next !== dark || !sprites.length) {
        dark = next;
        sprites = [this.crystal(dpr, dark, 0), this.crystal(dpr, dark, 1), this.crystal(dpr, dark, 2), this.puff(dpr, dark)];
      }
    };

    const make = (initial: boolean): Flake => {
      const z = Math.pow(Math.random(), 1.4); // más copos lejanos que cercanos
      const soft = z > 0.82 || z < 0.18 || Math.random() < 0.3;
      const size = soft ? 4 + z * 18 : 10 + z * 24;
      return {
        x: Math.random() * (w + 80) - 40,
        y: initial ? Math.random() * h : -size,
        size, z,
        vy: 16 + z * 44 + Math.random() * 8,
        sway: 6 + Math.random() * 14 * (0.4 + z), swayFreq: 0.5 + Math.random() * 0.9, phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2, spin: (Math.random() - 0.5) * 0.9,
        a: soft ? 0.35 + z * 0.4 : 0.55 + z * 0.4,
        sprite: soft ? 3 : Math.floor(Math.random() * 3),
      };
    };

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      sprites = [];
      readTheme();
      const count = Math.round(Math.min(Math.max((w * h) / 22000, 22), 60));
      flakes = Array.from({ length: count }, () => make(true));
    };

    const frame = (t: number) => {
      const dt = Math.min((t - (last || t)) / 1000, 0.05);
      last = t;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Viento que sube y baja despacio, con ráfagas cortas.
      const wind = Math.sin(t / 7000) * 14 + Math.sin(t / 2300) * 6;
      const sec = t / 1000;
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.x += (wind * (0.4 + f.z) + Math.cos(sec * f.swayFreq + f.phase) * f.sway) * dt;
        f.rot += f.spin * dt;
        if (f.y > h + f.size) Object.assign(f, make(false));
        if (f.x > w + 40) f.x = -40;
        else if (f.x < -40) f.x = w + 40;

        const s = (f.size / SPRITE) * dpr;
        const cos = Math.cos(f.rot) * s, sin = Math.sin(f.rot) * s;
        ctx.setTransform(cos, sin, -sin, cos, f.x * dpr, f.y * dpr);
        ctx.globalAlpha = f.a * (dark ? 0.9 : 0.85);
        ctx.drawImage(sprites[f.sprite], -SPRITE / 2, -SPRITE / 2, SPRITE, SPRITE);
      }
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
    };
    const onResize = () => { clearTimeout(resizeTimer); resizeTimer = window.setTimeout(resize, 150); };

    resize();
    const observer = new MutationObserver(readTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const scheme = matchMedia('(prefers-color-scheme: dark)');
    scheme.addEventListener('change', readTheme);
    addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(frame);

    destroyRef.onDestroy(() => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      observer.disconnect();
      scheme.removeEventListener('change', readTheme);
      removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    });
  }
}
