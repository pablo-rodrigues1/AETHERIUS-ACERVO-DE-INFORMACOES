# skymp-event-bus · Ordered local events

[Português brasileiro](README.pt-BR.md) · [Integrated example](../../examples/operations/README.md)

Requires Node.js 22.14+ and no dependencies. Run `node --test` here. Save this example as `demo.mjs` beside `index.js` and run `node demo.mjs`.

```js
import { EventBus } from './index.js'

const bus = new EventBus()
const session = new AbortController()
bus.on('area.enter', ({ zone }) => console.log(zone), { signal: session.signal })
bus.on('area.enter', async () => console.log('welcome'), { once: true })

console.log(await bus.emit('area.enter', { zone: 'harbor' })) // 2
session.abort()
console.log(bus.count('area.enter')) // 0
```

## Contract

Use this bus for in-process reactions after a domain change. The example ties one handler to the lifetime of a connection. Keep the controller on the server and abort it on disconnect.

- `on(name, handler, { once?, signal? })` registers a distinct subscription and returns `off()`. It returns true only on the first successful removal. An already aborted signal registers nothing.
- `count(name)` returns the current subscription count. Event names must be nonblank strings.
- `await emit(name, payload)` calls a snapshot of the listeners in registration order. Each finishes before the next starts. Removed listeners are skipped. New listeners wait until a later emit. A one-shot subscription is removed before its handler starts, including recursive emits.
- The returned number counts successful deliveries. If handlers throw or reject, the remaining handlers still run. The returned promise rejects with `AggregateError` containing failures in invocation order.

## Integration boundary

The bus shares the payload by reference. Pass small immutable records without player secrets. Separate emits can overlap, and a slow listener delays that emission. A disconnect does not cancel work already in progress. Use a dedicated queue with timeouts for remote calls.

When delivery fails after a write, record the event ID and retry only the failed work. Replaying a state-changing command could duplicate its effects. There is no persistence or cross-process delivery here.

## Use from another project

From your consumer project, run `npm install /path/to/acervo/packages/skymp-event-bus` and replace `./index.js` with `@aetherius-labs/skymp-event-bus`. See [index.d.ts](index.d.ts) for types. Package code uses the [MIT license](LICENSE).
