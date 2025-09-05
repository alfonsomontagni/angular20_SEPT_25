import { Routes } from '@angular/router';

//export const routes: Routes = [];
export const routes: Routes = [
  { path: 'home', loadComponent: () => import('./testing20/pages/home/home.component')},
  { path: 'demo', loadComponent: () => import('./testing20/pages/demo/demo.component')},
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];