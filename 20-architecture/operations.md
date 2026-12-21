# Operating a revisioned admission gate

[Architecture](README.md) · [Português brasileiro](operations.pt-BR.md) · [Run the example](../examples/operations/README.md)

A moderator pauses new admissions while a region is under maintenance. Current players stay connected. The example implements the operator command locally. A deployment still needs an admission hook, an identity provider, persistence and an operator view.

## Draw the consistency boundary

The authority owns one record per region. An operator reads `{ revision, value }` and sends a desired boolean plus the revision displayed. The server resolves the role and region from the session. It applies the policy, validates the boolean and compares the revision in the same operation that writes the record. Return the accepted revision to the operator. A stale editor must reload before deciding whether the requested change still makes sense.

| Boundary | Owner | Recovery signal |
| --- | --- | --- |
| Process startup | [Config parser](../packages/skymp-config/README.md) | Unknown or malformed settings stop startup |
| Command | [Role policy](../packages/skymp-permissions/README.md) | Denial leaves the stored revision unchanged |
| Commit | [State manager](../packages/skymp-state-manager/README.md) | A conflict carries expected and actual revisions |
| Presentation | [Event bus](../packages/skymp-event-bus/README.md) | Failed listeners are counted after remaining deliveries |
| Telemetry | [Structured logger](../packages/skymp-logger/README.md) | Sink failure must be visible independently of admission state |

Define when admission takes effect. For strict closure, check the gate and reserve the seat inside the same serialized operation. A check followed by a separate asynchronous reservation leaves a window for closure. Existing sessions, reconnects and staff exemptions need explicit policies. An unavailable authority should leave a new admission pending or rejected according to a documented rule.

## Reproduce reordered delivery

The bus serializes listeners within one emission. A second emission can finish sooner. This ESM drill delays one logging call and records the order received by the view. Run from the root through `node --input-type=module` on standard input.

```js
import { createGate } from './examples/operations/index.js'

let resume
const wait = new Promise(resolve => { resume = resolve })
const seen = []
const gate = createGate({
  sink: line => JSON.parse(line).data.revision === 2 ? wait : undefined,
  notify: ({ revision }) => seen.push(revision)
})

const first = gate.set(['operator'], { expected: 1, open: true })
await gate.set(['operator'], { expected: gate.read().revision, open: false })
resume()
await first
console.log(seen, gate.read()) // [3, 2] { revision: 3, value: { open: false } }
```

The newest committed value is closed. A view applying the last arrival blindly would display open. Retain the last applied revision per region and discard older snapshots. After a reconnect, fetch a complete snapshot from the authority. If using local counters, reset the comparison on a verified authority restart. Persist a generation identifier for long-lived projections. The sample counter spans multiple keys, so missing numbers alone do not prove message loss.

## Move to a shared store

This PostgreSQL exercise uses temporary tables in one fresh session. It illustrates a migration target and requires separate database validation. The JavaScript demo stays in memory. The [conditional update](https://www.postgresql.org/docs/current/sql-update.html) and insertion of the outgoing change form one statement. Under [Read Committed](https://www.postgresql.org/docs/current/transaction-iso.html), a concurrent update rechecks its condition against the updated row after a conflicting writer commits.

```sql
CREATE TEMP TABLE gate (
  region text PRIMARY KEY,
  is_open boolean NOT NULL,
  revision bigint NOT NULL CHECK (revision > 0)
);
CREATE TEMP TABLE pending_change (
  region text NOT NULL,
  revision bigint NOT NULL,
  is_open boolean NOT NULL,
  PRIMARY KEY (region, revision)
);
INSERT INTO gate VALUES ('harbor', false, 1);

PREPARE set_gate (text, bigint, boolean) AS
WITH changed AS (
  UPDATE gate
     SET is_open = $3, revision = revision + 1
   WHERE region = $1 AND revision = $2
   RETURNING region, revision, is_open
)
INSERT INTO pending_change (region, revision, is_open)
SELECT region, revision, is_open FROM changed
RETURNING region, revision, is_open;

EXECUTE set_gate('harbor', 1, true);
EXECUTE set_gate('harbor', 1, false);
SELECT * FROM pending_change;
DEALLOCATE set_gate;
```

Expect one queued row for revision 2. No returned row on the second command means the region was missing or the revision no longer matched. If a queue insertion fails, the update fails with it. In a deployment, use permanent tables. Keep the revision increasing across restarts and avoid recycling the same region identifier.

A dispatcher reads pending rows, sends them, records acknowledgments and retries after transient errors. Failure after sending but before recording acknowledgment permits duplicates. Consumers should deduplicate on region and revision. Use a request ID and durable command receipt if operators need an exact result after losing their connection. See the [transactional outbox design](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).

## Rehearse recovery

1. Start two edits from the same revision. Confirm one accepted change, one conflict and one event.
2. Disconnect the logging sink. Confirm the committed flag remains readable and the caller sees `delivered: false`. The demo reports a count only. Persistent retry needs a durable queue and per-destination status.
3. Delay the first notification as above. Verify the operator view still shows revision 3 after receiving revision 2.
4. Restart the process. The demo returns to its configured default. A durable deployment should read the stored revision before accepting new players.
5. Roll back a mistaken closure by writing the prior boolean against the latest revision. Keep the new revision and history. Track denial counts, conflicts, oldest queued change and consumer lag separately.
