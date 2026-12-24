import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shippingFeeCents } from './shipping.js';

test('returns 499 when total is above 0 and below 5000', () => {
  assert.equal(shippingFeeCents(1), 499);
  assert.equal(shippingFeeCents(2500), 499);
  assert.equal(shippingFeeCents(4999), 499);
});

test('returns 0 when total is 5000 or more', () => {
  assert.equal(shippingFeeCents(5000), 0);
  assert.equal(shippingFeeCents(12000), 0);
});

test('returns 0 when total is 0', () => {
  assert.equal(shippingFeeCents(0), 0);
});

test('throws RangeError for negative total', () => {
  assert.throws(() => shippingFeeCents(-1), RangeError);
});

test('throws RangeError for non-integer total', () => {
  assert.throws(() => shippingFeeCents(49.5), RangeError);
  assert.throws(() => shippingFeeCents(NaN), RangeError);
  assert.throws(() => shippingFeeCents(Infinity), RangeError);
});
