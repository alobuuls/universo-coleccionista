import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Universo Coleccionista',
    loadComponent: () => import('./features/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'producto/:id',
    title: 'Detalle · Universo Coleccionista',
    loadComponent: () => import('./features/detail/detail').then((m) => m.Detail),
  },
  { path: 'favoritos', title: 'Mis me gusta · Universo Coleccionista', loadComponent: () => import('./features/favorites/favorites') },
  { path: 'carrito', title: 'Mi carrito · Uc Shop', loadComponent: () => import('./features/cart/cart') },
  { path: 'sellos', title: 'Mis sellos · Uc Shop', loadComponent: () => import('./features/loyalty/loyalty') },
  { path: 'admin', title: 'Panel · Universo Coleccionista', loadComponent: () => import('./features/admin/admin') },
  { path: '**', redirectTo: '' },
];
