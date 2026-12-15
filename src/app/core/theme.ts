import { Injectable, signal } from '@angular/core';

export type Theme = 'auto' | 'light' | 'dark';
const KEY = 'tema';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(this.saved());

  set(theme: Theme) {
    this.theme.set(theme);
    const root = document.documentElement;
    if (theme === 'auto') delete root.dataset['theme'];
    else root.dataset['theme'] = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // Sin almacenamiento la elección dura lo que dure la visita.
    }
  }

  private saved(): Theme {
    try {
      const value = localStorage.getItem(KEY);
      return value === 'light' || value === 'dark' ? value : 'auto';
    } catch {
      return 'auto';
    }
  }
}
