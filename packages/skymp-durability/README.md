# Tool instances and repairs

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Tests](index.test.js) · [MIT](LICENSE)

Track a specific tool across repeated use, partial repair and ownership transfer. The host holds the authoritative record. Run `node --test` from this directory on Node 22.14+. Run the example here as an ES module.

```js
import {createTool, wear, repairCost, repair, transferTool} from './index.js'

const rake = createTool('rake-9', 'mara', 12)
const used = wear(rake, 'mara', 0, 5)
console.log(repairCost(used, 2, 3)) // 6
const patched = repair(used, 'mara', 1, 2)
const gift = transferTool(patched, 'mara', 2, 'lee')
console.log(gift.condition, gift.owner, gift.revision) // 9 lee 3
```

| Call | Result |
|---|---|
| `createTool(serial, owner, maximum)` | Frozen record at full condition and revision zero |
| `wear(tool, owner, revision, units)` | Deduct exactly the requested amount, allowing zero condition |
| `repairCost(tool, units, rate)` | Quote a positive number of repair units in integer minor currency units |
| `repair(tool, owner, revision, units)` | Restore the exact quantity if it fits |
| `transferTool(tool, owner, revision, recipient)` | Preserve serial and condition while changing owner |

Use lowercase ASCII IDs of 1–48 characters, starting with a letter or digit, followed by letters, digits, hyphens or underscores. Every numeric field is a safe integer. The maximum and quantities must be positive. The price per unit can be zero. Quotes reject excessive quantities and overflowing multiplication. Each successful change returns a new record with the next revision. The original remains valid as historical data.

## Storage boundary

Enforce serial uniqueness in storage. Obtain ownership from the session, reload the current record and update on matching serial, owner and revision. A hold on an old instance cannot be discovered by a pure function called on that old instance. A mismatch against the current record yields `NOT_OWNER` or `STALE_REVISION`. Reject work on `INSUFFICIENT_CONDITION` and present a new quote after `EXCESS_REPAIR`. A quote neither pays the smith nor reserves funds. Combine payment, the new record and a request receipt in one transaction. The [quarry](../../examples/quarry/README.md) shows this coordination in memory.
