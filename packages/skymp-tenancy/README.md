# Time-limited housing access

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Tests](tenancy.test.js)

Decide separately whether a guest can enter a house or move objects in its storage. The owner can do both. A grant expires precisely at its deadline, even if no timer fires and no new command arrives.

Use Node.js 22.14+ from this folder. Run `node --test`. To try the following code, put it in a local `trial.mjs` next to `index.js` and run `node trial.mjs`.

```js
import { createTenancy, updateTenancy, canUse } from './index.js'

const base = createTenancy('loft', 'lia')
const invited = updateTenancy(base, 'lia', 0, 100, {
  kind: 'grant', holder: 'kai', until: 300, store: false
})
console.log(canUse(invited, 'kai', 'visit', 299)) // true
console.log(canUse(invited, 'kai', 'store', 299)) // false
console.log(canUse(invited, 'kai', 'visit', 300)) // false
const transferred = updateTenancy(invited, 'lia', 1, 400, {
  kind: 'transfer', holder: 'ena'
})
console.log(transferred.keys.length) // 0
```

## Interface

| Call | Behavior |
|---|---|
| `createTenancy(house, owner)` | Create a frozen record with revision 0, clock 0 and no guest keys. |
| `updateTenancy(state, actor, expected, now, command)` | Check the current owner and revision. Return a new frozen record after one successful write. |
| `canUse(state, actor, action, now)` | Check `visit` or `store` against the current record and server time. Unknown actions return false. |

Identifiers are 1–40 lowercase ASCII letters, digits or hyphens, starting with a letter. Use safe, nonnegative integer milliseconds on a single server clock. A time earlier than the latest successful write raises `BAD_CLOCK`. A read has no side effects, so the host must also prevent its clock from moving backwards between reads.

- `{kind:'grant', holder, until, store}` issues or replaces one key. The deadline must be in the future. Use a boolean for storage. A new visit-only invitation removes an older storage permission.
- `{kind:'revoke', holder}` removes a live key. An absent or expired key raises `NO_LIVE_KEY`. Expired rows may remain visible in `keys` until a successful edit. Call `canUse` to make a decision.
- `{kind:'transfer', holder}` changes the owner and empties all guest keys, even keys that are still valid. The former owner loses their implicit access.

At most 64 live guests are allowed. A stale revision raises `STALE_TENANCY`. Reload the latest state and let the owner reconsider the change. Retrying with the new revision automatically may restore a grant the owner meant to revoke.

## Boundary

This library works in one process. Keep one authoritative pointer per house. A previous instance remains a valid historical view. A plain JSON copy cannot be used as a state object. Rebuild from trusted events or implement durable versioned storage in a separate adapter. The [hall example](../../examples/commons/README.md) shows a replay and automatic revocation after a membership change.
