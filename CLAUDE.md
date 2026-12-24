# devdigest-ci-demo

Tiny TypeScript cart library. ESM (`NodeNext`): relative imports end in `.js`. Amounts are integer cents.

## Checks
- Type check: `npx tsc --noEmit -p tsconfig.json`
- Tests: `npm test`, once the script exists (`node:test`, no test framework)

Run each check as one plain command, without `;`, `&&` or `echo $?`: the tool already reports a failing exit
code, and unattended runs allow only the plain commands.
