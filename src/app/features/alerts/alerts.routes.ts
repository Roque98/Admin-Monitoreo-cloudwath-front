import { Routes } from '@angular/router';

export const alertsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./alerts-list/alerts-list.component').then(m => m.AlertsListComponent),
    title: 'Metric Alerts List'
  }
];