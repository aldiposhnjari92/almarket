import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/auth';
import { UserRole } from '../../models/user.model';
import { hasMinRole } from '../../utils/role.utils';

interface NavItem {
  label: string;
  link: string[];
  exact: boolean;
  minRole: UserRole;
  svgPath: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    link: ['/dashboard'],
    exact: true,
    minRole: 'seller',
    svgPath:
      'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
  {
    label: 'Inventory',
    link: ['/inventory'],
    exact: false,
    minRole: 'seller',
    svgPath: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
  },
  {
    label: 'Invoices',
    link: ['/invoice'],
    exact: false,
    minRole: 'seller',
    svgPath:
      'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  },
  {
    label: 'Users',
    link: ['/admin'],
    exact: false,
    minRole: 'admin',
    svgPath:
      'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  },
];

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
})
export class Sidebar {
  private readonly authService = inject(AuthService);

  readonly open = input<boolean>(false);
  readonly close = output<void>();

  readonly navItems = computed(() =>
    NAV_ITEMS.filter((item) => hasMinRole(this.authService.role(), item.minRole)),
  );
}
