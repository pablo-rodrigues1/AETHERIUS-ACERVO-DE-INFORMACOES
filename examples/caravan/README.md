# Caravan · two scene workers and a lost reply

[Português](README.pt-BR.md) · [Lease reducer](../../packages/skymp-mounts/README.md) · [Integration guide](../../11-networking/leases.md)

Run from the repository root with Node.js 22.14+ and no package install.

```sh
node examples/caravan/demo.js
node --test examples/caravan/caravan.test.js packages/skymp-mounts/lease.test.js
```

Mira leaves a coastal post at coordinate 30 and arrives on a ridge at 200. Her pack animal has one stable slot. Each simulated region keeps a separate view of the animals it spawned. The server exposes a public projection within 20 units of the active animal in the observer’s region.

| Simulated time | Observation | Explanation |
|---|---|---|
| 0 ms | Bay sees generation 1. | The original spawn was confirmed. |
| 10 ms | Workers hold two actors, viewers see none. | Removal was lost and the destination reply was lost. |
| 13 ms | Only generation 2 remains. | A retry confirms the existing destination actor. Inventory comparison removes the old copy. |
| 80 ms | A late generation 1 spawn produces a compensating remove. | The expired generation cannot supersede the one on the ridge. |
| 2,000 ms | The slot is stabled and both scenes are empty. | The transfer began at time zero and no renewal arrived. |

## Change the experiment

The [lab adapter](caravan.js) returns effects from `dispatch(event)`. Queue each through `send(effect, requestDelays, replyDelays, outcome)`. Times in both arrays are relative to their respective sender. An empty list drops the message. The [test kit](../../packages/skymp-test-kit/README.md) assigns every delivery its own identity.

Replace `lab.send(remove, [])` with `lab.send(remove, [12])` in a copy of the demo. Observe the actor list at 11 and 12 ms. Next, lose the original reply again and remove the retry. The call to `reconcile()` can still confirm the reservation because both scenes are available in this drill.

`advance(ms)` accepts steps of 0–10,000 ms. A zero step drains due messages. The loop advances one millisecond at a time for deterministic tests. The scene table, coordinates and worker inventory are local fixtures. No native game calls, real sockets or player data are involved.
