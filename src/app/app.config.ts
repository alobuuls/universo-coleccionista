import { provideHttpClient } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localeCo from '@angular/common/locales/es-CO';
import {
  ApplicationConfig,
  DEFAULT_CURRENCY_CODE,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';

registerLocaleData(localeCo);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
      withViewTransitions({
        skipInitialTransition: true,
        // Al filtrar solo cambian los query params: sin transición de página.
        onViewTransitionCreated: ({ transition, from, to }) => {
          // Una transición omitida rechaza esta promesa: no es un error.
          transition.ready.catch(() => {});
          if (from.firstChild?.routeConfig === to.firstChild?.routeConfig &&
              JSON.stringify(from.firstChild?.params) === JSON.stringify(to.firstChild?.params)) {
            transition.skipTransition();
          }
        },
      }),
    ),
    { provide: LOCALE_ID, useValue: 'es-CO' },
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'COP' },
  ],
};
