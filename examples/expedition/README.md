# Salt Marsh Observatory · cooperative encounter

[Português](README.pt-BR.md) · [Source](index.js) · [Test cases](expedition.test.js)

Can a player disconnect to dodge a hit? Can a delayed attack spend a second turn? This offline simulation answers both questions with an explicit server clock. Mira lights a signal flare while Noa clears two creatures from an observatory. The [demo](demo.js) uses the [test kit](../../packages/skymp-test-kit/) to deliver the same command three times. Use Node.js 22.14+ from the repository root.

```sh
node examples/expedition/demo.js
node --test examples/expedition/expedition.test.js
```

### Read the replay

| Time | Server observation | Effect |
|---|---|---|
| 0 ms | Mira fires a flare. Noa hits the reed moth. | Bonus adds 2 to 4 damage. The moth has 1 HP. |
| 100 ms | The first duplicate arrives. | `replay`, no damage. |
| 240 ms | Noa disconnects. | The character stays in the room. |
| 500 ms | Mira finishes the moth. | Only the brass crane can retaliate. |
| 800 ms | The crane hits everyone for 2. | Both have 16 HP, including Noa. |
| 820 ms | Noa returns. | Fresh session, existing health and cooldowns. |
| 900 ms | An old packet arrives. Noa also sends a fresh strike. | `stale-session` for the old packet. The valid strike leaves the crane at 4 HP. |
| 1000 ms | Mira lands the final strike. | `won`. Each contributor can claim three glass tokens once. |

### Design a new room

Save this snippet beside `index.js` as a local `.mjs` file and run it with Node. Expect `won`, a receipt for five tokens and `null`.

```js
import { createExpedition } from './index.js'

const room = createExpedition({
  runId: 'tide-7',
  roster: ['mira', 'noa'],
  enemies: [{ id: 'lantern-heron', hp: 12, power: 3 }],
  playerHp: 25, strikeDamage: 4, swingMs: 500,
  flareBonus: 2, flareMs: 1200, flareCooldownMs: 3000,
  enemyMs: 800, durationMs: 10000, prize: 5
})
const m = room.join('mira')
const n = room.join('noa')
room.act('mira', m, { seq: 1, kind: 'flare' })
room.act('noa', n, { seq: 1, kind: 'strike', target: 'lantern-heron' })
room.advance(500)
room.act('noa', n, { seq: 2, kind: 'strike', target: 'lantern-heron' })
console.log(room.snapshot().status, room.claim('mira'), room.claim('mira'))
```

- Supply a unique `runId` per run. IDs start with a lowercase letter and contain up to 40 lowercase ASCII letters, digits or hyphens. A party and an enemy list each hold one to eight unique IDs. The roster is fixed at creation. All members take damage from the start, including those yet to connect.
- Time values are in milliseconds. Numeric settings accept integers 1–600000. Limit a run to 3600 enemy cycles and keep flare cooldown at least as long as its duration. The default enemies are a 7 HP moth with power 1 and a 10 HP crane with power 2. All surviving enemies hit every roster member for their combined power.
- A strike and a flare each occupy one action interval. Only one flare is active for the group. Its bonus applies strictly before its expiry. Its owner qualifies for a reward when someone strikes under the effect. A player who deals damage also qualifies.

### Wire a host adapter

Call `advance(ms)` with elapsed **server** time before processing a command. A timeout beats a simultaneous enemy turn. The clock freezes on `won`, `lost` or `expired`. Use `snapshot()` for a detached diagnostic copy. Select the fields appropriate to each recipient before replication.

Resolve the roster ID from an authenticated connection. Store the number returned by `join(id)` on that connection. Another join invalidates its predecessor, so a late `leave(id, oldSession)` cannot disconnect the replacement. Pass `act(id, session, command)` only a decoded command. The server chooses time, damage and reward. This model assumes one ordered command stream per session, starting at `seq: 1`. A sequence gap requires resending the missing attempt. A duplicate is ignored. In-order attempts consume their number even on gameplay rejection, including cooldown. A second copy cannot trigger later.

Call `claim(id)` for a trusted roster member after victory. The receipt is unique **within this in-memory run**. Restarting or duplicating the process loses that guarantee. For a durable inventory, commit the receipt ID and the balance change together with a database uniqueness constraint. Persist the encounter and retry intent before acknowledging delivery. Never grant inventory items directly from a client request or interpret this demo as a live SkyMP deployment.
