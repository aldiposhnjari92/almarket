/**
 * Generates a sequential invoice number in the format INV-YYYYMM-XXXX.
 * @example generateInvoiceNumber(42) // 'INV-202604-0042'
 */
export function generateInvoiceNumber(sequence: number, date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const seq = String(sequence).padStart(4, '0');
  return `INV-${year}${month}-${seq}`;
}

/**
 * Invoice status and its display metadata.
 */
export type InvoiceStatus = 'draft' | 'pending' | 'paid' | 'overdue' | 'cancelled';

interface StatusMeta {
  label: string;
  /** Tailwind CSS classes for a badge */
  classes: string;
}

const STATUS_META: Record<InvoiceStatus, StatusMeta> = {
  draft: { label: 'Draft', classes: 'bg-surface-200 text-surface-700' },
  pending: { label: 'Pending', classes: 'bg-yellow-100 text-yellow-800' },
  paid: { label: 'Paid', classes: 'bg-green-100 text-green-800' },
  overdue: { label: 'Overdue', classes: 'bg-red-100 text-red-800' },
  cancelled: { label: 'Cancelled', classes: 'bg-surface-100 text-surface-500 line-through' },
};

export function getStatusMeta(status: InvoiceStatus): StatusMeta {
  return STATUS_META[status];
}
