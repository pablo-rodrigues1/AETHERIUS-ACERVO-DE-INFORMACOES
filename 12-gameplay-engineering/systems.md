# From one encounter to a persistent roleplaying world

[Português](systems.pt-BR.md) · [Crafting and progression](README.md) · [Encounter code](../examples/expedition/index.js)

The first exercise is executable. The remaining designs are independent proposals for a new server. Names, rules and example values are synthetic. They describe no live server.

## Combat, enemies, temporary powers and dungeons

```sh
node examples/expedition/demo.js
node --test examples/expedition/expedition.test.js
```

Start with one encounter per instance. The server selects a roster, an immutable rule set and a unique run ID before accepting any action. A session number belongs to a connection, while health, participation and cooldowns belong to the character within this run. A reconnect gives the player a new sequence without healing them. In the demo a support flare only counts towards a reward when somebody uses the effect to land a strike.

Try this as `encounter.mjs` in the repository root. Reconnecting and immediately attacking consumes the new sequence even though the cooldown blocks the attempt. The next command therefore uses sequence two. Delete the temporary file before running the repository checks.

```js
import assert from 'node:assert/strict'
import { createExpedition } from './examples/expedition/index.js'

const run = createExpedition({
  runId: 'quarry-3', roster: ['ana'],
  enemies: [{ id: 'bell', hp: 8, power: 1 }],
  strikeDamage: 4, swingMs: 500, enemyMs: 800
})
const old = run.join('ana')
const strike = { seq: 1, kind: 'strike', target: 'bell' }
assert.equal(run.act('ana', old, strike), 'applied')
run.leave('ana', old)
const active = run.join('ana')
assert.equal(run.act('ana', old, strike), 'stale-session')
assert.equal(run.act('ana', active, strike), 'cooldown')
run.advance(500)
assert.equal(run.act('ana', active, { ...strike, seq: 2 }), 'applied')
assert.equal(run.snapshot().status, 'won')
assert.equal(run.claim('ana').id, 'quarry-3/ana')
assert.equal(run.claim('ana'), null)
```

**Timing.** The process that owns the encounter measures elapsed time. Advance the state before accepting actions at a given instant. The example gives the deadline priority over an enemy turn at the exact same time. A zero-health target cannot receive further damage. Offline characters still take damage. These choices must be visible to players. Large steps process all due enemy turns up to a bounded horizon. For a real server, instrument the worst burst after a stall and budget work per instance.

**Enemy AI.** For a more complex enemy, sample observations once per tick, filter candidates by instance, life and reachability, then score candidates. Break equal scores deterministically by stable actor ID and keep the current target until the challenger wins by a defined margin. Enqueue movement as a request to the actor controller. After a path failure, wait before replanning and stop pursuing outside the room. Test a disconnected target and two equally distant actors while reversing input order. The sample uses group damage and requires no pathfinding.

**Persistence.** A memory claim can be lost between `claim` and inventory delivery. In a database-backed host, write eligibility on encounter completion. Then insert one grant request per `(run, character, rewardSlot)` with a uniqueness constraint. Increment the inventory and mark the grant delivered in the same transaction, or use a durable outbox and an idempotent receiver. Check capacity before final delivery. A full bag leaves the grant pending. Never expose the complete internal snapshot to every client.

## Character and world systems

Treat each row as a separate implementation exercise. Choose one source of truth for the state in column two. Write the final column as an acceptance test before wiring the engine.

| Feature | Authoritative state and command | Failure to reproduce |
|---|---|---|
| Classes and talents | Persist a versioned tree, unlocked nodes and unspent points. Validate prerequisites and recompute derived stats on load. | Removing a parent invalidates a child. Reject the edit or refund both in one revision. |
| Magic and conditions | Attach a source ID, stacking policy, expiry and clock type to each modifier. Rebuild from base values plus live modifiers. | Dispel one of two slows. The other must still apply when the first timer fires. |
| Survival | Store a server timestamp and a bounded recovery budget. Choose whether offline time counts. | A backward clock jump grants no recovery. A long absence cannot exceed the cap. |
| Durability | Track item instances across equip, transfer and repair. Deduct wear by committed action ID. | A repeated impact after a trade must never debit the new holder twice. |
| Trade | Lock offers at a version accepted by both parties. Validate ownership and both destination capacities together. | A sender removes an item before the second confirmation. Abort both transfers. |
| Mounts | Keep one active lease per mount with a rider, region, expiry and generation number. | A delayed despawn for generation four cannot remove a new generation five mount. |
| Housing | Separate deed, resident list and container grants. Revoke stale grants on ownership change. | A former tenant already inside the room attempts a deposit using a cached menu. |
| Guilds and factions | Store membership intervals and scope privileges to organization and rank. | Revoking a treasurer role must affect a pending withdrawal before commit. |
| Governments | Store a jurisdiction, mandate interval and distinct treasury. Resolve office from the current mandate. | A scheduled transfer crosses an election. Recheck the signer's role at settlement. |
| Moderation | Record a case ID, actor, scope, reason code and expiry in a restricted audit log. | Lifting one sanction leaves an independent case active. |

## A persistent mount as a second exercise

1. Assign each stable slot a monotonically increasing generation. Store `stabled` as the initial state. The owner submits an intent to summon from a known stall.
2. Resolve the actor and stall from the session. Compare membership, location, capacity and expected generation. In a single transaction, reserve the next generation and enqueue a spawn intent.
3. The scene adapter receives `(slot, generation)`. If the scene already has that pair, return the existing handle. Otherwise spawn once and associate the handle with that pair. Confirm only if the reservation still exists.
4. On region transfer or disconnect, retire the lease. If a late spawn arrives after retirement, reconcile that exact pair. The client can animate an arrival but cannot issue the lease.
5. Simulate response loss with the [test kit](../packages/skymp-test-kit/README.md). Deliver a spawn acknowledgement twice, then a stale removal after a second summon. Assert one visible mount and one occupied slot. Model an unavailable scene separately from a conclusive rejection.

For the next layer see [replication](../11-networking/README.md), [access control](../20-architecture/operations.md) and [transaction recovery](../examples/storage/README.md).
