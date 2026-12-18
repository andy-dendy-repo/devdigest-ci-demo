import { applyDiscount, subtotalCents } from './cart.js';

const items = [
  { sku: 'mug', unitPriceCents: 1200, quantity: 2 },
  { sku: 'tee', unitPriceCents: 2500, quantity: 1 },
];
console.log(`total: ${applyDiscount(subtotalCents(items), 10)} cents`);
