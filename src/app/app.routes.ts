import { Routes } from '@angular/router';
import { Layout } from './core/layout/layout';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', title: 'Iniciar sesión · Reconocimientos', loadComponent: () => import('./features/auth/login').then((m) => m.Login) },
  {
    path: '',
    component: Layout,
    children: [
      { path: 'inicio', title: 'Muro · Reconocimientos', loadComponent: () => import('./features/inicio/inicio').then((m) => m.Inicio) },
      { path: 'reconocer', title: 'Reconocer · Reconocimientos', loadComponent: () => import('./features/reconocer/reconocer').then((m) => m.Reconocer) },
      { path: 'ranking', title: 'Ranking · Reconocimientos', loadComponent: () => import('./features/ranking/ranking').then((m) => m.Ranking) },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
