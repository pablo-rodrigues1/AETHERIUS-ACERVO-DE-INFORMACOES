# skymp-ui-bridge

[Português](README.pt-BR.md) · [HUD lab](../../examples/hud/README.md) · [Integration guide](../../14-ui-development/README.md)

Transport-independent **full snapshots** for an overlay. A late frame cannot roll a display backwards. Gaps are allowed, so never send increments, purchases or other operations through this channel.

## Try it

Use Node.js 22.14+ and ESM. Run `node --test` here. Save this next to `index.js` as a local `.mjs` file or import the module by relative path from your project. No registry install is required.

```js
import { createChannel } from './index.js';

const valid = n => Number.isInteger(n) && n >= 0 && n <= 100;
const producer = createChannel('station.charge', valid);
const view = createChannel('station.charge', valid);
const wire = producer.encode(4, 75);
console.log(view.receive(wire)); // { ok: true, seq: 4, data: 75 }
console.log(view.receive(wire)); // { ok: false, reason: 'stale' }
```

## Contract

| Export | Behavior |
| --- | --- |
| `createChannel(name, guard)` | Name matches `^[a-z][a-z0-9.-]{0,47}$`. Supply a pure synchronous predicate returning literal true. TypeScript type predicates narrow the success type. |
| `encode(seq, data)` | Returns JSON with exactly `v:1`, `channel`, `seq`, `data`. Caller allocates a positive safe integer. Encoding does not advance the receive cursor. |
| `receive(unknown)` | Accepts a string. Success commits the cursor and returns the decoded snapshot. Refusals preserve the cursor. |
| `MAX_UNITS` | 8192 UTF-16 code units for the entire JSON string. Check transport byte limits separately. |
| `browserScript(wire)` | Returns a fixed event dispatch with a quoted string for a trusted local page. Listen for `EVENT_NAME` and pass `event.detail` to `receive`. |

Handle `type`, `size`, `json`, `shape`, `version`, `channel`, `stale` and `payload` failures explicitly. Predicate exceptions on the receiver become `payload`. Invalid configuration, encoding or script construction can throw TypeError or RangeError. Pass plain JSON data. Objects with a custom `toJSON` are converted by JSON.stringify before validation. Avoid getters and custom prototypes.

Use one receiver per stream, direction and session. Dispose old listeners and isolate old transport traffic before resetting. The cursor only orders snapshots. It provides no identity, authorization, persistence, delivery confirmation or protection against forged data. See [MIT terms](LICENSE).
