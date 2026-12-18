export interface LineItem { sku: string; unitPriceCents: number; quantity: number }

export function subtotalCents(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
}

export function applyDiscount(totalCents: number, percent: number): number {
  if (percent < 0 || percent > 100) throw new RangeError('percent must be 0..100');
  return Math.round(totalCents * (1 - percent / 100));
}
