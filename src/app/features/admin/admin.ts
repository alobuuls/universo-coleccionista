import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { Analytics } from '../../core/analytics';
import { searchRows } from './buscar';
import { cumulative, dayReport, finalPrice, lastDays, nextId, planRounding, realPhotos, Row, salesByDay, salesByWeek, salesMap, salesSummary, shift, Share, soldBy, stats, today, toFile } from './admin.utils';
import { Bars } from './bars';
import { Donut, Slice } from './donut';
import { Heatmap } from './heatmap';
import { Point, Trend } from './trend';
import { EditDialog, EditData } from './edit-dialog';
import { publishDb } from './github';
import { InstagramDialog, InstagramData, InstagramResult } from './instagram-dialog';
import { GiftCodesDialog } from './gift-codes-dialog';
import { LoyaltyDialog } from './loyalty-dialog';
import { OffersDialog, OffersDialogData } from './offers-dialog';
import { cleanToken, Connection, HANDLE, loadConnection, loadPosted, refreshToken, saveConnection, whoAmI } from './instagram';
import { SocialIcon } from '../../shared/social-icon';
import { Ranking } from './ranking';
import { RoundDialog } from './round-dialog';
import { ADMIN_PASSWORD } from './password';

const DRAFT = 'admin-borrador';
const SESSION = 'admin-sesion';
const TOKEN = 'admin-github';
const PUBLISHED = 'admin-publicado';
const SINCE = 'admin-visitas-desde';

/** localStorage puede fallar (modo privado, cuota llena): el panel sigue funcionando. */
const storage = {
  get(store: 'localStorage' | 'sessionStorage', key: string) {
    try { return window[store].getItem(key); } catch { return null; }
  },
  set(store: 'localStorage' | 'sessionStorage', key: string, value: string | null) {
    try {
      if (value === null) window[store].removeItem(key);
      else window[store].setItem(key, value);
      return true;
    } catch { return false; }
  },
};

