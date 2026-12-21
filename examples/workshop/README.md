# Paper kite workshop

[Português](README.pt-BR.md) · [Gameplay engineering](../../12-gameplay-engineering/README.md)

Run a complete offline exchange with the four local packages. Node.js ≥22.14 suffices. Run the following from the repository root.

```sh
node examples/workshop/demo.js
node --test examples/workshop/workshop.test.js examples/workshop/station.test.js
```

Expected demo output

```json
{"revision":1,"kites":2,"balance":4,"xp":16,"replayUnchanged":true}
```

## Follow the transaction

1. [demo.js](demo.js) sends a request containing only an operation ID, a recipe key, a batch size and the revision shown to the player.
2. [workshop.js](workshop.js) plans two kites, exchanges materials, transfers six credits and adds sixteen XP. Each function returns a separate snapshot. The caller replaces one state reference only after all calculations succeed.
3. Repeating the last exact request returns the same object. Changing that request while keeping the ID yields `REQUEST_CONFLICT`. A different ID targeting the old revision yields `STALE_REVISION`.
4. [station.js](station.js) is an optional wrapper. Use `workAtStation(state, request, context)` for a separate profession and station check. The server supplies the context independently. The demo calls the underlying transaction directly.

| Value | Before | After two kites |
| --- | ---: | ---: |
| Sheets | 8 | 4 |
| String | 4 | 2 |
| Kites | 0 | 2 |
| Visitor credits | 10 | 4 |
| Club credits | 0 | 6 |
| Workshop XP | 0 | 16 |

## Failure drill

Try a second order of two kites with a fresh ID and revision 1. There are enough inputs and too few credits. The [integration test](workshop.test.js) checks that no materials disappear. Retrying with a single kite succeeds. [Station tests](station.test.js) also check a skill threshold and invalid context.

This model assumes one trusted actor, synchronized access and in-memory records. Only the last receipt survives in the state. Older exact requests fail the revision check. An old ID reused with a current revision can become a new operation after another success. Persist an actor-scoped receipt ledger and use a conditional write in a shared server. Never accept the stored state or profession context from the player. External SkyMP inventory updates require a separate adapter and reconciliation.
