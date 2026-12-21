# Deterministic delivery tests

[Português](README.pt-BR.md) · [API](index.d.ts) · [MIT](LICENSE)

Reproduce late, lost and duplicated messages on one logical clock. No sockets, timers or real sleeps. Run `node --test` from this folder on Node 22.14+ or save this example here as `try.mjs` and run `node try.mjs`.

```js
import { timeline } from './index.js'

const q = timeline({ start: 100, capacity: 8 })
q.send({ rev: 1 }, [40, 45])
q.send({ rev: 2 }, [5])
q.send({ rev: 3 }, [])
const [timeout] = q.send({ rev: 4 }, [90])
q.cancel(timeout)
console.log(q.advance(10).map(m => m.body.rev)) // [2]
console.log(q.advance(35).map(m => m.body.rev)) // [1, 1]
console.log(q.now, q.pending)                   // 145 0
```

`timeline({start:0, capacity:1024})` returns an isolated queue. The capacity is a positive count of pending deliveries. Use safe nonnegative integers in milliseconds. `send(body, delays=[0])` clones the payload separately for each delivery using [structuredClone](https://nodejs.org/api/globals.html#structuredclonevalue-options), schedules all copies relative to `now` and returns their IDs. An empty array drops the message. Prefer plain JSON. A clone failure, overflow or invalid delay leaves the queue unchanged.

`cancel(id)` returns whether a pending copy was removed. `advance(ms)` increments the clock and consumes every due `{id, at, body}` in time order, breaking ties by insertion. Use `advance(0)` to drain messages due now. IDs identify **deliveries**. Keep your domain request ID in the body so copies can be deduplicated. The simulator never infers packet loss rates, wall time or thread scheduling. It sorts on each enqueue, so keep test queues bounded. The [restart scenario](../../tests/replay.test.js) checks that a delayed copy cannot spend a second fee.
