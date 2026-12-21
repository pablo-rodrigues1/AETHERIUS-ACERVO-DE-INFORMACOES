# Shared property, governance and a stale key

[Português](commons.pt-BR.md) · [Run the lab](../examples/commons/README.md) · [Housing API](../packages/skymp-tenancy/README.md) · [Guild API](../packages/skymp-guilds/README.md)

A visitor opens a deposit menu, loses membership and tries to submit the old menu. The interesting point is the moment the server moves an item. An animation on a client may lag behind the decision. The server must evaluate the current membership, key scope and expiry at that moment.

The [hall module](../examples/commons/hall.js) demonstrates access decisions. It does not move real inventory. The storage and network designs below are adaptation exercises.

## Reproduce a stale view

Use Node.js 22.14+. Save this snippet temporarily in the repository root as `hall-trial.mjs`, run `node hall-trial.mjs` and remove the file before running repository checks. A successful run exits without output.

```js
import assert from 'node:assert/strict'
import { openHall, dispatch, allowed } from './examples/commons/hall.js'

let hall = openHall({ guild: 'binders', house: 'attic', founder: 'tom', fund: 12 })
hall = dispatch(hall, 'tom', 5, 0, { kind: 'admit', target: 'bea' })
const invite = { kind: 'grant', holder: 'bea', until: 15, store: true }
hall = dispatch(hall, 'tom', 6, 1, invite)
assert.equal(allowed(hall, 'bea', 'store', 14), true)
assert.equal(allowed(hall, 'bea', 'store', 15), false)
assert.throws(() => dispatch(hall, 'tom', 16, 1, invite), /STALE_HALL/)
```

Two different protections are at work. The key expires at 15 even though no write occurred after time 6. A request submitted from revision 1 also conflicts with revision 2. Refreshing the view fixes the revision problem. Restoring access requires a new authorization with a future deadline.

## Keep related changes together

A hall has a revision for the entire hall and two independent revisions inside it. Use the outer revision in a menu that depends on both membership and keys. An office election can invalidate an item withdrawal even when the door was already open.

| Operation | Guild state | House state | Publication |
|---|---|---|---|
| Admit guest as member | Add a member | No key yet | One new hall revision |
| Grant access | Confirm membership | Issue or replace a key | One new hall revision |
| Remove member | Remove from roster and cancel open proposal | Revoke any live key | No intermediate state |
| Change leader | Promote steward, demote old leader, cancel proposal | Transfer custody and clear keys | Both leadership and ownership change together |
| Approve budget | Check distinct signers, matching decision and reserve | Unchanged | One award in the guild ledger |

The adapter invokes pure transformations with an explicit clock. If a later step throws, the original objects are untouched. Assign the new state only after the function returns. This works in a serialized loop. With parallel writers, calculate the candidate against a snapshot and compare its expected revision at durable commit. Two computations may each be valid independently while only one may commit.

## Distinguish the command, actor and result

- The client selects a hall, an action, an observed revision and the fields relevant to that action. Reject excess fields at your outer schema boundary. The domain functions consume the fields they need.
- Resolve the hall and actor from the current authenticated session and world state. Resolve the target record on the server and confirm proximity for interactions that require it. Choose a maximum lease duration on the server before issuing the deadline.
- Render only the requesting actor's current access and a public leader label in the ordinary view. Detailed member lists, pending grants and accounting records need their own permissions. A room observer rarely needs the full ledger.
- After a rejected or conflicting command, return a fresh private projection. Record an internal reason code. Avoid exposing whether a private hall or another character exists when the caller lacks access.

## Process restart and durable delivery

The lab replays the seed and **accepted** entries in order. The entry carries actor, server time, expected revision and normalized command. Incrementing the clock during replay can change which keys were live. Reuse the recorded time, then evaluate the first live read against current server time. A gap or reordering must stop recovery. Validate the expected final revision too, as a missing suffix may otherwise look like a shorter valid history.

A durable implementation can use a row for each hall and a second table for command receipts. Put a unique constraint on `(hall, actor, request)` and another on `(hall, nextRevision)` for the event log. In one transaction, check for an existing receipt and compare the normalized payload, perform the guarded revision change, persist the event and receipt, then commit. A connection failure after commit calls for a receipt lookup before resubmission. See the [SQLite exercise](../examples/storage/README.md) for an executable receipt pattern.

An internal award is a commitment. To deliver items in another service, enqueue an event with a stable key derived from guild, proposal number and grant slot in the same transaction. Have the receiving service record that key alongside its inventory edit. If the target has left the group, apply an explicit policy for existing commitments. Deleting an award to correct history would break budget conservation. Record a compensating entry instead.

## Checks before a live session

1. Open the same storage view on two clients. Revoke one visitor while their menu is visible. Recheck when withdrawing and observe that no inventory record changes.
2. Delay a grant approval until after an election. Verify that the old decision number cannot settle an unrelated proposal. Reopen the new leader's view.
3. Remove and readmit a visitor while their original key is still live. Confirm that they need a new key. Repeat at exactly the expiry timestamp.
4. Simulate two writes from the same revision with different operation IDs. Persist the first, reject the second and verify the accounting invariant.

Use a copy of a disposable world. No game credentials, assets or native hooks are included. Actual distance checks, ownership bindings, synchronization and in-game effects require separate integration tests.
