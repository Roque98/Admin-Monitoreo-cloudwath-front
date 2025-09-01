import { Routes } from '@angular/router';

export const namespacesRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./namespaces-list/namespaces-list.component').then(m => m.NamespacesListComponent),
    title: 'AWS Namespaces List'
  }
];