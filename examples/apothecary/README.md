# The glass quarry · an offline alchemy lab

[Português](README.pt-BR.md) · [Implementation](index.js) · [Design exercise](../../12-gameplay-engineering/effects.md)

A scout in a quarry sees through a supernatural glass fog. Brew two lenses, observe the stronger one temporarily replacing the first, then clear just the fog. The loop uses [recipes](../../packages/skymp-crafting/README.md), [inventory](../../packages/skymp-inventory/README.md), [effect slots](../../packages/skymp-effects/README.md) and [attribute calculations](../../packages/skymp-attributes/README.md). The test harness also uses the [message timeline](../../packages/skymp-test-kit/README.md).

Run in the repository root under Node.js 22.14+. No game or network is involved.

```sh
node examples/apothecary/demo.js
node --test examples/apothecary/lab.test.js
```

| Clock in ms | Operation | Active sources | Sight |
|---|---|---|---|
| 0 | Enter the quarry | fog | 45 |
| 0 | Brew and drink amber | amber + fog | 54 |
| 1000 | Brew and drink prism | prism + fog | 63 |
| 3000 | Prism expires | amber + fog | 54 |
| 3000 | Brew and drink rinse | amber | 72 |
| 8000 | Amber expires | none | 60 |

## Reproduce a late duplicate

In the example directory, save the snippet as `trial.mjs` and run `node trial.mjs`. Success produces no output.

```js
import assert from 'node:assert/strict'
import { openLab, issue, tick, inspect, ownerView } from './index.js'

const start = openLab()
const brewed = issue(start, {seq:1,kind:'brew',item:'amber'})
const drink = {seq:2,kind:'drink',item:'amber'}
const dosed = issue(brewed,drink)
const before = tick(dosed,7999)
assert.equal(inspect(before).sight.adjusted,72)
assert.equal(ownerView(before).sight,54)
const expired = tick(before,8000)
assert.equal(issue(expired,drink),expired)
assert.equal(ownerView(expired).sight,45)
```

## Commands and trust

`openLab()` creates one actor with five reeds, five dew drops and one flake. A single brew of amber costs two reeds and one dew. Prism costs one reed and one flake. Rinse costs two dew drops. `issue` accepts exactly three fields on a parsed JSON object. The next successful sequence number must be the last plus one, starting at 1. The only operation names are `brew` and `drink`. A duplicate of the most recent successful command returns the current state, even if the clock advanced. A conflicting reuse or older number throws. A rejected command does not consume a sequence.

`tick` uses an absolute server time. `inspect` includes hidden effects and the audit report. `ownerView` returns only sequence, current time, active IDs and sight. Never infer identity from these fields. The example assumes serialized calls per actor and a trusted, in-memory catalog. A real deployment needs session binding, inventory persistence, a receipt policy across process restarts and separate testing of the visual projection in the game.
