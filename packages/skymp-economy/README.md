# skymp-economy

[Português](README.pt-BR.md) · MIT · ESM · Node.js ≥22.14

Move integer game credits between existing accounts. Choose one smallest unit per ledger. For a currency with two decimal places, a displayed price of 1.25 costs 125 units. Convert decimal strings at the application boundary and keep arithmetic integral.

Run `node --test` in this directory. Save the example beside `index.js` as `try.mjs` and run `node try.mjs`.

```js
import { createLedger, balanceOf, transfer } from './index.js'

const before = createLedger([{ id: 'guest', balance: 200 }, { id: 'club', balance: 0 }])
const after = transfer(before, { from: 'guest', to: 'club', amount: 125 })
console.log(balanceOf(after, 'guest'), balanceOf(after, 'club')) // 75 125
```

## Contract and failure handling

- `createLedger(accounts)` copies and freezes rows of `{ id, balance }`. Use only trusted starting balances or loaded records. Each balance is an integer from zero through `Number.MAX_SAFE_INTEGER`.
- `balanceOf(ledger, id)` returns the stored balance. Unknown accounts raise `RangeError('UNKNOWN_ACCOUNT')` so a missing record is distinguishable from an empty wallet.
- `transfer(ledger, { from, to, amount })` requires two distinct known accounts and a positive safe integer. It checks funds and destination headroom before staging either change. The old ledger stays intact if a transfer fails.

IDs start with an ASCII letter or digit, allow letters, digits and `_.:-`, and are case sensitive with a 64-character limit. Invalid IDs raise `TypeError`. Duplicate IDs, self-payments, fractional units, debt and arithmetic overflow raise `RangeError`.

Every successful transfer subtracts and adds the same amount. The total can exceed the safe integer range even if every account is individually valid. For auditing use `accounts.reduce((s, a) => s + BigInt(a.balance), 0n)`.

## Hosting

This is a pure in-memory calculation for a small set of accounts. It scans and copies the accounts once per transfer. Resolve the payer from the authenticated session and recipient and price from a trusted offer. In a storage transaction lock both accounts in stable ID order or compare both revisions, record an operation receipt and commit both balances together. A retry must check that receipt before charging. The module provides no durable transaction log, identity checks or distributed locks.

The integrated example runs from the repository root with `node examples/workshop/demo.js`.
