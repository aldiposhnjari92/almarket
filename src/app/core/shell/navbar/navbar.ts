import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/auth';
import { getRoleLabel } from '../../utils/role.utils';
import { getInitials } from '../../utils/string.utils';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
})
export class Navbar {
  private readonly authService = inject(AuthService);

  readonly sidebarOpen = input<boolean>(false);
  readonly sidebarToggle = output<void>();

  readonly displayName = computed(() => this.authService.appUser()?.displayName || 'User');
  readonly initials = computed(() => getInitials(this.displayName()));
  readonly photoURL = computed(() => {
    // Try Firestore first, fall back to Firebase user
    return this.authService.appUser()?.photoURL || this.authService.user()?.photoURL || undefined;
  });

  readonly roleLabel = computed(() => {
    const role = this.authService.role();
    return role ? getRoleLabel(role) : '';
  });

  readonly roleBadgeClass = computed(() => {
    switch (this.authService.role()) {
      case 'admin':
        return 'bg-blue-100 text-blue-700';
      case 'manager':
        return 'bg-violet-100 text-violet-700';
      default:
        return 'bg-emerald-100 text-emerald-700';
    }
  });

  logout(): void {
    this.authService.logout();
  }
}
