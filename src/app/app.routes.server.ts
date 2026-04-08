import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Public pages — pre-rendered at build time (fast, cacheable)
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'login', renderMode: RenderMode.Prerender },
  { path: 'forgot-password', renderMode: RenderMode.Prerender },

  // Authenticated routes — client-side rendered only
  // authGuard returns false on SSR, so we render these on the client after hydration
  { path: 'dashboard', renderMode: RenderMode.Client },
  { path: 'inventory', renderMode: RenderMode.Client },
  { path: 'invoice/**', renderMode: RenderMode.Client },
  { path: 'profile', renderMode: RenderMode.Client },
  { path: 'admin/**', renderMode: RenderMode.Client },

  // Catch-all 404
  { path: '**', renderMode: RenderMode.Server },
];
