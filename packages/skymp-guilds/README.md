# Associations, succession and grant decisions

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Tests](guilds.test.js)

A small association assigns a fixed community budget. Two distinct officers must agree on a grant to a third member. The example records commitments in internal units. No external money or inventory is moved.

Use Node.js 22.14+ and `node --test` in this folder. To try the following, save it as `trial.mjs` here and run `node trial.mjs`.

```js
import { createGuild, updateGuild, roleOf } from './index.js'

let state = createGuild('readers', 'ara', 80)
const step = (actor, cmd) => {
  state = updateGuild(state, actor, state.revision, cmd)
}
step('ara', { kind: 'admit', target: 'noa' })
step('ara', { kind: 'admit', target: 'mei' })
step('ara', { kind: 'appoint', target: 'noa', role: 'steward' })
step('noa', { kind: 'propose', target: 'mei', amount: 11 })
const proposal = state.pending.proposal
step('ara', { kind: 'authorize', proposal })
console.log(roleOf(state, 'noa'), state.fund, state.awards.length) // steward 69 1
```

## Public calls

`createGuild(guild, founder, fund = 0)` starts at revision zero with one leader and a nonnegative safe integer budget. `roleOf(state, actor)` returns `leader`, `steward`, `member` or `null`. Identifiers start with a lowercase ASCII letter, followed by up to 39 lowercase letters, digits or hyphens.

`updateGuild(state, actor, expected, command)` returns a new frozen state or throws before publishing a change. Supply the revision actually seen by the caller. The short script above has a single writer. A stale revision raises `STALE_GUILD`.

| Command fields | Authority and result |
|---|---|
| `admit`, `target` | The leader registers a new member. The roster holds up to 128 people. |
| `appoint`, `target`, `role` | The leader promotes a member to steward or demotes a steward to member. |
| `dismiss`, `target` | The leader removes a different member. Previous awards remain recorded. |
| `handover`, `target` | Leadership transfers to an existing steward. The former leader becomes a member. |
| `propose`, `target`, `amount` | An officer proposes a positive safe integer amount within the remaining fund to another member. Only one proposal may be open. |
| `authorize`, `proposal` | A distinct officer, who must also differ from the recipient, settles the matching proposal. |
| `cancel`, `proposal` | Either officer role may close a pending proposal without using funds. |

Pass the command name as `kind`. Each successful membership or role change cancels any pending proposal. A repeated approval cannot settle a later proposal because the proposal number is its creation revision. A team with fewer than three people cannot complete a grant. If one of the only two officers is the recipient, the leader can appoint a third officer. This cancels the original proposal. Submit a new proposal and have the third officer authorize its new ID.

The accounting invariant is `fund + sum(awards.amount) = initial fund`. Each settlement copies the award list. Use a separately indexed ledger for a long-lived service. Keep internal records private and read the actor from a trusted session. The library accepts objects it created in the current process. See [the hall exercise](../../examples/commons/README.md) for replay after a restart.
