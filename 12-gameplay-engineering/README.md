# Gameplay engineering · one command, four effects

[Português](README.pt-BR.md) · [Other gameplay systems](systems.md) · [Workshop source](../examples/workshop/README.md)

[Quarry and tools](quarry.md) · [Alchemy and attributes](effects.md) · [Dungeons and loot](ruins.md) · [Guilds and housing](commons.md) · [Letters and couriers](mail.md)

A player requests two paper kites. The club charges a fee and grants workshop experience. A useful acceptance test is what happens when the player has enough materials but too few credits. The expected outcome is zero items consumed, zero products delivered, zero money moved and zero XP granted.

The [workshop](../examples/workshop/workshop.js) implements this calculation locally. The hosting and storage designs below describe how to adapt it. The example has no dependency on the game, a live server or private assets.

## 1. Reproduce a rejection

With Node.js ≥22.14, run `node examples/workshop/demo.js` from the repository root. Save this second experiment as `experiment.mjs` at that root and run `node experiment.mjs`. Delete the temporary file before running the repository checks.

```js
import assert from 'node:assert/strict'
import { openWorkshop } from './examples/workshop/workshop.js'
import { workAtStation } from './examples/workshop/station.js'

const context = { role: 'paper-guide', station: 'club-table', inReach: true, supervisingXp: 12 }
const order = { id: 'flight1', recipe: 'paper-kite', count: 2, revision: 0 }
const a = workAtStation(openWorkshop(), order, context)
const retry = workAtStation(a, order, context)
assert.equal(a, retry)
const next = { ...order, id: 'flight2', revision: 1 }
assert.throws(() => workAtStation(a, next, context), /INSUFFICIENT_BALANCE/)
const b = workAtStation(a, { ...next, count: 1 }, context)
assert.deepEqual([a.revision, b.revision, a.xp, b.xp], [1, 2, 16, 24])
```

The second accepted order changes a rejected request. This works here because only successful orders leave receipts. If your host stores failed requests too, generate a fresh ID when the payload changes.

## 2. Separate data ownership

| Owner | Data | Decision |
| --- | --- | --- |
| Client | `id`, `recipe`, `count`, `revision` | Propose a command against the last observed state. |
| Session adapter | Actor, current station, distance, role | Establish who can act and where. |
| Server catalog | Ingredients, products, fee, XP, maximum order | Calculate effects from a pinned version. |
| Persistence layer | Stacks, balances, accumulated XP, version, receipts | Decide which write wins and which result to replay. |
| UI | Confirmed result and current revision | Render accepted quantities and reconcile stale views. |

Treat the catalog as an immutable input to a single command. During a hot reload, compile a new version completely before swapping the active reference. Include a catalog version in the host's quote and reject an expired quote before charging. The four-field example deliberately has one fixed catalog. A versioned host must validate its envelope separately.

## 3. Inventory and recipes

[compileBook and planCraft](../packages/skymp-crafting/README.md) preflight the advertised maximum batch. A request for two kites consumes four sheets and two pieces of string. One batch has one cost check. If a recipe consumes a reusable mold and returns it, batching ten copies with this planner demands ten molds. A shared tool is better modeled as a station requirement with a separate wear rule.

[exchange](../packages/skymp-inventory/README.md) first deducts all materials from a copy, then adds products and checks final capacity. This lets a full bag trade three inputs for one output. It prevents a credited item from paying for its own production. For each item key, verify the equality

```text
closing units = opening units − required units + produced units
```

Stack keys identify equivalent items. A named, damaged or individually owned tool needs an instance ID and a uniqueness constraint ensuring a single current location. For a transfer, validate the source owner and target capacity in the same write. If your game uses weight, express weights in consistent integer units and add a separate capacity check before committing.

**Catalog exercise.** List every recipe as a vector of net item changes. Sum the vectors along a proposed cycle. A cycle returning all starting materials plus additional tradeable goods deserves a pricing or access review. Include fees, durability and time gates before calling the cycle profitable. Compiling the book checks data shape and arithmetic only.

## 4. Professions and progression

[workAtStation](../examples/workshop/station.js) requires the role `paper-guide`, the station `club-table`, the boolean `inReach` and at least 12 supervising XP. The server resolves all four facts. Closing a menu should invalidate any temporary access token, and an open menu alone cannot establish proximity. Recheck room and reach when processing the command.

