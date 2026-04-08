import { Timestamp } from '@angular/fire/firestore';

/**
 * Converts a Firestore Timestamp, Date, or epoch ms number to a JS Date.
 * Returns null for null/undefined inputs.
 */
export function toDate(value: Timestamp | Date | number | null | undefined): Date | null {
  if (value == null) return null;
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  return new Date(value);
}

/**
 * Formats a date for display using Intl.DateTimeFormat.
 * @example formatDate(new Date(), 'short') // '08/04/2026'
 */
export function formatDate(
  value: Timestamp | Date | number | null | undefined,
  style: 'short' | 'medium' | 'long' = 'medium',
  locale = 'fr-DZ',
): string {
  const date = toDate(value);
  if (!date) return '—';

  const options: Intl.DateTimeFormatOptions =
    style === 'short'
      ? { day: '2-digit', month: '2-digit', year: 'numeric' }
      : style === 'medium'
        ? { day: '2-digit', month: 'short', year: 'numeric' }
        : { day: '2-digit', month: 'long', year: 'numeric' };

  return new Intl.DateTimeFormat(locale, options).format(date);
}

/**
 * Returns a Firestore-ready ISO date string (YYYY-MM-DD) from a Date.
 */
export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Returns true if the given date is in the past (before today at midnight).
 */
export function isPastDate(value: Timestamp | Date | number | null | undefined): boolean {
  const date = toDate(value);
  if (!date) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

/**
 * Returns a human-readable relative label like "Today", "Yesterday", or the formatted date.
 */
export function relativeDate(
  value: Timestamp | Date | number | null | undefined,
  locale = 'fr-DZ',
): string {
  const date = toDate(value);
  if (!date) return '—';

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);

  const diffDays = Math.round((target.getTime() - today.getTime()) / 86_400_000);

  if (diffDays === 0) return 'Today';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays === 1) return 'Tomorrow';

  return formatDate(date, 'medium', locale);
}
