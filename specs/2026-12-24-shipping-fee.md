# Spec: Shipping fee
Status: approved
Affected modules: src

## Problem and user
Shoppers see a cart total without shipping. The shop charges a flat fee and waives it for larger orders.

## Goals / Non-goals
- Goal: a pure function that callers add to the discounted total.
- Non-goal: carriers, weight, countries, UI, new dependencies.

## Acceptance criteria (EARS)
- [ ] AC-1 (P1, event): WHEN the discounted total is above 0 and below 5000 cents, the system shall return a shipping fee of 499 cents.
- [ ] AC-2 (P1, event): WHEN the discounted total is 5000 cents or more, the system shall return a shipping fee of 0.
- [ ] AC-3 (P1, event): WHEN the discounted total is 0, the system shall return a shipping fee of 0.
- [ ] AC-4 (P1, unwanted): IF the total is negative or not an integer, THEN the system shall throw a RangeError.
- [ ] AC-5 (P2, ubiquitous): The system shall have automated tests for AC-1 to AC-4 that run with `npm test`, using only Node built-ins.

## Open questions
None.
