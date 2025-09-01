import { Routes } from '@angular/router';

export const assignmentsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assignments-list/assignments-list.component').then(m => m.AssignmentsListComponent),
    title: 'Config Assignments List'
  }
];