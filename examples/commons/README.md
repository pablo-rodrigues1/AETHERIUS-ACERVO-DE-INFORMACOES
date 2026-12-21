# The cartographers' shared hall

[Português](README.pt-BR.md) · [Integration guide](../../12-gameplay-engineering/commons.md) · [Source](hall.js)

A mapmaking society shares a storage room. A member uses a temporary key. Two officers approve a grant. When a new leader takes custody of the hall, a key that still has time left stops working. Run from the repository root with Node.js 22.14+.

```sh
node examples/commons/demo.js
node --test examples/commons/hall.test.js
```

```json
{"leader":"rui","owner":"rui","remaining":76,"storage":[true,false],"restoredRevision":7}
```

## Read the trace

| Hall revision | Event | Result |
|---|---|---|
| 0–3 | Elin registers Rui and Vera, then appoints Rui. | Two officers and one member. |
| 4 | Elin grants Vera storage access. | Vera can store items until time 500, unless ownership changes. |
| 5–6 | Rui proposes 14 units for Vera. Elin approves. | 76 units remain and one award is recorded. |
| 7 | Elin hands leadership to Rui at time 8. | Rui takes custody. Every guest key expires immediately through revocation. |

The [demo](demo.js) checks equality after reconstructing the accepted operations from a JSON round trip. The [integration tests](hall.test.js) use the [message simulator](../../packages/skymp-test-kit/README.md) to replay a delayed approval. If you remove the final transition, Vera should still have storage access at time 9. If you change the second approval to Rui, the grant must fail.

The lab runs offline, one hall per state object. Identity, timing and commands are synthetic. It has no native door, database or network adapter. Use the current state for each access decision. Never treat a successful door check as ongoing authorization to retrieve an item.