@Component({
  selector: 'app-admin',
  imports: [CurrencyPipe, DatePipe, MatButtonModule, MatButtonToggleModule, MatFormFieldModule, MatIconModule, MatInputModule, MatMenuModule, MatTabsModule, Bars, Donut, Heatmap, Ranking, SocialIcon, Trend],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export default class Admin {
  private readonly http = inject(HttpClient);
  private readonly dialog = inject(MatDialog);
  private readonly snack = inject(MatSnackBar);
  protected readonly analytics = inject(Analytics);

  protected readonly logged = signal(storage.get('sessionStorage', SESSION) === 'si');
  protected readonly wrong = signal(false);
  protected readonly rows = signal<Row[]>([]);
  protected readonly ready = signal(false);
  protected readonly failed = signal(false);
  /** El db.json publicado cambió desde que se empezó el borrador. */
  protected readonly stale = signal(false);
  private readonly published = signal('');

  protected readonly pending = computed(() => this.ready() && toFile(this.rows()) !== this.published());
  protected readonly query = signal('');
  protected readonly filter = signal<'todos' | 'disponibles' | 'vendidos' | 'sinfoto'>('todos');
  protected readonly limit = signal(30);
  protected readonly filtered = computed(() => {
    const f = this.filter();
    const byState = this.rows().filter(
      (r) => f === 'todos' || (f === 'vendidos' ? r.sold : f === 'disponibles' ? !r.sold : !realPhotos(r).length),
    );
    // Búsqueda por parecido: tildes, errores de ortografía y de tipeo, cualquier orden de palabras.
    return searchRows(byState, this.query());
  });
  protected readonly counts = computed(() => {
    const rows = this.rows();
    return {
      todos: rows.length,
      disponibles: rows.filter((r) => !r.sold).length,
      vendidos: rows.filter((r) => r.sold).length,
      sinfoto: rows.filter((r) => !realPhotos(r).length).length,
    };
  });
  protected readonly stats = computed(() => stats(this.rows()));

  // Ventas por día
  protected readonly sales = computed(() => salesByDay(this.rows()));
  protected readonly range = signal<'30' | 'todo'>('30');
  protected readonly metric = signal<'unidades' | 'dinero'>('unidades');
  private readonly cop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
  private readonly compact = new Intl.NumberFormat('es-CO', { notation: 'compact', maximumFractionDigits: 1 });
  private readonly short = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  private readonly long = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  protected readonly axis = (n: number) => (this.metric() === 'dinero' ? (n ? `$${this.compact.format(n)}` : '0') : String(n));
  protected readonly money = (n: number) => this.cop.format(n);
  protected readonly finalPriceOf = (r: Row) => finalPrice(r);
  protected readonly longDate = (date: string) => this.long.format(new Date(`${date}T00:00:00Z`));
  private readonly text = (count: number, value: number) =>
    this.metric() === 'dinero' ? this.cop.format(value) : `${count} ${count === 1 ? 'vendido' : 'vendidos'}`;

  protected readonly dayBars = computed(() => {
    const days = this.range() === '30' ? this.sales().days.slice(-30) : this.sales().days;
    const unit = this.metric() === 'dinero';
    return days.map((d) => ({
      label: this.short.format(new Date(`${d.date}T00:00:00Z`)),
      long: this.longDate(d.date),
      value: unit ? d.value : d.count,
      text: this.text(d.count, d.value),
    }));
  });
  protected readonly bestIndex = computed(() => {
    const bars = this.dayBars();
    const max = Math.max(0, ...bars.map((b) => b.value));
    return max ? bars.findIndex((b) => b.value === max) : -1;
  });
  protected readonly weekBars = computed(() => {
    const names = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const unit = this.metric() === 'dinero';
    const list = this.sales().weekdays.map((d, i) => ({ label: names[i].slice(0, 3), long: names[i], value: unit ? d.value : d.count, text: this.text(d.count, d.value) }));
    return list;
  });
  protected readonly bestWeekday = computed(() => {
    const list = this.weekBars();
    const max = Math.max(0, ...list.map((b) => b.value));
    return max ? list.findIndex((b) => b.value === max) : -1;
  });

  // Semanas, comparativas y gráficas circulares
  protected readonly summary = computed(() => salesSummary(this.rows()));
  protected readonly weeks = computed(() => {
    const all = salesByWeek(this.rows());
    return this.range() === '30' ? all.slice(-8) : all;
  });
  protected readonly weekData = computed(() => {
    const unit = this.metric() === 'dinero';
    return this.weeks().map((w) => ({
      label: this.short.format(new Date(`${w.start}T00:00:00Z`)),
      long: `Semana del ${this.short.format(new Date(`${w.start}T00:00:00Z`))}`,
      value: unit ? w.value : w.count,
      text: this.text(w.count, w.value),
    }));
  });
  protected readonly bestWeek = computed(() => {
    const list = this.weekData();
    const max = Math.max(0, ...list.map((b) => b.value));
    return max ? list.findIndex((b) => b.value === max) : -1;
  });
  /** Lo vendido acumulado: sube cada vez que se vende algo. */
  protected readonly trend = computed<Point[]>(() => {
    const unit = this.metric() === 'dinero';
    const all = cumulative(this.sales().days);
    return (this.range() === '30' ? all.slice(-30) : all).map((d) => ({
      label: this.short.format(new Date(`${d.date}T00:00:00Z`)),
      long: this.longDate(d.date),
      value: unit ? d.value : d.count,
      text: `${this.text(d.count, d.value)} en total`,
    }));
  });
  protected readonly heat = computed(() => {
    const unit = this.metric() === 'dinero';
    return lastDays(salesMap(this.rows()), 84).map((d) => ({
      date: d.date,
      long: this.longDate(d.date),
      value: unit ? d.value : d.count,
      text: d.count ? this.text(d.count, d.value) : 'sin ventas',
    }));
  });
  protected readonly stateSlices = computed<Slice[]>(() => {
    const s = this.stats();
    const unit = this.metric() === 'dinero';
    return [
      { name: 'Vendidos', value: unit ? s.soldValue : s.sold, text: unit ? this.cop.format(s.soldValue) : String(s.sold), color: 'var(--brand)' },
      { name: 'Disponibles', value: unit ? s.availableValue : s.available, text: unit ? this.cop.format(s.availableValue) : String(s.available), color: 'var(--accent)' },
    ];
  });
  protected readonly soldPercent = computed(() => {
    const s = this.stats();
    const unit = this.metric() === 'dinero';
    const sold = unit ? s.soldValue : s.sold, all = sold + (unit ? s.availableValue : s.available);
    return all ? `${Math.round((sold / all) * 100)}%` : '0%';
  });
  protected readonly categorySlices = computed(() => this.slices(soldBy(this.rows(), 'category', 'Sin categoría')));
  protected readonly collectionSlices = computed(() => this.slices(soldBy(this.rows(), 'collection', 'Sin colección')));
  /** Las 5 más vendidas y el resto junto en "Otras", para que no haya rebanadas diminutas. */
  private slices(list: Share[]): Slice[] {
    const unit = this.metric() === 'dinero';
    const make = (name: string, count: number, value: number, color?: string): Slice => ({ name, value: unit ? value : count, text: this.text(count, value), color });
    const ranked = [...list].sort((a, b) => (unit ? b.value - a.value : b.count - a.count));
    const top = ranked.slice(0, 5).map((s) => make(s.name, s.count, s.value));
    const rest = ranked.slice(5);
    if (rest.length) top.push(make('Otras', rest.reduce((n, s) => n + s.count, 0), rest.reduce((n, s) => n + s.value, 0), 'var(--other)'));
    return top;
  }
  protected readonly pct = (n: number | null) => (n === null ? '' : `${n > 0 ? '+' : ''}${n}%`);

  protected readonly visits = signal<string | null>(null);
  /** Fecha desde la que se muestran las visitas (las anteriores siguen en GoatCounter, solo no se suman aquí). */
  protected readonly since = signal<string | null>(storage.get('localStorage', SINCE));

  protected resetVisits(fromNow: boolean) {
    const date = fromNow ? today() : null;
    storage.set('localStorage', SINCE, date);
    this.since.set(date);
    this.visits.set(null);
    this.loadVisits();
  }
  protected readonly visitsError = signal(false);

  // Estadísticas de un día elegido
  protected readonly todayStr = today();
  protected readonly yesterdayStr = shift(today(), -1);
  protected readonly day = signal('');
  protected readonly dayVisits = signal<string | null>(null);
  protected readonly report = computed(() => (this.day() ? dayReport(this.rows(), this.day()) : null));

  protected setDay(value: string) {
    const valid = /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
    this.day.set(valid);
    this.dayVisits.set(null);
    const code = this.analytics.code();
    if (!valid || !code) return;
    // Visitas de ese día (GoatCounter guarda un resumen y puede tardar unas horas en actualizarlo).
    this.http.get<{ count: string }>(`https://${code}.goatcounter.com/counter/TOTAL.json?start=${valid}&end=${valid}`).subscribe({
      next: (r) => { if (this.day() === valid) this.dayVisits.set(r.count); },
      error: () => { if (this.day() === valid) this.dayVisits.set('—'); },
    });
  }

  protected readonly token = signal(storage.get('localStorage', TOKEN) ?? '');
  protected readonly showToken = signal(false);
  protected readonly publishing = signal(false);

  protected saveToken(value: string) {
    const token = value.trim();
    if (!token) return;
    storage.set('localStorage', TOKEN, token);
    this.token.set(token);
    this.showToken.set(false);
    this.snack.open('GitHub conectado en este navegador', undefined, { duration: 3000 });
  }

  protected forgetToken() {
    storage.set('localStorage', TOKEN, null);
    this.token.set('');
  }

  /** Sube el db.json a la tienda publicada (gh-pages) y al código fuente. */
  protected async publish() {
    if (this.publishing()) return;
    this.publishing.set(true);
    const file = toFile(this.rows());
    try {
      const { sourceError, sourceBranch } = await publishDb(this.token(), file);
      // GitHub Pages tarda 1-2 minutos en mostrarlo: mientras tanto el panel recuerda lo publicado.
      storage.set('localStorage', PUBLISHED, JSON.stringify({ at: Date.now(), file }));
      storage.set('localStorage', DRAFT, null);
      this.published.set(file);
      this.stale.set(false);
      this.snack.open(
        sourceError
          ? `Publicado en la tienda, pero NO se actualizó el db.json de la rama principal: ${sourceError}`
          : `Publicado en la tienda y también en el db.json de la rama ${sourceBranch}. En 1 o 2 minutos todos verán los cambios. Recuerda hacer git pull en tu computador.`,
        'Entendido',
      );
    } catch (e) {
      this.snack.open(e instanceof Error ? e.message : 'No se pudo publicar. Revisa tu conexión.', 'Entendido');
    } finally {
      this.publishing.set(false);
    }
  }

  protected openGiftCodes() {
    this.dialog.open(GiftCodesDialog, { width: '720px', maxWidth: '95vw' });
  }

  protected openLoyalty() {
    this.dialog.open(LoyaltyDialog, { width: '760px', maxWidth: '95vw' });
  }

  /** Fecha límite de las ofertas (cuenta regresiva de la tienda). */
  protected editOffers() {
    if (!this.token()) {
      this.snack.open('Conecta GitHub primero (botón "Conectar GitHub") para poder publicar la fecha.', 'Entendido');
      return;
    }
    this.dialog.open<OffersDialog, OffersDialogData>(OffersDialog, { data: { token: this.token() }, width: '480px', maxWidth: '95vw' });
  }

  // Instagram
  protected readonly handle = HANDLE;
  protected readonly insta = signal<Connection | null>(loadConnection());
  protected readonly showInsta = signal(false);
  protected readonly instaBusy = signal(false);
  protected readonly posted = signal(loadPosted());
  /** Días desde que se guardó el token (dura 60). */
  protected readonly instaAge = computed(() => {
    const c = this.insta();
    return c ? Math.max(0, Math.floor((Date.now() - c.savedAt) / 86_400_000)) : 0;
  });

  protected postInstagram(row: Row) {
    this.dialog
      .open<InstagramDialog, InstagramData, InstagramResult>(InstagramDialog, { data: { row, account: this.insta() }, width: '560px', maxWidth: '95vw' })
      .afterClosed()
      .subscribe((result) => {
        this.posted.set(loadPosted());
        if (result === 'connect') {
          this.showInsta.set(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
  }

  protected async connectInstagram(value: string, accountId = '') {
    const token = cleanToken(value);
    if (!token || this.instaBusy()) return;
    this.instaBusy.set(true);
    try {
      const me = await whoAmI(token, undefined, accountId);
      const connection = { token, id: me.id, username: me.username, savedAt: Date.now() };
      saveConnection(connection);
      this.insta.set(connection);
      this.showInsta.set(false);
      this.snack.open(
        me.username && me.username !== HANDLE
          ? `Conectado como @${me.username} (no es @${HANDLE}). Revisa que sea la cuenta correcta.`
          : `Instagram conectado como @${me.username || HANDLE}`,
        'Entendido',
        { duration: 6000 },
      );
    } catch (e) {
      this.snack.open(e instanceof Error ? e.message : 'No se pudo conectar Instagram.', 'Entendido');
    } finally {
      this.instaBusy.set(false);
    }
  }

  protected async renewInstagram() {
    const current = this.insta();
    if (!current || this.instaBusy()) return;
    this.instaBusy.set(true);
    try {
      const next = { ...current, token: await refreshToken(current.token), savedAt: Date.now() };
      saveConnection(next);
      this.insta.set(next);
      this.snack.open('Token renovado por 60 días más', undefined, { duration: 4000 });
    } catch (e) {
      this.snack.open(e instanceof Error ? e.message : 'No se pudo renovar el token.', 'Entendido');
    } finally {
      this.instaBusy.set(false);
    }
  }

  protected forgetInstagram() {
    saveConnection(null);
    this.insta.set(null);
  }

  protected readonly price = finalPrice;
  protected readonly photo = (row: Row) => row.images?.[0] || 'img/sin-foto.svg';

  constructor() {
    if (this.logged()) this.load();
  }

  protected login(event: Event, password: string) {
    event.preventDefault();
    if (password !== ADMIN_PASSWORD) return this.wrong.set(true);
    storage.set('sessionStorage', SESSION, 'si');
    this.analytics.setIgnored(true); // quien administra no cuenta como visita
    this.logged.set(true);
    this.load();
  }

  protected logout() {
    storage.set('sessionStorage', SESSION, null);
    this.logged.set(false);
  }

  private load() {
    this.failed.set(false);
    this.http.get<Row[]>('data/db.json', { headers: { 'Cache-Control': 'no-cache' } }).subscribe({
      next: (fetched) => {
        let data = fetched;
        // Recién publicado desde aquí y la tienda aún no se actualiza: se parte de lo publicado.
        try {
          const last = JSON.parse(storage.get('localStorage', PUBLISHED) ?? 'null') as { at: number; file: string } | null;
          if (last && Date.now() - last.at < 15 * 60_000 && last.file !== toFile(fetched)) data = JSON.parse(last.file) as Row[];
        } catch { /* sin dato guardado */ }
        const published = toFile(data);
        this.published.set(published);
        let rows = data;
        try {
          const draft = JSON.parse(storage.get('localStorage', DRAFT) ?? 'null') as { base: string; rows: Row[] } | null;
          if (draft && toFile(draft.rows) !== published) {
            rows = draft.rows;
            this.stale.set(draft.base !== published);
          } else storage.set('localStorage', DRAFT, null);
        } catch {
          storage.set('localStorage', DRAFT, null);
        }
        this.rows.set(rows);
        this.ready.set(true);
      },
      error: () => this.failed.set(true),
    });
    this.loadVisits();
  }

  private loadVisits() {
    // La configuración puede tardar un instante en llegar.
    this.http.get<{ goatcounter?: string }>('data/estadisticas.json').subscribe({
      next: ({ goatcounter }) => {
        if (!goatcounter) return;
        const since = this.since();
        const query = since ? `?start=${since}` : '';
        this.http.get<{ count: string }>(`https://${goatcounter}.goatcounter.com/counter/TOTAL.json${query}`).subscribe({
          next: (r) => this.visits.set(r.count),
          error: () => this.visitsError.set(true),
        });
      },
      error: () => {},
    });
  }

  private commit(rows: Row[]) {
    this.rows.set(rows);
    const published = this.published();
    const value = toFile(rows) === published ? null : JSON.stringify({ base: published, rows });
    if (!storage.set('localStorage', DRAFT, value)) {
      this.snack.open('No se pudo guardar el borrador: descarga el db.json antes de cerrar.', 'Entendido');
    }
  }

  private undoable(message: string, rows: Row[]) {
    const previous = this.rows();
    this.commit(rows);
    this.snack.open(message, 'Deshacer', { duration: 5000 }).onAction().subscribe(() => this.commit(previous));
  }

  protected toggleSold(row: Row) {
    const sold = !row.sold;
    const next: Row = { ...row, sold: sold || undefined, soldAt: sold ? today() : undefined };
    this.undoable(sold ? 'Marcado como vendido' : 'Disponible de nuevo', this.rows().map((r) => (r === row ? next : r)));
  }

  protected toggleFeatured(row: Row) {
    const next: Row = { ...row, featured: row.featured ? undefined : true };
    this.undoable(next.featured ? 'Marcado como destacado' : 'Ya no es destacado', this.rows().map((r) => (r === row ? next : r)));
  }

  protected toggleNew(row: Row) {
    const next: Row = { ...row, new: row.new ? undefined : true };
    this.undoable(next.new ? 'Marcado como nuevo' : 'Ya no es nuevo', this.rows().map((r) => (r === row ? next : r)));
  }

  /** Muestra qué precios cambiarían y, si se acepta, los cambia todos a la vez (se puede deshacer). */
  protected roundPrices() {
    const changes = planRounding(this.rows());
    if (!changes.length) {
      this.snack.open('Todos los precios ya terminan en 900.', undefined, { duration: 3000 });
      return;
    }
    this.dialog
      .open<RoundDialog, typeof changes, boolean>(RoundDialog, { data: changes, width: '560px', maxWidth: '95vw' })
      .afterClosed()
      .subscribe((ok) => {
        if (!ok) return;
        const byRow = new Map(changes.map((c) => [c.row, c.to]));
        this.undoable(`${changes.length} precios ahora terminan en 900`, this.rows().map((r) => (byRow.has(r) ? { ...r, price: byRow.get(r)! } : r)));
      });
  }

  protected remove(row: Row) {
    this.undoable('Producto eliminado', this.rows().filter((r) => r !== row));
  }

  protected edit(row?: Row) {
    const all = this.rows();
    const unique = (list: (string | null)[]) => [...new Set(list.filter(Boolean) as string[])].sort();
    const data: EditData = {
      isNew: !row,
      row: row ?? {
        id: nextId(all), name: '', price: 0, category: '', collection: null, store: '', weight: null,
        images: [], date: today(), person: 'Admin',
      },
      categories: unique(all.map((r) => r.category)),
      collections: unique(all.map((r) => r.collection)),
    };
    this.dialog
      .open<EditDialog, EditData, Row>(EditDialog, { data, width: '640px', maxWidth: '95vw' })
      .afterClosed()
      .subscribe((saved) => {
        if (!saved) return;
        this.commit(row ? this.rows().map((r) => (r === row ? saved : r)) : [saved, ...this.rows()]);
      });
  }

  protected download() {
    const url = URL.createObjectURL(new Blob([toFile(this.rows())], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'db.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  protected discard() {
    if (!confirm('¿Descartar todos los cambios que no has publicado?')) return;
    storage.set('localStorage', DRAFT, null);
    this.stale.set(false);
    this.ready.set(false);
    this.load();
  }
}
