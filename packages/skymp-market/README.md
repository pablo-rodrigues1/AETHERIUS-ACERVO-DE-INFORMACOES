# SQLite consignment market

[Português](README.pt-BR.md) · MIT · Node 22.14+ · [Types](index.d.ts) · [Tests](market.test.js)

Listing ink leaves it in the seller's bag. The computed `reserved` field tells you how much is committed. A fill moves goods and credits in one transaction. Cancelling releases the remainder.

## First purchase

Run this as an ES module at the repository root. For persistence, replace `:memory:` with a fresh local database path dedicated to the lab. Pass only that path on subsequent opens. The synchronous API uses `node:sqlite`.

```js
import { openMarket } from './packages/skymp-market/index.js'
const m = openMarket(':memory:', [
  { actor: 'ara', credits: 0, capacity: 3, goods: [{ sku: 'ink', qty: 3 }] },
  { actor: 'lia', credits: 9, capacity: 2, goods: [] }
])
try {
  const lot = m.execute('ara', { kind: 'list', request: 'fog', sku: 'ink', qty: 3, unit: 4 })
  const order = { kind: 'buy', request: 'hull', listing: lot.listing, revision: 1, qty: 2 }
  console.log(m.execute('lia', order).total)    // 8
  console.log(m.execute('lia', order).replay)   // true
  m.execute('ara', { kind: 'cancel', request: 'end', listing: lot.listing, revision: 2 })
  console.log(m.read('ara').goods)              // [{ sku: 'ink', qty: 1, reserved: 0 }]
} finally {
  m.close()
}
```

## Attach a host

- The server identifies the actor and chooses the file. Pass plain JSON values to `execute`. Keys are at most 48 characters, start with a lowercase letter and contain lowercase ASCII letters, digits, hyphens and underscores.
- `listings()` returns open lots. Buyers supply a revision and quantity. The lot sets the price. Each lot holds at most 10,000 units at up to 100,000 credits each. Bag capacity counts units across products.
- On `STALE`, refresh the lot and ask the buyer to confirm. After a lost response, repeat the original command. Prior success returns the historical receipt with `replay: true`. Reusing that key for different work raises `REQUEST_CONFLICT`. Failures leave the key unused.
- `pending(50)` returns up to 50 events, adjustable from 1 to 200. Call `acknowledge(id)` after the consumer commits to storage. Keep these methods private to the delivery process.

Run `node --test packages/skymp-market/market.test.js` from the root. This package assumes a single local file, fixed initial accounts and permanent receipts. Keep synchronous I/O off the game update loop. External inventories require a separate adapter.
