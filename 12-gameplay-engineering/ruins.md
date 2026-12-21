# Design a dungeon with auditable payouts

[Português](ruins.pt-BR.md) · [Run the lab](../examples/ruins/README.md) · [Workshop economy](README.md) · [Cooperative combat](systems.md)

The Glasshouse Ruins pose two independent design questions. How many actors fit in the room? How many materials enter circulation when a group clears it? Keeping these decisions separate lets a designer lower the number of enemies in a busy room without changing the reward law.

## 1. Budget the scene

Start with [the room catalog](../examples/ruins/index.js). A point is a designer's relative encounter cost. It says nothing about CPU time or the player's health. A slot represents one simultaneous actor. Each room in the example has three slots. An archetype can have a tighter cap and can belong to several biomes.

| Room | Budget | Eligible costs and caps | Chosen roster | Left |
|---|---:|---|---|---:|
| Garden | 9 | Moth 3 × 3, bell 5 × 1 | Three moths | 0 |
| Attic | 13 | Moth 3 × 3, owl 7 × 2 | Two moths and an owl | 0 |
| Kiln | 20 | Owl 7 × 2, bell 5 × 1 | Two owls and a bell | 1 |

The [planner](../packages/skymp-encounters/README.md) tracks one best roster for each reachable spend. Begin with zero actors at zero points. For each eligible kind, try every legal quantity against previously reachable spends. Traverse spends from high to low. A new result lies above the source, so the current kind cannot be appended beyond its cap. At equal spend a smaller roster leaves more free slots for subsequent kinds. Discarding the larger roster is valid here because future kinds have independent limits.

If a boss is mandatory, reserve its slot and cost before planning the rest and exclude that boss from the pool. Reject the room at content load if the reservation exceeds a limit. If a healer requires two guards, a single count per spend no longer captures feasibility. Either model that group as a fixed unit with an explicit slot cost in an extended planner, or track guard availability in a larger state. The current algorithm charges one slot per actor.

**Practical gate.** A planned room still needs enough walkable spawn positions. A server adapter should reserve a position for each actor, create them and reconcile the resulting handles before marking the encounter active. Treat a failed spawn as an interrupted room. A room with zero live handles after failed creation must not count as combat victory.

## 2. Compute the supply before changing weights

Each personal chest draws one complete row from [the compiled table](../packages/skymp-loot/README.md). Under uniform tickets, the 12 possible ticket values give the following law.

| Row | Tickets, inclusive | Chance | Chalk | Prisms |
|---|---|---:|---:|---:|
| Dust | 0–2 | 3/12 | 0 | 0 |
| Fragment | 3–8 | 6/12 | 2 | 0 |
| Vein | 9–10 | 2/12 | 5 | 1 |
| Mirror | 11 | 1/12 | 9 | 2 |

One chest yields an average of `(6 × 2 + 2 × 5 + 1 × 9) / 12 = 31/12` chalk and `(2 × 1 + 1 × 2) / 12 = 1/3` prism. Three claimed chests produce **7.75 chalk and one prism per player on average**. Four participants who collect everything inject 31 chalk and four prisms in expectation. A single player can finish with 0–27 chalk or 0–6 prisms. The totals are correlated because both materials come from the same row.

Assuming independent rooms, the chance of receiving no chalk is `(3/12)³ = 1/64`. The chance of at least one prism is `1 − (9/12)³ = 37/64`. An average of one prism per run coexists with a 27/64 chance of receiving none. If a quest consumes one prism for entry, check the fraction of players who cannot enter after a run.

## 3. Compare exact counts with a sample

Run `node examples/ruins/simulate.js 24000 73` from the kit root. The [simulation](../examples/ruins/simulate.js) builds the exact chalk histogram by starting with one way to earn zero. At each room, add the reward to each reachable sum and multiply its mass by the row weight. Merge equal sums. After three rooms the denominator is `12³ = 1,728` equally likely ticket triples.

