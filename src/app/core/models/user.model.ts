export type UserRole = 'admin' | 'manager' | 'seller';

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  createdAt: unknown; // Firestore ServerTimestamp
}
