# SQLite recovery drill

[English](README.md) · [Português](README.pt-BR.md)

Use a standalone Node.js runtime with `node:sqlite` (22.14 or later on the 22.x line, or 24.x). Run from the repository root in PowerShell or a Linux shell. No install, network, game or production configuration is needed. Some versions print an experimental SQLite warning.

```sh
node examples/storage/demo.js
node --test examples/storage/storage.test.js
```

```json
{"liveTotal":5,"restored":{"total":7,"revision":1},"replay":true}
```

The first write adds seven units. A snapshot captures revision 1. A second write consumes two units. Recovery opens a **different file**, checks structure and history, then replays the first command. The restored total is seven, including the first write exactly once. Revision 2 occurred outside the recovery point and must be reconciled separately. Each script removes its private temporary directory on normal exit.

## Interface and contract

| Call in [ledger.js](ledger.js) | Semantics |
|---|---|
| `openLedger(path)` | Open or initialize a trusted local file. An unrelated schema or an unsupported version fails. |
| `read(owner)` | Return `{ total, revision }`, initially zero for an absent owner. |
| `apply({ owner, request, delta, expected })` | Both identifiers use 1–64 ASCII letters, digits, `-` or `_`. `expected` is the last known nonnegative revision. `delta` is a nonzero signed integer in ±1,000. Total stays within 0–1,000,000. |
| `snapshot(file)` | Run `VACUUM INTO` and check the result. Always choose a fresh, operator-controlled destination. |
| `verifySnapshot(file)` | Verify a closed copy read-only. Returns its receipt count. |
| `close()` | Release the connection in a `finally` block. |

## What to change before integrating

Resolve `owner` from a trusted session, derive `delta` from server policy and keep one stable request ID per intended action. On `replay: true`, the caller receives the **old receipt**. Read fresh state before repainting the UI. The sample keeps all receipts and never dispatches external side effects. A long-lived service needs retention rules, storage monitoring, authorization and a separate worker for blocking I/O.

See [storage protocol](../../13-database/README.md), [benchmark](../../17-performance/README.md) and [fault tests](../../19-testing/README.md).
