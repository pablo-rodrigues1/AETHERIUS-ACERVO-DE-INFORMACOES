# Umber quarry

[Português](README.pt-BR.md) · [Server model](index.js) · [Worked guide](../../12-gameplay-engineering/quarry.md)

Three workers compete for two places to gather pigment. A painting studio buys pigment and a smith repairs tools. Run from the repository root on Node 22.14+.

```sh
node examples/quarry/demo.js
node --test examples/quarry/quarry.test.js
```

```text
uma NO_FREE_SLOT
{"sameReceipt":true,"stock":6,"reserved":1,"studioUnits":1,"credits":2,"condition":3,"revision":2}
```

The studio starts with 32 credits. The first sale leaves 28 in its account. Ria earns four and spends two with the smith. A delayed copy of her collection request receives the original receipt and leaves her repaired tool at revision two. Uma still holds a reservation when the simulation ends.

## Interface

Call `openQuarry()` from [index.js](index.js) once. Use `dispatch(actor, request, now, body)` with an authenticated worker (`ria`, `sol` or `uma`), a unique request string of 1–40 lowercase letters, digits, underscores or hyphens, and server milliseconds. Use only the fields below for each command.

| Body | Effect |
|---|---|
| `{kind:'reserve'}` | Reserve one unit. Read `after.ticket.id` on the receipt. |
| `{kind:'cancel',ticket:1}` | Release that worker's reservation. |
| `{kind:'collect',ticket:1,revision:0}` | Spend one stock and one tool point, receive one pigment. |
| `{kind:'sell',units:1}` | Transfer items to the studio and money back to the worker. |
| `{kind:'repair',units:1,revision:1}` | Pay the smith to restore the specified condition. |

A completed request returns `{request, kind, after}`. Replaying the same command returns the old receipt without ticking time. Use `view(actor)` to read current personal data as of the last clock advance. Bind that read to the requester's session. A different body on a completed key gives `REQUEST_CONFLICT`. Failed commands leave no receipt. `audit()` exposes every account and reservation for operator tests only.

This bounded exercise uses an in-memory receipt map for its lifetime. The map grows per successful request and resets on process exit. A deployed game needs durable receipts, bounded retention, spatial validation and an integration test with real actors. See [the failure cases](quarry.test.js).
