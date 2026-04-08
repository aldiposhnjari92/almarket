/**
 * Formats a number as a currency string.
 * Defaults to DZD (Algerian Dinar) with no decimal places since it's a whole-unit currency,
 * but accepts any ISO 4217 currency code and locale.
 *
 * @example
 * formatCurrency(15000)          // '15 000,00 DZD'
 * formatCurrency(15000, 'USD', 'en-US')  // '$15,000.00'
 */
export function formatCurrency(
  amount: number,
  currency = 'DZD',
  locale = 'fr-DZ',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Rounds a number to the given decimal places (default 2).
 * Avoids floating-point drift (e.g. 1.005 → 1.01).
 */
export function roundAmount(value: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/**
 * Calculates the total from an array of line items.
 * Each item must have `quantity` and `unitPrice`.
 */
export function calcLineTotal(quantity: number, unitPrice: number): number {
  return roundAmount(quantity * unitPrice);
}

/**
 * Calculates the tax amount from a subtotal and a tax rate (0–100).
 * @example calcTax(10000, 19) → 1900
 */
export function calcTax(subtotal: number, taxRate: number): number {
  return roundAmount(subtotal * (taxRate / 100));
}

/**
 * Calculates the grand total: subtotal + tax − discount.
 */
export function calcGrandTotal(
  subtotal: number,
  taxRate: number,
  discount = 0,
): number {
  return roundAmount(subtotal + calcTax(subtotal, taxRate) - discount);
}
