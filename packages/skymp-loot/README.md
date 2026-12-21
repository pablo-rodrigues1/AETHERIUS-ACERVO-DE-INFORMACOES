# Weighted reward bundles

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Ruins lab](../../examples/ruins/README.md) · [MIT](LICENSE)

Draw one immutable bundle per call and calculate expected quantities without running a simulation. No external dependencies. Run `node --test` with Node.js 22.14+ in this directory. Try this code as an ES module here.

```js
import assert from 'node:assert/strict'
import { compileLoot, drawLoot, describeLoot } from './index.js'

const table = compileLoot([
  { id: 'empty', weight: 2, give: [] },
  { id: 'pair', weight: 3, give: [{ item: 'pearl', quantity: 2 }] }
])
assert.deepEqual(describeLoot(table), [{ item: 'pearl', chance: 3 / 5, mean: 6 / 5 }])
assert.equal(drawLoot(table, () => 1).id, 'empty')
assert.equal(drawLoot(table, upper => upper - 1).id, 'pair')
```

## Contract

| Call | Result |
|---|---|
| `compileLoot(rows)` | Frozen table with `entries` and total `tickets`. Copies the input and builds exclusive upper bounds once. |
| `drawLoot(table, pick)` | Calls the supplied picker once with the total. Binary search returns the outcome containing that integer ticket. |
| `describeLoot(table)` | Frozen records in order of first appearance. `chance` is the probability of receiving any units of that item. `mean` includes zero draws. |

A table holds 1–256 outcomes. Each row needs a unique `id`, integer `weight` from 1 to 1,000,000 and `give` with 0–32 distinct stacks. A stack contains an `item` and an integer `quantity` from 1 to 1,000,000. Keys begin with an ASCII letter or digit and allow letters, digits, underscores, periods, colons and hyphens up to 64 characters. An empty bundle consumes tickets like any other outcome. Distinct outcomes can grant the same item.

## Integration

The picker receives `upperExclusive` and must return one integer from zero through `upperExclusive - 1`. For the table above tickets 0 and 1 are empty, and tickets 2–4 grant two pearls. Uniform tickets give each outcome its share of total weight. A real host supplies its own trusted picker. Never let an incoming game message choose the ticket. The callbacks above are boundary tests.

Keep the compiled object inside the process. JSON serialization loses the internal index. Save raw versioned rows and recompile them on load. A malformed table, forged handle or out-of-range ticket throws before a result is issued. Cache the result against a claim key before a capacity check so reconnecting cannot change the reward. See the [delivery walkthrough](../../12-gameplay-engineering/ruins.md).
