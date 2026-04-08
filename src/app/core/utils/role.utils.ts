import { UserRole } from '../models/user.model';

const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Admin',
  manager: 'Manager',
  seller: 'Seller',
};

/** Human-readable label for a role. */
export function getRoleLabel(role: UserRole): string {
  return ROLE_LABELS[role];
}

/** Ordered list of all roles (used in dropdowns). */
export const ALL_ROLES: UserRole[] = ['admin', 'manager', 'seller'];

/**
 * Returns true if `userRole` has at least the permissions of `requiredRole`.
 * Hierarchy: admin > manager > seller.
 */
const ROLE_RANK: Record<UserRole, number> = { admin: 3, manager: 2, seller: 1 };

export function hasMinRole(userRole: UserRole | null, requiredRole: UserRole): boolean {
  if (!userRole) return false;
  return ROLE_RANK[userRole] >= ROLE_RANK[requiredRole];
}
