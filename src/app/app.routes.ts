import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    title: 'Dashboard',
    pathMatch: 'full',
  },
  {
    path: 'configuration',
    loadComponent: () => import('./components/configuration/configuration.component').then(m => m.ConfigurationComponent),
    title: 'Configuration',
    pathMatch: 'full',
  },
  {
    path: 'about',
    loadComponent: () => import('./components/about/about.component').then(m => m.AboutComponent),
    title: 'About',
    pathMatch: 'full',
  },
];
