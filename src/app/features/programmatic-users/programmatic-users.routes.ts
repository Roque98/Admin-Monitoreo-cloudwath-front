import { Routes } from '@angular/router';

export const programmaticUsersRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./programmatic-users-list/programmatic-users-list.component').then(m => m.ProgrammaticUsersListComponent),
    title: 'Programmatic Users List'
  }
];