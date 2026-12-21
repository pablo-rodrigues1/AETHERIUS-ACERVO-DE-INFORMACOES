# skymp-progression

[Português](README.pt-BR.md) · MIT · ESM · Node.js ≥22.14

Define a progression curve by listing cumulative XP at each level. These example thresholds belong to an offline paper workshop. Bring your own curve and reward policy.

From this directory run `node --test`. Save the following as `try.mjs` next to `index.js` and run `node try.mjs`.

```js
import { createTrack, levelAt, grantXp } from './index.js'

const track = createTrack([0, 6, 15, 36])
console.log(levelAt(track, 5)) // 1
const result = grantXp(track, 5, 10)
console.log(result) // { xp: 15, previousLevel: 1, level: 3, untilNext: 21 }
```

## Reading the result

| Total XP | Level | XP until next level |
| --- | --- | --- |
| 0 | 1 | 6 |
| 6 | 2 | 9 |
| 15 | 3 | 21 |
| 40 | 4 | `null` |

- `createTrack(thresholds)` validates and freezes a copy once per configured curve. Start at zero and use strictly increasing safe integers. Empty, duplicate or fractional thresholds raise `RangeError`.
- `levelAt(track, xp)` returns the number of thresholds already reached. Its binary search takes logarithmic time in the number of thresholds. The lower boundary of each level is inclusive.
- `grantXp(track, xp, points)` accepts nonnegative total XP and a positive grant, both safe integers. It retains surplus XP beyond the final level and raises `RangeError('XP_OVERFLOW')` on unsafe addition.

The compiled array is recognized only by this module instance. Pass raw thresholds to `createTrack` again after deserialization or when crossing workers. A plain array raises `TypeError('UNCOMPILED_TRACK')` during lookup.

## Reward delivery

For a jump from 1 to 3, reward levels 2 and 3. Iterate from `previousLevel + 1` through `level` inclusive. Validate the source of each reward on the server and store XP and reward records atomically. Keep a unique record per actor, track version and unlocked level to prevent duplicate delivery. Use a separate idempotency key per XP grant, including grants that award no level.

Pin the curve version in each save. A migration must define how to reconcile already issued rewards when thresholds change. Run `node examples/workshop/demo.js` at the repository root for a staged XP grant alongside payment and inventory.
