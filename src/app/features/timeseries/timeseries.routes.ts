import { Routes } from '@angular/router';

export const timeseriesRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./timeseries-explorer/timeseries-explorer.component').then(m => m.TimeseriesExplorerComponent),
    title: 'Time Series Explorer'
  }
];