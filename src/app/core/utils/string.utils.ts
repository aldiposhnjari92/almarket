/**
 * Returns the user's initials from a display name (up to 2 chars).
 * @example getInitials('Aldi Bensalem') // 'AB'
 * @example getInitials('Aldi')          // 'AL'
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

/**
 * Truncates a string to `maxLength` and appends an ellipsis if needed.
 * @example truncate('Hello world', 5) // 'Hello…'
 */
export function truncate(text: string, maxLength: number): string {
  return text.length > maxLength ? text.slice(0, maxLength) + '…' : text;
}

/**
 * Converts a string to a URL-friendly slug.
 * @example slugify('Product Name!') // 'product-name'
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/**
 * Case-insensitive substring search — useful for filtering lists in components.
 */
export function matchesSearch(text: string, query: string): boolean {
  return text.toLowerCase().includes(query.toLowerCase().trim());
}
