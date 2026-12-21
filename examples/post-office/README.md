# Two-counter courier lab

[Português](README.pt-BR.md) · [Mail package](../../packages/skymp-mail/README.md) · [Design](../../12-gameplay-engineering/mail.md)

Juno sends a letter from the dock. Spar reserves the route and rides to the hall. Elva collects the envelope. The [demo](demo.js) deliberately sends two copies of the same deposit request using a [virtual clock](../../packages/skymp-test-kit/README.md).

## Run it

From the repository root on Node 22.14+ run these two commands. The first prints the JSON below. The second runs unit and integration tests.

```sh
node examples/post-office/demo.js
node --test examples/post-office/counter.test.js packages/skymp-mail/index.test.js
```

```json
{"station":"hall","copies":2,"counterVersion":3,"letters":1,"status":"received","paragraphs":2,"signed":true}
```

The author creates version 1. A courier claim advances it to 2. Both deposit attempts return the same receipt for version 3. Elva then collects version 4. This example logs counts and a signature flag and keeps the text out of the console.

## Follow the host adapter

[createCounter()](counter.js) returns `open(actor, station)` for **trusted host code**. Opening a counter replaces that character's previous visit. Closing a stale visit cannot cancel a newer one. Send `close()` on logout, movement out of range or menu teardown. The simulated roster uses one destination for everyone. Expand that rule before adding more towns.

| Visit | Commands | Reason to reject |
|---|---|---|
| `dock` | `send`, `take`, `release`, `collect` for returns | Only authors reclaim returns here. |
| `hall` | `deliver`, `return`, `collect` for arrivals | Only recipients can collect inbound mail. |

`board()` and `inbox()` give detached projections. `read(id)` requires a live visit and access. The [integration tests](counter.test.js) exercise both counter rules and stale handles. `renderLetter` is an optional DOM adapter. Its test uses a fake document. No UI renderer or live engine is required to run the tests.

**Try a change.** Increase the second delay, advance time only to the first delivery, let Elva collect, then deliver the delayed copy. Confirm that Spar sees the original receipt while Elva retains a single received letter. The test named “a repeated deposit and collection” demonstrates that ordering.
