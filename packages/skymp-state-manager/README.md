# skymp-state-manager · Revisioned snapshots

[Português brasileiro](README.pt-BR.md) · [Integrated example](../../examples/operations/README.md)

Requires Node.js 22.14+ and no dependencies. Run `node --test` here. Save this example as `demo.mjs` beside `index.js` and run `node demo.mjs`.

```js
import { StateManager, ConflictError } from './index.js'

const store = new StateManager()
const first = store.write('room', 0, { seats: 3 })
const edit = store.read('room')
edit.value.seats--
store.write('room', edit.revision, edit.value)
try {
  store.remove('room', first)
} catch (error) {
  if (!(error instanceof ConflictError)) throw error
  console.log(error.actual, store.read('room').value.seats) // 2 2
}
```

## One writer per observed revision

A request reads a room, does asynchronous work and submits its observed revision with the new value. A competing write makes that revision stale. All checks and the final write are synchronous within one manager.

| Operation | Result |
| --- | --- |
| `read(key)` | Detached `{ revision, value }`, or `undefined` if absent |
| `write(key, expected, value)` | New positive revision. Use 0 to require absence |
| `remove(key, expected)` | True if removed. Absent plus expected 0 returns false |
| `size` | Number of live keys |

A mismatch throws `ConflictError` with `expected` and `actual`. Read again and check the business rule before resubmitting. Revisions advance across all keys in one instance. Deleting and recreating a key cannot revive an old positive revision. Zero only tests current absence.

## Data and limits

Keys have 1–128 UTF-16 code units. Store finite JSON values, dense arrays and ordinary records with enumerable own string data properties. Snapshots copy nested data on read and write. They reject accessors, cycles, class instances, shared buffers, nesting over 32 and more than 10,000 values. Repeated references become separate copies. Bound serialized bytes separately.

Remove session data at disconnect. A process restart loses state and resets revisions. Never reuse a revision across instances or trust a client-supplied key as proof of ownership. Multi-key balances and durable writes need a transactional store.

## Use from another project

From your consumer project, run `npm install /path/to/acervo/packages/skymp-state-manager` and replace `./index.js` with `@aetherius-labs/skymp-state-manager`. See [index.d.ts](index.d.ts) for types. Package code uses the [MIT license](LICENSE).
