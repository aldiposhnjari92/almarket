import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserRole } from '../core/models/user.model';
import { AuthService } from './auth';

/**
 * Factory that returns a guard allowing only the specified roles.
 * Must be used AFTER authGuard (assumes the user is already authenticated).
 *
 * Usage:
 *   canActivate: [authGuard, roleGuard(['admin', 'manager'])]
 */
export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const role = authService.role();

    if (role && allowedRoles.includes(role)) return true;

    // Redirect to dashboard if authenticated but wrong role.
    return router.createUrlTree(['/']);
  };
};
