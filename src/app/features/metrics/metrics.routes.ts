import { Routes } from '@angular/router';

export const metricsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./metrics-list/metrics-list.component').then(m => m.MetricsListComponent),
    title: 'CloudWatch Metrics List'
  }
];