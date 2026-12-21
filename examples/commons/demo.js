// SPDX-License-Identifier: MIT
import { openHall, dispatch, allowed, replay } from './hall.js'
import assert from 'node:assert/strict'

const seed = { guild: 'mapmakers', house: 'atrium', founder: 'elin', fund: 90 }
const entries = []
let hall = openHall(seed)

function apply(actor, now, command) {
  const expected = hall.revision
  hall = dispatch(hall, actor, now, expected, command)
  entries.push({ actor, now, expected, command })
}

apply('elin', 1, { kind: 'admit', target: 'rui' })
apply('elin', 2, { kind: 'admit', target: 'vera' })
apply('elin', 3, { kind: 'appoint', target: 'rui', role: 'steward' })
apply('elin', 4, { kind: 'grant', holder: 'vera', until: 500, store: true })
const before = allowed(hall, 'vera', 'store', 5)

apply('rui', 6, { kind: 'propose', target: 'vera', amount: 14 })
apply('elin', 7, { kind: 'authorize', proposal: hall.guild.pending.proposal })
apply('elin', 8, { kind: 'handover', target: 'rui' })
const after = allowed(hall, 'vera', 'store', 9)
const reloaded = replay(seed, JSON.parse(JSON.stringify(entries)))
assert.deepEqual(hall, reloaded)
console.log(JSON.stringify({
  leader: hall.guild.leader,
  owner: hall.tenancy.owner,
  remaining: hall.guild.fund,
  storage: [before, after],
  restoredRevision: reloaded.revision
}))
