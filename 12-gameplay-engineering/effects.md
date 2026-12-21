# Temporary powers, cures and consistent attributes

[Português](effects.pt-BR.md) · [Gameplay](README.md) · [Run the quarry](../examples/apothecary/README.md) · [Effect API](../packages/skymp-effects/README.md) · [Attribute API](../packages/skymp-attributes/README.md)

A player drinks a tonic while standing in a magical fog. Another tonic takes precedence. What should the player see when the second expires? Answer this by preserving the source of every effect, resolving priority and rebuilding the attribute from permanent inputs. This exercise runs independently of the game. The deployment notes are a design for a new host.

## 1. Trace a result all the way to the inventory

Run `node examples/apothecary/demo.js` from the project root. In [the lab code](../examples/apothecary/index.js), look for `issue`, `tick` and `inspect`. Follow the action at 1000 ms.

1. A previous amber dose occupies the lens slot until 8000 ms. The server already owns the quarry fog and its deadline.
2. The new brew exchanges one reed and one flake for a prism dose. The drink is a separate command. A disconnect between them should leave a dose in the bag.
3. Drinking prepares a new effect snapshot and a one-unit debit. If the actor has no dose, the exchange throws. Discard the proposed snapshot. The old state still owns all of its effects.
4. One lens fits. Prism has priority 3 and amber has priority 1. Amber stays in the book and keeps its deadline. The fog occupies a separate group.
5. Sight starts at 60. Prism adds 24 points. The fog subtracts 2500 basis points from the adjusted value, giving 84 × 0.75 = 63. After 2000 ms the prism expires. Amber returns with 5000 ms left, restoring 72 × 0.75 = 54.
6. The rinse removes only rows from the quarry in the haze group. Sight becomes 72. If the fog already expired, the rinse stays in the inventory.

A naïve rollback that removes the prism by subtracting 24 from the displayed 63 gives 39. This loses the earlier lens and ignores the order of percentage changes. Rounding and caps make inverse arithmetic even less reliable.

## 2. Change the stacking policy

Try a hill with two equipment slots and a separate weather slot. The code below is a complete offline exercise. Save it as `hill.mjs` at the repository root, run `node hill.mjs`, then remove the temporary file before running repository checks. The assertions verify two branches from the same saved state.

```js
import assert from 'node:assert/strict'
import { createEffects, applyEffect, advanceTo, selectEffects, dispel }
  from './packages/skymp-effects/index.js'
import { evaluateAttribute } from './packages/skymp-attributes/index.js'

const rules = {base:37,min:0,max:49}
const terms = new Map([
  ['crown',{flat:9}], ['badge',{flat:5}], ['cloud',{bps:-2000}]
])
const limits = [{group:'gear',slots:2},{group:'weather',slots:1}]
const row = (id,group,source,durationMs) => ({id,group,source,durationMs,priority:1})
let state = createEffects(limits,400)
state = applyEffect(state,row('crown','gear','case',1500))
state = applyEffect(state,row('badge','gear','pack',2000))
state = applyEffect(state,row('cloud','weather','hill',2500))

function read(s) {
  const mods = selectEffects(s).active.map(({id}) => ({id,...terms.get(id)}))
  return evaluateAttribute(rules,mods)
}

assert.equal(read(state).value,41)
const saved = JSON.stringify(state)
const clear = dispel(state,{source:'hill'})
assert.equal(read(clear).raw,51)
assert.equal(read(clear).value,49)
const loaded = advanceTo(JSON.parse(saved),1900)
assert.equal(read(loaded).value,34)
assert.equal(read(advanceTo(loaded,2900)).value,37)
```

The starting calculation rounds 51 × 0.8 to 41. Clearing the weather would expose 51 points, capped to 49. Reopening the original snapshot and advancing to 1900 ms instead removes the crown. The badge still contributes five points, so 42 × 0.8 rounds to 34. Both timelines originate from the same checkpoint.

Change the number of gear slots to one. Badge sorts before crown on a priority tie. The starting value becomes 34 and the clear-weather result becomes 42. Adjust the corresponding assertions. Give the crown a higher priority and verify that the badge returns when the crown expires. Prefer explicit priorities when design intent matters. Alphabetical order is only the fallback.

## 3. Decide what survives disconnection

| Policy | On save | On reconnect | Example |
|---|---|---|---|
| Online time | Keep the logical clock with the effect rows. | Resume that clock and accrue only connected time. | A rented tool with a usage allowance. |
| World time | Also persist the world tick at save. | Advance by authoritative elapsed world time. | A region-wide storm. |
| Instance time | Associate the clock with an encounter ID. | Restore only if the original encounter is still valid. | A blessing within a single room. |

Use one time base per effect book. If a character can have both online and world effects, advance two books independently, then combine selected terms with disjoint IDs. A monotonic clock measured since process start cannot be compared directly with a new process's clock. Persist the logical offset and restore from a trusted reference. Ignore client timestamps when deciding whether a dose is still active.

For real storage, include the actor ID, schema version, catalog revision, logical time, effect rows, inventory, character revision and request receipt. Validate names and effect definitions against the stored catalog revision. When migrating a removed ID, decide whether to expire it, convert it or suspend loading for review. Treat a load error as a recovery event. An empty fallback could erase a penalty or another player's grant.

## 4. Adapt the reducer to a server

- Bind identity to the host session. The simulated command contains only `seq`, `kind` and `item`. Resolve workbench access, item ownership, effect source, recipe revision and cooldown on the server.
- Advance time from a trusted clock before evaluating the request. In the lab, successful commands advance `seq` and ticks leave it unchanged. Use a separate monotonically increasing view revision for the UI. Two views at the same command sequence can have different time-dependent values.
- Serialize updates per actor. In a shared database, compare the current character revision and write the inventory, effects, receipt and pending projection together. The [SQLite exercise](../examples/storage/README.md) demonstrates retry behavior. A transaction in a database cannot directly roll back an external engine call.
- For repeated requests return a committed receipt. The lab remembers the most recent successful command. A real host needs idempotency keys scoped by character, session generation and operation, retained for the entire retry window.
- Send [a validated snapshot](../14-ui-development/README.md) only after commit. An observer may need an animation or silhouette. Do not publish the inventory, hidden effects or the full calculation to other players.
- For many actors, schedule the next deadline instead of recomputing every book every frame. Include the actor version and deadline in each wake-up. A renewal makes a previously scheduled wake-up stale. Compare the current row before expiring anything.

## 5. Diagnose mistakes

| Symptom | First observation | Corrective experiment |
|---|---|---|
| An effect persists forever | Inspect the clock unit and original `until`. | Advance exactly to the deadline without issuing another command. |
| The wrong tonic wins | Inspect priority, slots and duplicate IDs. | Reverse grant order and compare selected IDs. |
| A cure removes another player's effect | Inspect the filter fields. | Place two sources in one group, then dispel just one source. |
| Reconnecting increases sight | Inspect the permanent input and saved effects. | Restore the same snapshot twice and compare the reports. |
| Delayed messages extend a bonus | Inspect the accepted command sequence. | Resend the same drink after expiry using [the simulator](../packages/skymp-test-kit/README.md). |
| A client displays a stale penalty | Compare the command sequence with the view revision. | Expire an effect between two otherwise identical snapshots. |

Run `node --test examples/apothecary/lab.test.js` for the integration cases. For a manual game test, use a disposable profile and two players. Give the effect to one actor, observe what the other can see, disconnect before expiry, reconnect and compare both views to the authoritative clock. Record versions, the chosen offline-time policy and the expected and observed results separately.
