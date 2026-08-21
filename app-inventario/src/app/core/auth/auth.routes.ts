import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./login/components/login.component').then(m => m.LoginComponent),
  },
];
