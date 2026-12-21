# Keeping one mount across two scenes

[Português](leases.pt-BR.md) · [Network fundamentals](README.md) · [Caravan drill](../examples/caravan/README.md) · [Reducer API](../packages/skymp-mounts/README.md)

A rider crosses a region boundary during a delay. The source still shows an animal. The destination has spawned another and lost its reply. Which animal can carry cargo? In this design, the answer at that instant is **neither**. A reservation remains pending until the current scene confirms it. After confirmation, only the current generation may act.

This is a proposed server design implemented in a standalone simulation. No engine hook or production data is assumed. Consult the [server guide](../09-server-development/README.md) for the boundary between application events and the engine.

## Identity and transitions

A slot belongs to a persistent owner. Its **session** changes on connection or entry into another region. Its **generation** advances each time the slot reserves a new mount. Its **deadline** limits how long that generation can remain active without renewal. A persistent host also needs a database revision for concurrent writes. These values answer different questions.

| Check | What it prevents |
|---|---|
| Authenticated character owns the slot | One rider taking control of another rider’s animal |
| Current session matches the command | A disconnect event from a prior region retiring the new link |
| Expected generation matches | A late store command retiring a later summon in the same session |
| Region, slot and generation match at the worker | A cleanup command removing the wrong actor |
| Current time precedes the deadline | A late heartbeat reviving a lease after expiration |
| Database revision still matches | Two server processes both spending the same free slot |

```mermaid
flowchart TD
  S["Stabled"] -->|summon| P["Pending"]
  P -->|ready| A["Active"]
  P -->|unavailable| P
  P -->|rejected| S
  A -->|travel| P
  A -->|renew| A
  P -->|timeout| S
  A -->|timeout or store| S
```

A connection change retires the previous link. Movement on foot changes session even if there has never been a mount. A region transfer with a pending or active mount emits an exact removal of the old generation followed by a reservation in the new one.

## Reproduce the race

Run this snippet as a temporary module from the repository root, then remove it before repository checks. No timers or sleeps are required.

```js
import assert from 'node:assert/strict'
import {createCaravan} from './examples/caravan/caravan.js'

const lab = createCaravan({leaseMs:100})
lab.dispatch({type:'connect',actor:'mira',region:'bay'})
const [old] = lab.dispatch({type:'summon',session:1,generation:0})
lab.send(old, [0], [40])
lab.advance(3)
const [remove,next] = lab.dispatch({type:'travel',session:1,generation:1,region:'ridge'})
lab.send(remove, [])
lab.send(next, [2], [1, 2])
lab.advance(4)
assert.equal(lab.residents.length,2)
assert.equal(lab.visible('bay',30).length,0)
assert.equal(lab.visible('ridge',200).length,1)
lab.advance(33)
assert.deepEqual(lab.residents,['ridge/willow/2'])
assert.equal(lab.log.at(-1).result,'retired')
```

At 7 ms the workers still have two records. The visibility filter selects the destination record because the owner has left the bay. At 40 ms the old acknowledgement produces a removal of the bay record. Try changing `[40]` to `[]`. Without that acknowledgement, the redundant actor survives until an inventory sweep. Call `lab.reconcile()` before the last two assertions and replace the final assertion with a check of `lab.stable.status === 'active'`.

## Moving to a durable service

1. Resolve the character and slot from trusted session state. For a summon, verify the character can use the stable and is within its service area. For travel, verify the destination and derive a safe arrival point. Restrict connection, timer and worker events to their respective adapters.
2. Read the slot under a per-slot lock or compare its persistent revision on write. Apply [transition](../packages/skymp-mounts/index.js) using one authoritative time source. Store the returned state and pending effects in one transaction, including expiry effects that accompany refused commands.
3. Give each outbox entry a unique delivery ID. A worker keys its materialized actor by region, slot and generation. A duplicate spawn returns the existing result. A duplicate removal succeeds even if the exact actor is already gone. For stronger isolation retain the highest retired generation per slot so an obsolete spawn never becomes interactive.
4. Send acknowledgements through the same serialized reducer. A confirmed rejection returns the animal to storage. Loss of contact only justifies a retry with a bounded budget. A worker that has already accepted a removal must never turn an old retry into a usable animal.
5. On process restart, recover both the durable deadline and an authoritative clock. If the clock cannot be compared to saved deadlines, retire old leases and reconcile before admitting new sessions. Preserve generation counters. Reusing a generation can make a late acknowledgment valid again.

## Operations and diagnosis

| Symptom | First check | Intervention |
|---|---|---|
| Owner sees a pending animal for too long | Compare oldest unsent effect, oldest unconfirmed spawn and next retry time. | Retry the same generation, then evaluate expiry. |
| One observer sees two animals | Compare scene inventory with the authoritative generation and observer region. | Filter by eligibility before projection. Remove only obsolete keys. |
| Mount vanishes after reconnect | Compare command session with the renewed link. | Discard stale input. Return the current view to the rider. |
| Repeated command after an outage | Compare outbox entry ID with the worker’s durable receipt. | Replay the recorded result, then refresh the authoritative view. |

The lab reconciles a complete local inventory synchronously. A distributed sweep must distinguish an unreachable scene from an empty one. Persist a cursor per scene and compare against an authoritative revision before issuing cleanup. Avoid logging character identities in public diagnostics. Record aggregated counts of pending leases, duplicate deliveries and compensations, then correlate an isolated incident with a temporary internal trace.

For an in-game acceptance test, use two disposable player profiles in separate regions. Verify on the server that invisible leftovers cannot receive cargo or movement commands. Reconnect the rider during travel, then retest a delayed removal and a worker restart. Record the client and server revisions and any residual actors. The local tests cover the message protocol only.
