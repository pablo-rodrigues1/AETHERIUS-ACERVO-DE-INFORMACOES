# 19 · Proving a multiplayer change survives failure

[English](README.md) · [Português](README.pt-BR.md)

Start with an observable invariant. A repeated command must produce a single committed change per actor and request ID, even when the reply is lost. A successful local test covers this protocol within one database. Native loading, transport and actual player experience need separate evidence.

## Reproduce the automated checks

Use a standalone Node.js build with SQLite from the repository root. The first command reports the actual runtime. The second runs the complete storage suite. The third isolates the interrupted transaction case. In the last run, only matching tests should execute.

```sh
node -p "JSON.stringify({node:process.version,platform:process.platform,sqlite:process.versions.sqlite})"
node --test examples/storage/storage.test.js
node --test --test-name-pattern="receipt failure" examples/storage/storage.test.js
```

The [tests](../examples/storage/storage.test.js) use temporary files per case. They deliberately create contention with an open write transaction rather than relying on sleeps or timing races. A temporary trigger interrupts receipt insertion after the tentative update. The test checks that the total remains unchanged and the retry performs the first successful write.

| Risk | Controlled stimulus | Required observation |
|---|---|---|
| Reply lost | Reopen, then repeat a command after a second change. | Historical receipt returns and newer state survives. |
| Wrong correlation | Keep key, modify amount or expected revision. | The original receipt remains valid. The changed command fails. |
| Invalid input | Supply fractions, negative outcome or malformed identifiers. | No state is created. |
| Two writers | Hold a write transaction on another connection. | Busy error, then successful retry after release. |
| Stale decision | Two connections submit distinct changes against revision zero. | Exactly one revision commits. |
| Backup damage | Change totals on a copy or supply a partial file. | Verification rejects the copy before use. |
| Schema drift | Supply foreign tables or a future version. | Opening fails without an automatic downgrade. |

## Plan an in-game acceptance run

Use two authorized test accounts in an isolated world and an adapter you control. The following is a manual plan for your own integration. The standalone counter has no game connection.

1. Freeze versions and start from a known fixture. Confirm both clients see the expected room revision.
2. Have A perform one permitted action. Observe the committed revision on A and B. Hide the first reply in a test adapter and repeat the same request. Count receipts and visible effects separately.
3. Remove B’s role while its menu remains open. Confirm B’s next action is refused and no new revision appears. Restore the test role.
4. Disconnect A, change state through B, then reconnect A. Confirm A discards stale state and receives the latest authorized view.
5. Restart the isolated service cleanly. Check both clients, the receipt count and the restored revision. Repeat with a [recovery copy](../18-devops/README.md) and record the exact recovery point.

## Record reproducible evidence

For every failure, keep the smallest synthetic fixture, exact command, commit, OS, runtime, expected and observed result and sanitized correlation ID. Re-run the same case after the fix, then the entire suite. Record `passed`, `failed` or `unverified` per environment. Keep unstable timing experiments in the [performance report](../17-performance/README.md), separate from deterministic correctness checks. A rollback triggered inside SQLite does not simulate power loss or failed hardware.

[Node test runner](https://nodejs.org/download/release/v22.14.0/docs/api/test.html) · [SQLite transactions](https://sqlite.org/lang_transaction.html) · [SQLite checks](https://sqlite.org/pragma.html)
