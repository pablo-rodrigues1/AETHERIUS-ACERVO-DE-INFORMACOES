# Reference architecture for an independent SkyMP server

[Português](README.pt-BR.md) · [Library catalog](../packages/README.md) · [Admission control](operations.md)

[Learning paths and labs](../examples/README.md)

Build a small server around one action that can be explained end to end. The reference action creates a paper kite at a workshop. The [local scenario](../examples/workshop/README.md) executes the rule, the [starter](../templates/skymp-server-starter/README.md) demonstrates the native boundary with a harmless notice, and the [restart test](../tests/replay.test.js) combines the rule with local persistence. Connecting that action to the game is an integration exercise. These are separate programs.

```mermaid
flowchart TD
  P["Client / Cliente"] -->|intent| H[GameMode]
  H --> V{"Session + policy"}
  V -->|denied| X["Reconcile / Corrigir"]
  V -->|ok| D["Domain / Regras"]
  D --> R{"Commit"}
  R -->|conflict| X
  R -->|ok| O["Receipt + outbox"]
  O --> S["Owner view"]
  O --> N["Public view"]
  S --> P
  X --> P
```

## Try each boundary

```sh
node templates/skymp-server-starter/demo.cjs
node examples/operations/index.js
node examples/workshop/demo.js
node examples/expedition/demo.js
node examples/storage/demo.js
node --test tests/replay.test.js
```

| Program | What to inspect | What remains to integrate |
|---|---|---|
| Starter | One write, repeat ignored, unsolicited argument rejected | Real actor ownership, connect, disconnect and owner-only visibility |
| Gate | Revision increases, notification runs after the change | Match identities to operator roles and wire admission |
| Workshop | Two kites cost six credits, a retry changes nothing | Resolve station proximity and commit all changes together |
| Expedition | Reconnect preserves health and invalidates an old connection | Spawn and reconcile real actors in an isolated instance |
| SQLite | Reopening a backup restores its earlier revision | Restore the whole service and reconcile the gap |
| Replay | Duplicates reach different store handles with a single debit | Handle multiple machines with a shared transaction manager |

## Implement one vertical slice

1. **Receive.** Define an event with a new namespace. Read [the engine bindings](../09-server-development/README.md) before choosing a payload. At the adapter boundary associate the sender with a current session and a persistent character ID. Keep runtime form IDs in the adapter. Reject oversized and unexpected input before loading state.
2. **Decide.** Reconstruct the station and role context on the server. Invoke [workAtStation](../examples/workshop/station.js) with a four-field order. Keep prices and results out of the request. A rule failure should leave the original record available for a private correction. Keep the domain independent of `mp` so a failing case can run in a plain Node process.
3. **Commit.** The demo holds one visitor and one club in a single aggregate. A shared club requires coordination across visitors. Read the account and inventory versions and write both balances, stacks, XP, a stable receipt and an outbox entry as one transaction. Use a unique key on character, operation and request ID. Compare the stored normalized fields before replaying a result. A reused key with a different operation body is a conflict.
4. **Deliver.** Return the receipt and current version to the owner. Send only a short animation event to eligible nearby observers. A crash after commit and before delivery leaves the outbox pending. A worker retries using the event ID. The receiver must accept repeated delivery without repeating side effects. A player who reconnects requests an authoritative snapshot.
5. **Recover.** A stale client displays the latest accepted state before submitting a new action. A busy store uses a bounded retry budget. If the result of a write is unknown, query the receipt before retrying. A missing receipt after a rollback and a receipt that timed out in transit have different recovery paths.

## Execution and storage boundaries

Keep host calls on the thread and in the runtime that owns them. A pure calculation may run elsewhere using a bounded snapshot, a deadline and an expected version. Recheck the session and version before applying the result. Avoid an unbounded queue behind a hot actor. Prefer serial ordering per character plus database constraints on shared objects. Benchmark using the [performance guide](../17-performance/README.md) before splitting services.

A local checkpoint file is suitable for low-frequency editor data. In-memory events go away on process exit. A database transaction can bind a receipt to a ledger update. None of these designs makes an external engine call part of a SQL transaction. For engine-owned items, choose one authoritative inventory and implement a reconciliation policy for uncertain outcomes. Never credit both a SQL bag and a game container independently.

## Compatibility gate

Pin engine, client, data files, load order, catalog and schema revisions together. Test with two local identities. Reconnect the owner during a pending action, inspect the observer UI, interrupt delivery, restore a backup into a new directory and show that the previous release can still read its expected state. Record the exact revision and unresolved cases. See [networking](../11-networking/README.md), [deployment](../18-devops/README.md) and [test design](../19-testing/README.md).
