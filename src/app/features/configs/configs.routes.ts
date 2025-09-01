import { Routes } from '@angular/router';

export const configsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./configs-list/configs-list.component').then(m => m.ConfigsListComponent),
    title: 'Metric Configurations List'
  }
];