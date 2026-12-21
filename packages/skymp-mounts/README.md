# Stable slots and mount leases

[Português](README.pt-BR.md) · [TypeScript](index.d.ts) · [Caravan lab](../../examples/caravan/README.md) · [Network design](../../11-networking/leases.md)

Give each stable slot a single responsible server. A rider can call one pack animal, change region, then return it. A worker may still report an older spawn after the rider has left. This reducer tells the worker precisely which old actor to remove.

Run `node --test` in this folder with Node.js 22.14+. Save this example beside `index.js` as `try.mjs` and run `node try.mjs`.

```js
import assert from 'node:assert/strict'
import {createStable, transition} from './index.js'

const initial = createStable({slot:'willow',owner:'mira',leaseMs:1000})
const linked = transition(initial, 0, {type:'connect',actor:'mira',region:'bay'})
const order = transition(linked.state, 5, {type:'summon',session:1,generation:0})
const ready = {...order.effects[0],type:'ack',outcome:'ready'}
const ride = transition(order.state, 15, ready)
assert.equal(ride.state.status,'active')
const stop = transition(ride.state, 20, {type:'store',session:1,generation:1})
assert.equal(stop.state.status,'stabled')
assert.deepEqual(transition(stop.state, 30, ready).effects,stop.effects)
```

## Boundaries and API

- `createStable({slot, owner, leaseMs})` creates one offline record. Identifiers use a lowercase ASCII initial followed by up to 47 lowercase letters, digits or hyphens. The positive lease duration defaults to 10,000 ms.
- `transition(state, now, event)` returns a frozen record containing `state`, `result` and `effects`. Time is a monotonic server value in integer milliseconds. The lease is valid until, but excluding, `until`. Invalid shapes, backward time and unsafe counters throw before any change.
- Read [event and result types](index.d.ts). Process the returned state and effects **even on denial** because the previous lease may have expired. Serialize all writes per slot. Deduplicate connection notifications upstream. A new accepted connection deliberately invalidates the previous one.

| Event | Required fields beyond type | Consequence |
|---|---|---|
| connect | actor, region | Check owner, retire previous lease, increment session. |
| disconnect | session | Invalidate the link and retire its mount. |
| summon / store | session, generation | Reserve the next generation or withdraw the current one. |
| travel | session, generation, region | A different region increments session, replacing a live reservation in the destination. |
| renew | session, generation, until | Check the observed deadline and renew the active lease until `now + leaseMs`. |
| tick / retry | none | Check expiry or resend an unconfirmed spawn without extending time. |
| ack | region, slot, generation, outcome | Accept ready, release on rejected, keep pending on unavailable. |

With a 100 ms lease expiring at 110 ms, a renewal at 20 ms sets the deadline to 120 ms. Reusing the old deadline returns `stale-deadline`. A second renewal at 20 ms with the updated deadline returns `unchanged`. At 120 ms the lease has already expired.

The host derives identity, session, position and destination. Only a trusted scene adapter should issue acknowledgements. The module never reads packets, persists records or calls game APIs. For restart recovery retain counters and use a time source comparable to saved deadlines, or retire old leases before accepting new traffic. The [license](LICENSE) applies to this package.
