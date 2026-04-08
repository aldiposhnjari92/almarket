import { Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';
import { roleGuard } from './auth/role-guard';

export const routes: Routes = [
  // ── Public routes (no shell, no auth) ─────────────────────────────────────
  {
    path: '',
    loadComponent: () => import('./core/landing/landing').then((m) => m.Landing),
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then((m) => m.Login),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./auth/forgot-password/forgot-password').then((m) => m.ForgotPassword),
  },

  // ── Authenticated area — wrapped by the shell layout ──────────────────────
  {
    path: '',
    loadComponent: () => import('./core/shell/shell').then((m) => m.Shell),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./components/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'inventory',
        loadComponent: () =>
          import('./components/inventory/inventory').then((m) => m.Inventory),
      },
      {
        path: 'invoice',
        loadComponent: () => import('./components/invoice/invoice').then((m) => m.Invoice),
      },
      // Static segment must come BEFORE the dynamic :id segment
      {
        path: 'invoice/create',
        loadComponent: () =>
          import('./components/invoice/create/create').then((m) => m.Create),
      },
      {
        path: 'invoice/:id',
        loadComponent: () =>
          import('./components/invoice/detail/detail').then((m) => m.Detail),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./components/profile/profile').then((m) => m.Profile),
      },
      {
        path: 'admin',
        canActivate: [roleGuard(['admin'])],
        loadChildren: () => import('./admin/admin.routes').then((m) => m.adminRoutes),
      },
    ],
  },

  // ── 404 ───────────────────────────────────────────────────────────────────
  {
    path: '**',
    loadComponent: () =>
      import('./core/not-found-page/not-found-page').then((m) => m.NotFoundPage),
  },
];
