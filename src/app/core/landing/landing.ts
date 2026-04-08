import { ChangeDetectionStrategy, Component, signal, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { AuthService } from '../../auth/auth';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, ButtonModule, TagModule],
  templateUrl: './landing.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Landing {
  readonly authService = inject(AuthService);
  readonly annual = signal(false);

  readonly dots = Array(40);

  readonly stats = [
    { value: '1,200+', label: 'Products tracked' },
    { value: 'DA 2.4M+', label: 'Revenue managed' },
    { value: '99.9%', label: 'Uptime' },
  ];

  readonly chartBars = [
    { h: 35, active: false },
    { h: 55, active: false },
    { h: 42, active: false },
    { h: 68, active: false },
    { h: 50, active: false },
    { h: 80, active: false },
    { h: 100, active: true },
  ];

  readonly steps = [
    {
      number: '01',
      title: 'Create your account',
      description: 'Sign up in seconds using your email or Google account. No credit card needed to get started.',
      color: 'text-primary',
      bg: 'bg-blue-50',
    },
    {
      number: '02',
      title: 'Add your products',
      description: 'Import or manually add your inventory. Set prices, categories, and stock thresholds.',
      color: 'text-violet-600',
      bg: 'bg-violet-50',
    },
    {
      number: '03',
      title: 'Start selling',
      description: 'Create invoices, track sales and manage your team — all from one clean dashboard.',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
  ];

  readonly features = [
    {
      title: 'Smart Inventory',
      description: 'Real-time stock tracking with low-stock alerts, categories, and powerful search.',
      iconPath: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
      iconBg: 'bg-blue-50',
      iconColor: 'text-primary',
      badge: 'Core',
      badgeBg: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Instant Invoicing',
      description: 'Generate professional invoices in seconds and track every payment in one place.',
      iconPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
      badge: 'Core',
      badgeBg: 'bg-violet-100 text-violet-700',
    },
    {
      title: 'Role-based Access',
      description: 'Admin, Manager, Seller — each user sees exactly what they need, nothing more.',
      iconPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      badge: 'Pro',
      badgeBg: 'bg-emerald-100 text-emerald-700',
    },
    {
      title: 'Client Directory',
      description: 'Keep a full record of every client with linked invoices and purchase history.',
      iconPath: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      badge: 'Core',
      badgeBg: 'bg-amber-100 text-amber-700',
    },
    {
      title: 'Live Dashboard',
      description: 'Revenue, expenses, top products and pending invoices — visualised the moment you log in.',
      iconPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-500',
      badge: 'Pro',
      badgeBg: 'bg-rose-100 text-rose-600',
    },
    {
      title: 'Secure & Cloud',
      description: 'Firebase-powered with Google sign-in, real-time sync and 99.9% uptime — your data is always safe.',
      iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-600',
      badge: 'All plans',
      badgeBg: 'bg-sky-100 text-sky-700',
    },
  ];

  readonly plans = [
    {
      name: 'Starter',
      description: 'Perfect for small shops getting organised.',
      monthlyPrice: 0,
      annualPrice: 0,
      cta: 'Get started free',
      ctaLink: '/login',
      highlight: false,
      features: [
        'Up to 100 products',
        'Up to 30 invoices / month',
        '1 user account',
        'Basic dashboard',
        'Email support',
      ],
      missing: ['Role-based access', 'Client directory', 'Priority support'],
    },
    {
      name: 'Pro',
      description: 'For growing businesses that need more power.',
      monthlyPrice: 2900,
      annualPrice: 24900,
      cta: 'Start free trial',
      ctaLink: '/login',
      highlight: true,
      badge: 'Most popular',
      features: [
        'Unlimited products',
        'Unlimited invoices',
        'Up to 5 users',
        'Role-based access',
        'Client directory',
        'Advanced dashboard',
        'Priority support',
      ],
      missing: ['Custom integrations'],
    },
    {
      name: 'Enterprise',
      description: 'Custom setup for large operations and chains.',
      monthlyPrice: null,
      annualPrice: null,
      cta: 'Contact us',
      ctaLink: '/login',
      highlight: false,
      features: [
        'Everything in Pro',
        'Unlimited users',
        'Custom integrations',
        'Dedicated support',
        'SLA guarantee',
        'On-boarding & training',
      ],
      missing: [],
    },
  ];

  readonly faqs = [
    {
      q: 'Is there a free plan?',
      a: 'Yes — the Starter plan is completely free with no time limit. You can manage up to 100 products and 30 invoices per month at no cost.',
    },
    {
      q: 'Can I switch plans later?',
      a: 'Absolutely. You can upgrade or downgrade at any time from your account settings. Changes take effect on your next billing cycle.',
    },
    {
      q: 'How does the annual billing discount work?',
      a: 'Choosing annual billing gives you roughly 28% off compared to monthly pricing. You pay once a year and we take care of the rest.',
    },
    {
      q: 'Is my data secure?',
      a: 'All data is stored on Google Firebase infrastructure with encryption at rest and in transit. We never share your data with third parties.',
    },
    {
      q: 'What roles are available?',
      a: 'AlMarket has three roles — Admin (full access), Manager (add/edit products and clients) and Seller (view inventory and create sales). The Admin assigns roles.',
    },
  ];

  readonly openFaq = signal<number | null>(null);

  toggleFaq(index: number): void {
    this.openFaq.update((v) => (v === index ? null : index));
  }

  readonly displayPrice = computed(() => (plan: { monthlyPrice: number | null; annualPrice: number | null }) => {
    if (plan.monthlyPrice === null) return 'Custom';
    if (plan.monthlyPrice === 0) return 'Free';
    return this.annual()
      ? `DA ${plan.annualPrice!.toLocaleString()}`
      : `DA ${plan.monthlyPrice!.toLocaleString()}`;
  });

  readonly pricePeriod = computed(() => (plan: { monthlyPrice: number | null }) => {
    if (plan.monthlyPrice === null || plan.monthlyPrice === 0) return '';
    return this.annual() ? '/ year' : '/ month';
  });
}
