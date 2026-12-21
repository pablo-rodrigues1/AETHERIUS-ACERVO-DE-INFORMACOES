# skymp-logger · Structured event logs

[Português brasileiro](README.pt-BR.md) · [Integrated example](../../examples/operations/README.md)

Requires Node.js 22.14+ and no dependencies. Run `node --test` here. Save this example as `demo.mjs` beside `index.js` and run `node demo.mjs`.

```js
import { createLogger } from './index.js'

const lines = []
const logger = createLogger({
  fields: ['durationMs', 'ok'],
  now: () => 42,
  sink: line => lines.push(line)
})
await logger.log('info', 'save.complete', { durationMs: 7, ok: true, player: 'omitted' })
console.log(JSON.parse(lines[0]).data) // { durationMs: 7, ok: true }
```

## Log contract

`createLogger({ fields, minLevel, now, sink })` accepts optional settings. `await logger.log(level, event, details)` passes a JSON string with `time`, `level`, `event` and `data` to the sink. The default sink prints one line. A custom file sink must append its own newline. The default clock is `Date.now` in milliseconds.

Levels ascend from `debug` to `info`, `warn` and `error`. The threshold defaults to `info`. Filtered entries return false. Successful writes return true. Invalid levels, invalid event names above the filter and sink failures reject the promise.

## Field selection

The default field list is empty. Choose up to 32 names. Events and field names start with an ASCII letter and accept letters, digits, dot, underscore or hyphen, up to 64 characters. Only own enumerable scalar data fields survive. Long strings over 256 UTF-16 code units, getters, objects and nonfinite numbers are omitted.

Use constant event names and numeric measures. An allowed field can still contain sensitive text. Never pass raw chat, account identifiers, credentials or request bodies. Apply retention controls in the downstream sink. Await each call for ordering within a task. An unavailable sink requires an explicit retry or failure policy.

## Use from another project

From your consumer project, run `npm install /path/to/acervo/packages/skymp-logger` and replace `./index.js` with `@aetherius-labs/skymp-logger`. See [index.d.ts](index.d.ts) for types. Package code uses the [MIT license](LICENSE).
