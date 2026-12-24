export const SHIPPING_FEE_CENTS = 499;
export const FREE_SHIPPING_THRESHOLD_CENTS = 5000;

export function shippingFeeCents(discountedTotalCents: number): number {
  if (!Number.isInteger(discountedTotalCents) || discountedTotalCents < 0) {
    throw new RangeError('total must be a non-negative integer number of cents');
  }
  if (discountedTotalCents === 0 || discountedTotalCents >= FREE_SHIPPING_THRESHOLD_CENTS) return 0;
  return SHIPPING_FEE_CENTS;
}
