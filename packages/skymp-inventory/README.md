# skymp-inventory

[Português](README.pt-BR.md) · MIT · ESM · Node.js ≥22.14

Exchange stackable items in a fixed-capacity bag. Capacity counts **units**. Two rolls of paper consume two units, even if the UI draws one icon. The module has no runtime dependencies or game bindings.

From this directory run `node --test`. Save the following as `try.mjs` beside `index.js` and run `node try.mjs`.

```js
import { createInventory, exchange, countItem } from './index.js'

const bag = createInventory(2, [{ item: 'paper', quantity: 2 }])
const next = exchange(bag, {
  take: [{ item: 'paper', quantity: 2 }],
  give: [{ item: 'envelope', quantity: 1 }]
})
console.log(countItem(next, 'envelope'), countItem(bag, 'paper')) // 1 2
```

## Contract

| Function | Result |
| --- | --- |
| `createInventory(capacity, items = [])` | Validated immutable snapshot. Use the same constructor when loading a save. |
| `countItem(inventory, item)` | Quantity of a valid key, zero if absent. |
| `exchange(inventory, { take, give })` | A new snapshot or an exception. Each omitted list is empty. |

Keys contain 1–64 ASCII letters, digits or `_.:-`, beginning with a letter or digit. Matching is case sensitive. Capacities and quantities are positive safe integers. Each list must contain at most one row per key. An item may appear on both sides of an exchange.

The function validates the original bag, subtracts **all** costs, then credits the outputs and checks final capacity. Trying to consume a missing tool and return it in the same request fails with `INSUFFICIENT_ITEMS`. Zero balances disappear. A malformed key raises `TypeError`. Ambiguous stacks, arithmetic overflow, a shortfall or excess capacity raise `RangeError`. Discard the attempted result and keep the previous state on any error.

## Integration boundary

Resolve canonical item identifiers and quantities on the server. Keep instance properties such as durability and enchantments in a separate model. A key here describes an interchangeable unit. Never merge unique instances into one row. Persist the snapshot conditionally on the actor's revision before sending inventory changes to the client. Retrying the same exchange against a newer snapshot can charge twice.

Each operation scans the input lists. For a large economy, partition snapshots by owner and container. Run the four-module example from the repository root with `node examples/workshop/demo.js`.
