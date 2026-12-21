# Resource nodes with timed reservations

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Tests](index.test.js) · [MIT](LICENSE)

Reserve one unit before a gathering animation starts. An idle worker cannot keep that unit forever. This library accepts an integer clock supplied by the host and returns immutable snapshots. Run `node --test` here on Node 22.14+. Run the example from this directory as an ES module.

```js
import {createNode, reserve, harvest, advanceNode} from './index.js'
const rules = {capacity: 5, slots: 2, quota: 2, cycleMs: 30000,
  workMs: 400, graceMs: 200, cooldownMs: 500}
const initial = createNode(rules)
const a = reserve(initial, 'lee', 100)
const b = reserve(a.node, 'mia', 100)
const next = harvest(b.node, 'lee', a.ticket.id, 500)
console.log(next.stock, next.tickets.length) // 4 1
console.log(advanceNode(next, 700).tickets.length) // 0
```

## Rules

Use all seven fields. Safe integers only, positive except that zero disables the cooldown. Require `slots ≤ capacity`, `quota ≤ capacity` and `workMs < cycleMs`.

| Field | Effect |
|---|---|
| `capacity` | Stock immediately after a reset |
| `slots` | Concurrent tickets, one per actor |
| `quota` | Maximum completed units per actor per cycle |
| `cycleMs` | Fixed time between resets, anchored to the start argument |
| `workMs` | Delay before collection opens |
| `graceMs` | Collection window after work, clipped to cycle end |
| `cooldownMs` | Delay after a successful collection, preserved across resets |

## Calls

- `createNode(rules, start = 0)` sets the first deadline. `advanceNode(node, now)` expires tickets and cooldowns, replenishes and clears quotas on the next cycle. It skips empty cycles in one step. Never pass an earlier time.
- `reserve(node, actor, now)` returns `{node, ticket}`. At most `stock - tickets.length` units are free. Identifiers use 1–48 lowercase ASCII letters, digits, hyphens or underscores, starting with a letter or digit.
- `harvest(node, actor, ticketId, now)` consumes a single reservation, only when `readyAt ≤ now < expiresAt`. `cancel(node, actor, ticketId, now)` releases it. Both return a new node. Each successful reservation increments the sequence, even if subsequently cancelled.

An unknown or expired receipt gives `UNKNOWN_TICKET`. A duplicate reservation gives `ALREADY_RESERVED`. A new request too close to reset gives `WINDOW_CLOSING`. A failed call leaves the original snapshot untouched. Advance the clock separately to retain expiration on failure.

## Limits

For small nodes in one process. Each transition scans arrays of active reservations, per-cycle use and unexpired cooldowns. Only snapshots issued by this module instance are accepted. Keep one current reference per node and serialize writes. A stale snapshot can still produce a divergent result. For persistent play, replay accepted commands from a trusted checkpoint with the same time origin, or model the transitions directly in a transaction. Bind each ticket to its node and session at the adapter. See the [quarry exercise](../../12-gameplay-engineering/quarry.md).
