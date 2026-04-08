import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, authState } from '@angular/fire/auth';
import { map, first } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const platformId = inject(PLATFORM_ID);

  // SSR: return false so the server never renders protected HTML.
  // The client will run this guard again after hydration with real auth state.
  if (!isPlatformBrowser(platformId)) return false;

  const router = inject(Router);

  return authState(inject(Auth)).pipe(
    first(),
    map((user) => (user ? true : router.createUrlTree(['/login']))),
  );
};
