# 13 · Persisting multiplayer commands

[English](README.md) · [Português](README.pt-BR.md)

[Consignment market](market.md)

A player confirms an action, loses the connection and tries again. The server must be able to answer two questions independently. Did this command commit? What is the current state? A single `lastSavedAt` timestamp cannot answer both. The [SQLite lab](../examples/storage/README.md) implements a teaching protocol for a generic counter. Run it under standalone Node.js, outside the game process.

```sh
node examples/storage/demo.js
node --test examples/storage/storage.test.js
```

## Model the write boundary

`counters` stores one materialized state per stable `owner`. `receipts` stores every accepted change. Its primary key `(owner, request)` assigns one meaning to an operation. The separate unique index `(owner, revision)` orders writes. The foreign key ties history to a current counter. For a character with several resources, scope both keys by world, character and resource. Avoid transient connection IDs that can be reused after logout.

1. Authenticate and authorize the action. Validate the request and derive the amount at the server.
2. Acquire the write transaction with `BEGIN IMMEDIATE`. Keep network calls outside it.
3. Look up the receipt **before** comparing revisions. A matching retry returns its original result. Changed input under the same key fails.
4. For a new request, compare the expected revision, check the resulting range and update the counter. Insert the receipt in the same transaction.
5. Commit before acknowledging. If either write fails, roll back. A lost reply can be retried with the same key and original parameters.

## Reconcile a closed copy

Run these queries on the lab schema in a SQLite client. Expect `ok`, then no rows for either subsequent check. The complete verifier also checks each historical running balance. A valid file can still contain logically incorrect balances.

```sql
PRAGMA integrity_check;
PRAGMA foreign_key_check;
SELECT c.owner, c.total, c.revision
FROM counters c LEFT JOIN receipts r ON c.owner = r.owner
GROUP BY c.owner, c.total, c.revision
HAVING c.total <> coalesce(sum(r.delta), 0)
   OR c.revision <> count(r.request)
   OR c.revision <> coalesce(max(r.revision), 0);
```

## Resolve conflicts explicitly

| Outcome | Action |
|---|---|
| `STALE_REVISION` | Fetch current state. Ask the user to confirm a changed decision before creating another request. |
| `REQUEST_CONFLICT` | Reject reuse. Check where the client lost its original command. |
| `SQLITE_BUSY` | Bound retries in the caller with a deadline and backoff. A busy loop blocks other sessions. |
| `HISTORY_MISMATCH` | Quarantine the copy. Compare an earlier backup and reconcile missing changes. |

## Adapt to your deployment

SQLite serializes writes. Keep this file on local storage. The lab uses the default rollback journal on fresh files and requests `synchronous=FULL`. If evaluating WAL, first verify the bundled SQLite release against current upstream advisories, keep connections on the same host and measure checkpoint behavior with long readers. Copying just the active main file can lose committed data. Use a managed snapshot and rehearse [recovery](../18-devops/README.md).

For external effects, write a pending delivery record with the state change, dispatch after commit and make the receiver deduplicate by delivery ID. A crash between sending and marking the record delivered may repeat the delivery. Retain deduplication records at least as long as the retry and restore horizon. For migrations, test a copy, gate on the exact previous `user_version`, apply DDL and version change together, then verify before reopening writes. This lab rejects unknown schemas.

[Node SQLite](https://nodejs.org/download/release/v22.14.0/docs/api/sqlite.html) · [Transactions](https://sqlite.org/lang_transaction.html) · [PRAGMA](https://sqlite.org/pragma.html) · [WAL](https://sqlite.org/wal.html) · [VACUUM INTO](https://sqlite.org/lang_vacuum.html) · [SQLite file safety](https://www.sqlite.org/howtocorrupt.html)
