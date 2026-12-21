# Glasshouse Ruins · three rooms, personal chests and a reproducible economy

[Português](README.pt-BR.md) · [Design walkthrough](../../12-gameplay-engineering/ruins.md) · [Scenario](index.js)

The garden, attic and kiln have separate encounter budgets. Each party member has a sealed reward in each room. This offline lab runs on Node.js 22.14+ from the repository root. It uses no game assets or network.

```sh
node examples/ruins/demo.js
node examples/ruins/simulate.js 24000 73
node --test examples/ruins/ruins.test.js packages/skymp-encounters/encounters.test.js packages/skymp-loot/loot.test.js
```

The [demo](demo.js) prints a fixed route with seed 73. Ivy receives `fragment`, `mirror` and `fragment`, totaling 13 chalk and two prisms. Claiming twice returns the same receipt. To change the cast, edit the kind list and room profiles in [index.js](index.js). The [planner](../../packages/skymp-encounters/README.md) validates the roster and the [reward compiler](../../packages/skymp-loot/README.md) validates the bundles.

## Try a full backpack

Run the following as an ES module at the root. This deterministic picker always selects the bundle with the most item units by taking the last ticket of this particular table.

```js
import assert from 'node:assert/strict'
import { openRuins } from './examples/ruins/index.js'

const run = openRuins({
  runId: 'orchard',
  roster: [{ actor: 'mia', bag: { capacity: 11, items: [{ item: 'leaf', quantity: 1 }] } }],
  pick: upper => upper - 1
})
assert.throws(() => run.claim('mia', 'garden'), /LOCKED/)
run.markCleared('garden')
assert.throws(() => run.claim('mia', 'garden'), /CAPACITY_EXCEEDED/)
run.discard('mia', [{ item: 'leaf', quantity: 1 }])
const receipt = run.claim('mia', 'garden')
assert.equal(receipt.outcome, 'mirror')
assert.equal(run.claim('mia', 'garden'), receipt)
assert.equal(run.bag('mia').items.length, 2)
```

## Host boundary

- `openRuins({runId, roster, pick})` accepts a trusted roster of 1–8 members with local [inventory](../../packages/skymp-inventory/README.md) snapshots. Use unique run and actor keys matching `^[a-z][a-z0-9-]{0,39}$`. Reusing a run ID in a new instance does not restore the previous instance.
- Every bag must have enough total capacity for the largest single reward. Here `mirror` contains 9 chalk and 2 prisms, so the minimum is 11 units. If any bag is smaller, the run fails with `BAG_TOO_SMALL` before the first draw. A bag with enough capacity can enter full. Free space before claiming.
- `markCleared(roomId)` is a privileged controller signal for the next room. Every member on the initial roster becomes eligible. Participation rules and native combat remain with the host.
- `claim(actor, roomId)` resolves the party entry and credits that actor once. The host resolves the actor from the authenticated session and checks location. The room ID is its biome in this three-room example. Use a separate room-instance key for repeated biomes.
- `bag(actor)` exposes an immutable snapshot. `discard(actor, stacks)` removes owned items to make space. Restrict both calls to the appropriate session.

The [simulation CLI](simulate.js) accepts trials from 1 to 1,000,000 and a seed from 1 to 2,147,483,646, in decimal notation. It prints the distribution of chalk per completed run per player. `mass / denominator` is the theoretical probability. `observed / trials` is the measured frequency. The seeded picker is a reproducible test fixture. Production hosts should choose draws privately and persist every selection and claim.