| Statistic | Independent model | Fixed sample |
|---|---:|---:|
| Chalk per player | 7.75 | 7.74254 |
| Prisms per player | 1 | 0.996125 |
| Runs with zero chalk | 375 expected | 373 |
| Runs with 27 chalk | 13.89 expected | 11 |

The seed produces repeatable results for regression checks. It cannot validate the randomness of a different production picker. The [tests](../examples/ruins/ruins.test.js) independently check total mass, the first moment and the two endpoint counts. An exact distribution needs new logic if one chest affects later probabilities or if rooms have different reward tables. A theoretical payout also assumes successful collection. Track generated, pending, delivered and spent units separately.

## 4. Make each personal claim recoverable

```mermaid
flowchart TD
  A[Session] --> B{Roster}
  B -->|No| C[Reject]
  B -->|Yes| D{Receipt}
  D -->|Yes| E[Replay]
  D -->|No| F{Room cleared}
  F -->|No| C
  F -->|Yes| G{Capacity}
  G -->|Full| H[Keep prize]
  G -->|OK| I[Commit items and receipt]
```

Before the first draw, the lab checks that each empty bag could hold the largest reward in the catalog. The current minimum capacity is 11 units. The lab then chooses one bundle for each roster member and room before combat. A full bag leaves the original bundle available. Even an empty bundle creates a receipt. The same key identifies all retries. In this local scenario a roster member can claim an earlier room after advancing. For a world server, define proximity and eligibility rules independently and enforce them at the host boundary.

The local API uses one synchronous process. Closing it discards every receipt. For persistent inventories, adapt the [SQLite recovery exercise](../examples/storage/README.md).

1. Store a unique run ID, room-instance ID and character ID together with the winning row, exact quantities and catalog revision. Retain the selected payload if the catalog changes.
2. Resolve the character from the session. Lock or conditionally update the claim row. Replay an existing receipt to its owner. Validate room completion before a new delivery.
3. Calculate the new inventory on a copy. If capacity fails, retain the pending grant. Otherwise update the versioned bag and store the receipt in one transaction. Include the receipt ID in any event queued for the UI.
4. When the native world owns items, a database transaction cannot also guarantee engine delivery. Use a durable pending operation, correlate the engine result and reconcile ambiguous outcomes before replaying. Do not issue a second reward merely because a timer expired.

## 5. Exercise a balance change

Move one ticket from Fragment to Vein while keeping the denominator fixed. Run this module from the kit root.

```js
import assert from 'node:assert/strict'
import { compileLoot, describeLoot } from './packages/skymp-loot/index.js'
import { rewards } from './examples/ruins/index.js'

const revised = compileLoot(rewards.entries.map(row => {
  if (row.id === 'fragment') return { ...row, weight: 5 }
  if (row.id === 'vein') return { ...row, weight: 3 }
  return row
}))
function means(table) {
  return describeLoot(table).map(s => s.mean * 3)
}
assert.deepEqual(means(rewards), [7.75, 1])
assert.deepEqual(means(revised), [8.5, 1.25])
```

At 100 fully collected player runs per day, this change injects 75 additional chalk and 25 additional prisms in expectation. Measure the intended sinks before shipping. If prism demand stays constant, a change aimed at chalk also increases the supply of the rarer item.

## Fault drills

| Symptom | First check | Recovery exercise |
|---|---|---|
| A room is empty on load | Compare plan count with confirmed engine handles. | Simulate one failed creation and keep the chest locked. |
| Retry changes the reward | Compare stored grant IDs across sessions. | Fill the bag, fail once, free one slot and claim the same bundle. |
| Group income looks four times too high | Check personal versus shared chests and count player completions. | Repeat with one and four participants, using the same deterministic picker. |
| Rare outcomes vanish after a catalog update | Enumerate the first and last ticket of each row. | Compare measured counts to integer weights and restore the previous catalog for existing runs. |
