import { Injectable, inject, signal, computed, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import {
  Auth,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  User,
} from '@angular/fire/auth';
import {
  Firestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from '@angular/fire/firestore';
import { AppUser, UserRole } from '../core/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  /** undefined = auth state not yet resolved (loading) */
  private readonly _user = signal<User | null | undefined>(undefined);
  private readonly _appUser = signal<AppUser | null>(null);

  readonly user = this._user.asReadonly();
  readonly appUser = this._appUser.asReadonly();
  readonly role = computed(() => this._appUser()?.role ?? null);
  readonly isLoading = computed(() => this._user() === undefined);
  readonly isAuthenticated = computed(
    () => this._user() !== null && this._user() !== undefined,
  );
  /** Admin only */
  readonly isAdmin = computed(() => this.role() === 'admin');
  /** Admin + Manager */
  readonly isManager = computed(
    () => this.role() === 'admin' || this.role() === 'manager',
  );
  /** All authenticated roles */
  readonly isSeller = computed(() => this.role() !== null);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    onAuthStateChanged(this.auth, async (user) => {
      this._user.set(user);
      if (user) {
        const appUser = await this.fetchAppUser(user.uid);
        this._appUser.set(appUser);
      } else {
        this._appUser.set(null);
      }
    });
  }

  private async fetchAppUser(uid: string): Promise<AppUser | null> {
    const snap = await getDoc(doc(this.firestore, `users/${uid}`));
    return snap.exists() ? (snap.data() as AppUser) : null;
  }

  async loginWithEmail(email: string, password: string): Promise<void> {
    const { user } = await signInWithEmailAndPassword(this.auth, email, password);
    await this.ensureUserDoc(user);
    await this.router.navigate(['/dashboard']);
  }

  async loginWithGoogle(): Promise<void> {
    const { user } = await signInWithPopup(this.auth, new GoogleAuthProvider());
    await this.ensureUserDoc(user);
    await this.router.navigate(['/dashboard']);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
    await this.router.navigate(['/login']);
  }

  /** Creates a Firestore user doc on first sign-in with default role 'seller'. */
  private async ensureUserDoc(user: User): Promise<void> {
    const ref = doc(this.firestore, `users/${user.uid}`);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const data: Omit<AppUser, 'createdAt'> & { createdAt: unknown } = {
        uid: user.uid,
        email: user.email ?? '',
        displayName: user.displayName ?? '',
        photoURL: user.photoURL ?? undefined,
        role: 'seller' as UserRole,
        createdAt: serverTimestamp(),
      };
      await setDoc(ref, data);
    }
  }
}
