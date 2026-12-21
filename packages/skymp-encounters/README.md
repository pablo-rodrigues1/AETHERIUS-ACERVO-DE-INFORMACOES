# Encounter planning with a hard room budget

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Ruins lab](../../examples/ruins/README.md) · [MIT](LICENSE)

Find a legal roster without exceeding a room's point budget or spawn slots. Run `node --test` in this directory with Node.js 22.14+. Try the following example here as an ES module.

```js
import assert from 'node:assert/strict'
import { planEncounter } from './index.js'

const roster = [
  { id: 'tortoise', cost: 6, limit: 1, biomes: ['pond'] },
  { id: 'heron', cost: 5, limit: 2, biomes: ['pond', 'pier'] }
]
const plan = planEncounter(roster, { biome: 'pond', budget: 10, slots: 2 })
assert.deepEqual(plan.members, [{ id: 'heron', cost: 5, quantity: 2 }])
assert.equal(plan.left, 0)
assert.equal(plan.count, 2)
```

A greedy planner that first picks the tortoise spends six points and leaves four unused. Two herons fit exactly. `planEncounter` maximizes total spend, then minimizes the number of actors. For a remaining tie it keeps the first solution found while processing kinds in ascending identifier order, prior spends descending and quantities ascending. Reordering the input leaves results stable.

## Input and output limits

| Input | Limit |
|---|---|
| Catalog | 1–32 kinds with unique IDs |
| `id` and `biome` | Lowercase ASCII letter followed by up to 39 lowercase letters, digits or hyphens |
| `cost` / `limit` | 1–1,024 points per actor and 1–12 actors of that kind |
| `biomes` | 1–32 unique habitat keys per kind |
| Room | Integer `budget` 0–1,024 and `slots` 0–12 |

All point and actor counts are integers. Every row is validated before planning, including unavailable kinds. The result is a frozen record containing `biome`, `spent`, `left`, `count` and `members` grouped by `id` with unit `cost` and `quantity`. A valid request with no fit returns an empty plan. Define an explicit host policy for that room before unlocking rewards.

## Complexity and limits

For each kind, visit possible prior spending totals in descending order. Keeping the shortest roster per total is safe while all future limits depend only on slots and remaining points. There are at most `kinds × (budget + 1) × slots` candidate extensions. Each accepted change copies up to `slots` grouped entries. Use this in content preparation or at instance creation. Cache by catalog version and room profile. Boss requirements, pair bonuses, pathfinding and spawn locations require additional logic. See [room planning and delivery](../../12-gameplay-engineering/ruins.md).
