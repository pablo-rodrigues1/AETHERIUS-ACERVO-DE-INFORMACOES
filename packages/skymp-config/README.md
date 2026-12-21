# skymp-config · Validated environment settings

[Português brasileiro](README.pt-BR.md) · [Integrated example](../../examples/operations/README.md)

Requires Node.js 22.14+ and no dependencies. Run `node --test` here. Save this example as `demo.mjs` beside `index.js` and run `node demo.mjs`.

```js
import { parseConfig } from './index.js'

const config = parseConfig({
  LIMIT: { type: 'integer', min: 1, max: 80 },
  READY: { type: 'boolean', default: false },
  REGION: { type: 'enum', values: ['north', 'south'] }
}, { GATE_LIMIT: '20', GATE_REGION: 'north' }, 'GATE_')
console.log(config.LIMIT, config.READY, config.REGION) // 20 false north
```

## Startup contract

`parseConfig(schema, source, prefix?)` reads a mapping such as `process.env`. It returns a frozen, prefix-free object. A key without a default is required. Undefined means absent. Only string inputs are accepted. Typed defaults must already meet the same constraints and are validated even when overridden.

| Rule | Accepted inputs |
| --- | --- |
| `integer` | Safe decimal integer, optional minus, no leading zero padding. Inclusive optional `min` and `max` |
| `boolean` | Exactly `true` or `false` |
| `enum` | Exact member of the nonempty string list `values` |
| `string` | Nonblank text. Whitespace is preserved |

Declare uppercase ASCII names starting with a letter, then letters, digits or underscores, up to 64 characters. The prefix defaults to `SKYMP_` and must end in an underscore. Unknown settings within this case-sensitive namespace throw. Other names are ignored. Give each service a distinct prefix.

## Deployment

Parse before starting listeners. A spelling mistake fails startup without printing the raw value. For reloads, parse the complete replacement first. Validate relationships between fields separately, for instance whether two ports collide. Keep secrets out of printed config. The library does not load files or modify the environment.

## Use from another project

From your consumer project, run `npm install /path/to/acervo/packages/skymp-config` and replace `./index.js` with `@aetherius-labs/skymp-config`. See [index.d.ts](index.d.ts) for types. Package code uses the [MIT license](LICENSE).
