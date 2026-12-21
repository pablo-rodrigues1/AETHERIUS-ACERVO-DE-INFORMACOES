# Temporary effects with a logical clock

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Tests](index.test.js) · [MIT](LICENSE)

A weaker effect can recover when a stronger one runs out. Keep each source and its original deadline. Choose the visible subset whenever the game needs a projection. The host supplies time in whole milliseconds. This library never starts a timer.

Run `node --test` under Node.js 22.14+ in this directory. Save this snippet as `try.mjs` here and run `node try.mjs`.

```js
import { createEffects, applyEffect, advanceTo, dispel, selectEffects } from './index.js'

let state = createEffects([{group:'aura',slots:1}], 10)
state = applyEffect(state, {id:'mist',source:'lake',group:'aura',priority:2,durationMs:500})
state = applyEffect(state, {id:'star',source:'tower',group:'aura',priority:7,durationMs:100})
console.log(selectEffects(state).active[0].id) // star
state = advanceTo(state,110)
console.log(selectEffects(state).active[0].id) // mist
console.log(dispel(state,{source:'lake',group:'aura'}).rows.length) // 0
```

## API

| Call | Contract |
|---|---|
| `createEffects(limits, now = 0)` | One to 64 unique groups, each with 1–128 integer slots. Returns a frozen snapshot with `now`, `limits` and `rows`. |
| `applyEffect(state, grant)` | Supply a unique effect ID, source, group, priority and positive duration in milliseconds. The deadline is `now + durationMs`. A renewal of the same identity keeps the later deadline. |
| `advanceTo(state, timeMs)` | Use absolute, nondecreasing logical time. Remove all rows whose `until` is less than or equal to it. |
| `dispel(state, filter)` | Remove active and suppressed rows matching **all** specified fields among `id`, `source` and `group`. An empty filter is invalid. |
| `selectEffects(state)` | Return active and suppressed arrays. Fill slots in descending priority, then ascending ID for a deterministic tie. |

All names match `^[a-z][a-z0-9-]{0,47}$`. Priority is an integer between −32768 and 32767. Times are safe nonnegative integers. Limit one snapshot to 128 total effects, including suppressed ones. Resolving slots uses a sorted list, so plan for O(n log n) time per call. Each operation revalidates the old data. State transitions return new snapshots suitable for JSON serialization.

## Integration limits

- Suppressed effects continue to age. To stack two instances in a two-slot group, grant each a distinct ID. Conflicting source, group or priority on a live ID fails.
- Loading a saved snapshot requires its original logical timestamp. Advance after validation. A row already expired at the saved time is malformed.
- A second grant at a later instant may extend a deadline. Deduplicate commands in the host before granting, especially after a reconnect.
- The host owns allowed sources, durations and payloads. Check saved IDs against the correct catalog version. Structural validation cannot authenticate data.
- See [the combined exercise](../../12-gameplay-engineering/effects.md) and [the runnable lab](../../examples/apothecary/README.md).