Supervising XP controls access. Workshop XP measures practice. Keeping those tracks independent avoids a circular prerequisite in which the only way to train is a task that already requires training. The [progression module](../packages/skymp-progression/README.md) uses cumulative thresholds. A grant of 16 XP from zero crosses 6 and 15. If both unlock rewards, record both in the same transaction as the XP grant. Keep a unique key for each actor, track version and level. A maximum-level character may still accumulate XP.

When revising a curve, simulate the old and new level for every player before deployment. Decide how to treat previously claimed rewards and missing unlocks. Persist the migration version so a second run cannot duplicate grants.

## 5. Economy and shared writes

[transfer](../packages/skymp-economy/README.md) moves credits between two existing accounts. A fee credited to the club conserves total supply. Removing credits from circulation needs a separate, auditable policy. The example begins with ten visitor credits and an empty club. After two kites the balances are four and six.

Use integer minor units and check any conversion to JavaScript numbers against [safe integer boundaries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger). A database integer wider than this range must be validated before narrowing. A ten-credit visitor appears only once in the demo. In a multiplayer host, multiple visitors can pay the same club concurrently. Checking just the visitor's revision leaves the shared account exposed to a lost update.

A PostgreSQL adapter could use the following transaction design. This describes integration work outside the local example.

1. Bind the actor to the authenticated session. Start a transaction. Serialize writes affecting that actor and the club in a consistent order, or use conditional updates on **every** changed resource.
2. Look up a receipt keyed by actor and request ID. If present, compare normalized command fields including catalog version. Return the stored outcome only on an exact match. Different content is a conflict.
3. Read current records and validate authority, quoted revision and catalog. Run the pure operations against those records. Keep the new snapshots private until commit.
4. Apply conditional writes. The example statement below assumes a separate actor table with a JSONB payload. Bind parameters using a database driver. Zero rows means the expected state was unavailable. Roll back all related changes, then reload and recheck the receipt.
5. Insert the unique receipt and a pending delivery record in the same transaction. On a uniqueness race, roll back the losing transaction and retrieve the winning receipt. Acknowledge success after commit.

```sql
UPDATE workshop_actor
SET payload = $3::jsonb, revision = revision + 1
WHERE actor_id = $1 AND revision = $2
RETURNING revision;
```

The SQL updates one actor row only. Apply the same concurrency discipline to the shared club balance. The club record belongs outside the per-actor payload. Consult PostgreSQL documentation on [conditional updates](https://www.postgresql.org/docs/current/sql-update.html), [transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html), [lock ordering](https://www.postgresql.org/docs/current/explicit-locking.html) and [unique constraints](https://www.postgresql.org/docs/current/ddl-constraints.html).

## 6. Recovery and acceptance

Choose a single source of truth for each resource. In a design with a database-owned inventory, an adapter can project committed snapshots into the game. If the adapter crashes after commit, load the latest revision and reconcile the projection before resuming commands. Blindly repeating an additive grant can duplicate items. Keep the pending record until the projection is confirmed. If the game owns inventory instead, its mutations cannot join this SQL transaction automatically. Define reservations and compensation or reject the operation until reconciliation is possible.

| Failure to reproduce | Expected observation | Coverage |
| --- | --- | --- |
| Duplicate latest request | Same result, one fee | [Workshop tests](../examples/workshop/workshop.test.js) |
| Same ID with different quantity | Conflict | Workshop tests |
| Failure at payment or XP | Original bag and balances intact | Workshop tests |
| Missing role, wrong station or insufficient skill | Denied before exchange | [Station tests](../examples/workshop/station.test.js) |
| Two sessions submit against one revision | One commit, second reloads | Host integration test required |
| Commit succeeds, acknowledgement lost | Stored receipt wins after reconnect | Persistence test required |
| Club receives simultaneous fees | Sum of all accepted fees credited once | Concurrency test required |

Run `node --test examples/workshop/workshop.test.js examples/workshop/station.test.js` for local coverage or `npm test` for the repository suite. Log rejection category, catalog version, operation ID and revision change. Measure duplicate rate and pending deliveries separately. A burst of stale requests can indicate an outdated UI projection.
