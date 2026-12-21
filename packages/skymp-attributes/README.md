# Attribute calculations you can explain

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Tests](index.test.js) · [MIT](LICENSE)

When two players compare their displayed attributes, an audit should explain how a base value, equipment and temporary effects led to the final number. This pure function returns the exact terms used in that calculation. Store the permanent inputs separately and recalculate after each equipment change or expiry.

Use Node.js 22.14+ in the package directory. Run `node --test`. For the example, save `try.mjs` here and run `node try.mjs`.

```js
import { evaluateAttribute } from './index.js'

const report = evaluateAttribute({base:80,min:0,max:120}, [
  {id:'oak',flat:20,bps:1500},
  {id:'bee',bps:1000}
])
console.log(report.adjusted, report.raw, report.value, report.cappedBy)
// 100 125 120 max
```

## One calculation

`evaluateAttribute(bounds, modifiers = [])` takes a single attribute and up to 256 named terms. All quantities are safe integers. A modifier has a unique `id` of 1–48 lowercase ASCII letters, digits or hyphens starting with a letter. At least one of `flat` or `bps` must be nonzero. One basis point is 0.01 percentage point.

| Step | Report fields | Example |
|---|---|---|
| Permanent input | `base`, `min`, `max` | 80, 0, 120 |
| Terms ordered by ID | `terms` | bee then oak |
| Aggregate | `flat`, `bps` | +20, +2500 |
| Add all points | `adjusted` | 80 + 20 = 100 |
| Scale once and round | `raw` | 100 × 12500 / 10000 = 125 |
| Apply bounds once | `value`, `cappedBy` | 120, max |

The rate contributions add. A +15% and a +10% term yield +25% together. Intermediate multiplication uses integers of arbitrary precision. Half ties round away from zero, so −1.5 becomes −2. The final report is a frozen JSON-compatible object. A value equal to a limit has `cappedBy: null` unless rounding left it beyond that limit.

## Failure policy

Inverted limits, unknown fields, duplicate IDs, an aggregate below −10000 basis points and unsafe report totals throw. A clamp cannot conceal overflow. A permanent base can be outside bounds and is clamped after modifiers. Pick one unit per attribute, validate your data at startup and convert decimal designer inputs before calling. Keep the full breakdown on the server if it includes concealed sources.

The [timed effects exercise](../../12-gameplay-engineering/effects.md) shows how to supply only the currently selected terms. The [apothecary scenario](../../examples/apothecary/README.md) exercises the full calculation with synthetic data.
