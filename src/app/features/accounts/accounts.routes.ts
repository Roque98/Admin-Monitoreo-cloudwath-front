import { Routes } from '@angular/router';

export const accountsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./accounts-list/accounts-list.component').then(m => m.AccountsListComponent),
    title: 'AWS Accounts List'
  },
  {
    path: 'create',
    loadComponent: () => import('./account-form/account-form.component').then(m => m.AccountFormComponent),
    title: 'Create AWS Account'
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./account-form/account-form.component').then(m => m.AccountFormComponent),
    title: 'Edit AWS Account'
  }
];