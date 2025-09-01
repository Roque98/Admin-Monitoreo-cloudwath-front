import { Routes } from '@angular/router';
import { EcommerceComponent } from './pages/dashboard/ecommerce/ecommerce.component';
import { NotFoundComponent } from './pages/other-page/not-found/not-found.component';
import { AppLayoutComponent } from './shared/layout/app-layout/app-layout.component';
import { SignInComponent } from './pages/auth-pages/sign-in/sign-in.component';
import { SignUpComponent } from './pages/auth-pages/sign-up/sign-up.component';

export const routes: Routes = [
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: '/dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
        title: 'Dashboard | CloudWatch Monitor Admin'
      },
      {
        path: 'accounts',
        loadChildren: () => import('./features/accounts/accounts.routes').then(m => m.accountsRoutes),
        title: 'AWS Accounts | CloudWatch Monitor Admin'
      },
      {
        path: 'programmatic-users',
        loadChildren: () => import('./features/programmatic-users/programmatic-users.routes').then(m => m.programmaticUsersRoutes),
        title: 'Programmatic Users | CloudWatch Monitor Admin'
      },
      {
        path: 'namespaces',
        loadChildren: () => import('./features/namespaces/namespaces.routes').then(m => m.namespacesRoutes),
        title: 'AWS Namespaces | CloudWatch Monitor Admin'
      },
      {
        path: 'metrics',
        loadChildren: () => import('./features/metrics/metrics.routes').then(m => m.metricsRoutes),
        title: 'CloudWatch Metrics | CloudWatch Monitor Admin'
      },
      {
        path: 'configs',
        loadChildren: () => import('./features/configs/configs.routes').then(m => m.configsRoutes),
        title: 'Metric Configurations | CloudWatch Monitor Admin'
      },
      {
        path: 'assignments',
        loadChildren: () => import('./features/assignments/assignments.routes').then(m => m.assignmentsRoutes),
        title: 'Config Assignments | CloudWatch Monitor Admin'
      },
      {
        path: 'alerts',
        loadChildren: () => import('./features/alerts/alerts.routes').then(m => m.alertsRoutes),
        title: 'Metric Alerts | CloudWatch Monitor Admin'
      },
      {
        path: 'timeseries',
        loadChildren: () => import('./features/timeseries/timeseries.routes').then(m => m.timeseriesRoutes),
        title: 'Time Series Explorer | CloudWatch Monitor Admin'
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/settings/settings.component').then(m => m.SettingsComponent),
        title: 'Settings | CloudWatch Monitor Admin'
      },
      // Keep original dashboard for reference
      {
        path: 'original-dashboard',
        component: EcommerceComponent,
        title: 'Original Dashboard | TailAdmin Template'
      }
    ]
  },
  // Auth pages
  {
    path: 'signin',
    component: SignInComponent,
    title: 'Sign In | CloudWatch Monitor Admin'
  },
  {
    path: 'signup',
    component: SignUpComponent,
    title: 'Sign Up | CloudWatch Monitor Admin'
  },
  // Error pages
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Not Found | CloudWatch Monitor Admin'
  }
];
