import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';
import { DividerModule } from 'primeng/divider';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    MessageModule,
    DividerModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly year = new Date().getFullYear();

  readonly decorDots = Array(25);
  readonly chartBars = [
    { height: 40, highlight: false },
    { height: 65, highlight: false },
    { height: 50, highlight: false },
    { height: 80, highlight: false },
    { height: 55, highlight: false },
    { height: 90, highlight: true },
    { height: 70, highlight: false },
    { height: 45, highlight: false },
    { height: 75, highlight: false },
    { height: 60, highlight: false },
  ];

  readonly form = this.fb.group({
    email: this.fb.control('', [Validators.required, Validators.email]),
    password: this.fb.control('', [Validators.required, Validators.minLength(6)]),
  });

  get emailControl() {
    return this.form.controls.email;
  }

  get passwordControl() {
    return this.form.controls.password;
  }

  async loginWithEmail(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    try {
      const { email, password } = this.form.getRawValue();
      await this.authService.loginWithEmail(email, password);
    } catch (err) {
      this.error.set(this.mapError(err));
      this.loading.set(false);
    }
  }

  async loginWithGoogle(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      await this.authService.loginWithGoogle();
    } catch (err) {
      this.error.set(this.mapError(err));
      this.loading.set(false);
    }
  }

  private mapError(err: unknown): string {
    const code = (err as { code?: string }).code;
    // Always log the raw code in dev so it's visible in the console
    console.error('[Auth error]', code, err);
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Invalid email or password.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later.';
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return 'Sign-in was cancelled.';
      case 'auth/popup-blocked':
        return 'Popup was blocked by the browser. Please allow popups for this site.';
      case 'auth/operation-not-allowed':
        return 'Google sign-in is not enabled. Please enable it in the Firebase Console under Authentication → Sign-in methods.';
      case 'auth/unauthorized-domain':
        return 'This domain is not authorised for sign-in. Add it to Firebase Console → Authentication → Settings → Authorised domains.';
      case 'auth/network-request-failed':
        return 'A network error occurred. Check your connection and try again.';
      case 'auth/user-disabled':
        return 'This account has been disabled. Contact support.';
      case 'auth/account-exists-with-different-credential':
        return 'An account already exists with the same email using a different sign-in method.';
      default:
        return `Sign-in failed (${code ?? 'unknown'}). Check the browser console for details.`;
    }
  }
}
