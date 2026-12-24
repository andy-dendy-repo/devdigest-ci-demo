# Shipping fee: implementation plan
Spec: specs/2026-12-24-shipping-fee.md · Spec status: approved · Plan status: approved

## Questions for the user
None. The spec settles all the behaviour. R1 and R2 below are only proposals.

## Recommendations
- R1. Put the function in a new module, `src/shipping.ts`, instead of adding it to `src/cart.ts`. Why: the cart module computes totals, and shipping is a separate rule that will likely grow (carriers and countries are non-goals now). Trade-off: one more file. Extending `cart.ts` (`src/cart.ts:7`, next to `applyDiscount`) also works and follows "prefer extending". Affects T1 and T2. **The plan below uses `src/shipping.ts`. If you reject R1, swap that path for `src/cart.ts` and put the tests in `src/cart.test.ts`.**
- R2. Show shipping in the demo output in `src/index.ts:7`. Why: the demo would then show the feature. Trade-off: it's outside the ACs. The spec only asks for a function that callers can use. Affects nothing until accepted. It would be an extra task after T2.
- R3. Tests compile into `dist/` with the app, so `dist/*.test.js` would ship with the build. That's acceptable for a demo app. The alternative is a separate `tsconfig.test.json`, which adds config for no AC. Not planned.

## Context
- The repo is very small: `src/cart.ts` (`subtotalCents` at line 3, `applyDiscount` at line 7, which already throws `RangeError` at line 8) and `src/index.ts` (the demo entry).
- `package.json` has only `build` (`tsc -p tsconfig.json`) and `start`. **There is no `test` script yet**, and AC-5 needs `npm test`.
- `tsconfig.json`: ESM with `module`/`moduleResolution` set to `NodeNext`, `strict`, `include: ["src"]`, `outDir: dist`. Relative imports therefore use the `.js` suffix (`src/index.ts:1`).
- `@types/node` ^22 and `typescript` ^5.7 are already devDependencies and installed. `node:test` and `node:assert/strict` are typed, so no new dependency is needed.
- CI (`.github/workflows/devdigest-review.yml`) only runs the DevDigest review on Node 22. It doesn't run build or test.
- `CLAUDE.md` names the check commands. There is no lint or layer-check config.

## Constraints
- Use only Node built-ins: `node:test` and `node:assert/strict` (spec non-goal: no new dependencies; AC-5).
- Amounts are integer cents, as in `src/cart.ts`.
- Relative imports use the `.js` suffix (NodeNext).
- Don't use `--experimental-strip-types`. It would require `.ts` import specifiers, which the project's `.js` convention breaks. The tests run on the compiled output instead.
- The onion and frontend skills don't apply here. This is a flat library with no layers and no UI, so every task's skills are `none`.

## Tasks
- [ ] T1 Shipping fee function → AC-1, AC-2, AC-3, AC-4 → `src/shipping.test.ts` › shippingFeeCents suite
- [ ] T2 `npm test` script on Node built-ins → AC-5 → `npm test` runs the T1 suite
- [ ] T3 Verify (plan-verifier) → all ACs

### T1. Shipping fee function [TDD] → AC-1, AC-2, AC-3, AC-4
- Files: create `src/shipping.ts` and `src/shipping.test.ts`.
- Change: export `SHIPPING_FEE_CENTS = 499`, `FREE_SHIPPING_THRESHOLD_CENTS = 5000` and `shippingFeeCents(discountedTotalCents: number): number`.
  - It throws `RangeError` when `!Number.isInteger(x) || x < 0`. This covers NaN, Infinity and fractions.
  - It returns 0 for 0, 0 for any value of 5000 or more, and 499 otherwise.
  - The `RangeError` follows the existing pattern at `src/cart.ts:8`.
- Write the tests first. Import with `import { test } from 'node:test'`, `import assert from 'node:assert/strict'` and `from './shipping.js'`.
- Skills: none
- Tests (`src/shipping.test.ts`):
  - › "returns 499 when total is above 0 and below 5000" covers 1, 2500 and 4999 (AC-1).
  - › "returns 0 when total is 5000 or more" covers 5000 and 12000 (AC-2).
  - › "returns 0 when total is 0" (AC-3).
  - › "throws RangeError for negative total" covers -1 (AC-4).
  - › "throws RangeError for non-integer total" covers 49.5, NaN and Infinity (AC-4).
- Done when:
  - All five tests exist and use only `node:` imports.
  - The boundary values 4999 and 5000 are asserted explicitly.
  - `npx tsc --noEmit -p tsconfig.json` passes, so strict mode type-checks the test file too.

### T2. `npm test` script on Node built-ins → AC-5
- Files: modify `package.json` (the `scripts` block only).
- Change: add `"test": "tsc -p tsconfig.json && node --test \"dist/**/*.test.js\""`. The glob is quoted so Node 22 expands it, not the shell. Leave `build` and `start` as they are.
- Skills: none
- Tests: `npm test` › reports the 5 shipping tests, 0 failures.
- Done when:
  - `npm test` exits 0 and its output lists the T1 test names.
  - `package.json` gains no new dependencies.

### T3. Verify (plan-verifier) → all ACs
- Files: none (read-only).
- Change: `sdd-engineering:plan-verifier` checks every *Done when* in T1 and T2, and AC-1 to AC-5, against the code and the command output.
- Skills: none
- Tests: `npx tsc --noEmit -p tsconfig.json`, `npm test`.
- Done when: every AC is reported as Met with evidence.

## Traceability matrix
| AC | Priority | Tasks | Tests |
|---|---|---|---|
| AC-1 | P1 | T1, T3 | shipping.test.ts › returns 499 when total is above 0 and below 5000 |
| AC-2 | P1 | T1, T3 | shipping.test.ts › returns 0 when total is 5000 or more |
| AC-3 | P1 | T1, T3 | shipping.test.ts › returns 0 when total is 0 |
| AC-4 | P1 | T1, T3 | shipping.test.ts › throws RangeError for negative total; throws RangeError for non-integer total |
| AC-5 | P2 | T2, T3 | `npm test` runs all of the above with `node:test` only |

## Verification
1. `npx tsc --noEmit -p tsconfig.json`
2. `npm test`

## Out of scope
- Carriers, weight, countries, UI and new dependencies (spec non-goals).
- Adding shipping to `src/index.ts` (R2, pending).
- Adding build or test steps to CI.

## Architecture review hotspots
- `src/shipping.ts` must stay pure: no I/O, no `process.env`, no imports.
- The test file imports only `node:` modules and `./shipping.js`.

## Risks & open questions
- **Glob support in `node --test`.** It needs Node 21 or later. The CI uses Node 22, but I couldn't check the local Node version because the guard hook blocked `node --version`. If the local Node is older than 21, use `node --test dist/shipping.test.js` instead.
- **Stale compiled tests.** `dist/` isn't cleaned before a run, so a deleted test could still run from an old build. This is low risk for now.
