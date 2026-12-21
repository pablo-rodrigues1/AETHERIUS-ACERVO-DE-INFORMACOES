import test from 'node:test'
import assert from 'node:assert/strict'
import { createGuild, updateGuild, roleOf } from './index.js'

const step = (s, command, actor = 'lia') => updateGuild(s, actor, s.revision, command)
function team() {
  let s = createGuild('weavers', 'lia', 30)
  for (const target of ['al', 'lu']) s = step(s, { kind: 'admit', target })
  return step(s, { kind: 'appoint', target: 'al', role: 'steward' })
}
const offer = { kind: 'propose', target: 'lu', amount: 11 }
const vote = { kind: 'authorize', proposal: 4 }

test('only the current leader manages the roster', () => {
  const s = team()
  const remove = { kind: 'dismiss', target: 'lu' }
  for (const who of ['al', 'lu', 'outsider']) assert.throws(() => step(s, remove, who))
  assert.throws(() => step(s, { kind: 'admit', target: 'al' }), /ALREADY_MEMBER/)
  assert.throws(() => step(s, { kind: 'dismiss', target: 'lia' }), /LEADER_PROTECTED/)
  assert.throws(() => step(s, { kind: 'appoint', target: 'al', role: 'leader' }), /BAD_ROLE/)
  assert.equal(roleOf(step(s, remove), 'lu'), null)
  assert.equal(roleOf(s, 'lu'), 'member')
})

test('a successor must be a steward and the old leader loses officer powers', () => {
  const s = team()
  assert.throws(() => step(s, { kind: 'handover', target: 'lu' }), /STEWARD_REQUIRED/)
  const next = step(s, { kind: 'handover', target: 'al' })
  assert.equal(next.leader, 'al')
  assert.equal(roleOf(next, 'lia'), 'member')
  assert.equal(next.members.filter(m => m.role === 'leader').length, 1)
  assert.throws(() => step(next, offer), /OFFICER_ONLY/)
})

test('a grant requires distinct officers and a third beneficiary', () => {
  const pending = step(team(), offer)
  assert.throws(() => step(pending, vote), /NEEDS_DISTINCT_OFFICER/)
  assert.throws(() => step(pending, offer), /PROPOSAL_OPEN/)
  assert.throws(() => step(pending, vote, 'lu'), /OFFICER_ONLY/)
  const improper = step(team(), { ...offer, target: 'al' })
  assert.throws(() => step(improper, vote, 'al'), /NEEDS_DISTINCT_OFFICER/)
  for (const target of ['lia', 'stranger']) assert.throws(() => step(team(), { ...offer, target }))
  const s = step(pending, vote, 'al')
  assert.equal(s.fund, 19)
  assert.equal(s.pending, null)
  assert.deepEqual(s.awards, [{ author: 'lia', target: 'lu', amount: 11, proposal: 4, approver: 'al' }])
  assert.throws(() => step(s, vote, 'al'), /NO_MATCHING_PROPOSAL/)
  assert.throws(() => updateGuild(s, 'al', 4, vote), /STALE_GUILD/)
  assert.throws(() => { s.awards[0].amount = 32 })
  assert.equal(pending.fund, 30)
})

test('a change in the roster invalidates an open proposal, even after readmission', () => {
  let s = step(team(), offer)
  s = step(s, { kind: 'dismiss', target: 'lu' })
  s = step(s, { kind: 'admit', target: 'lu' })
  s = step(s, offer)
  assert.throws(() => step(s, vote, 'al'), /NO_MATCHING_PROPOSAL/)
  const closed = step(s, { kind: 'cancel', proposal: s.pending.proposal }, 'al')
  assert.equal(closed.fund, 30)
  assert.equal(closed.pending, null)
})

test('appointing a third officer requires a fresh proposal for an officer recipient', () => {
  const request = { ...offer, target: 'al' }
  let s = step(team(), request)
  const old = { kind: 'authorize', proposal: s.pending.proposal }
  s = step(s, { kind: 'appoint', target: 'lu', role: 'steward' })
  assert.equal(s.pending, null)
  assert.throws(() => step(s, old, 'lu'), /NO_MATCHING_PROPOSAL/)
  s = step(s, request)
  assert.notEqual(s.pending.proposal, old.proposal)
  assert.throws(() => step(s, old, 'lu'), /NO_MATCHING_PROPOSAL/)
  s = step(s, { kind: 'authorize', proposal: s.pending.proposal }, 'lu')
  assert.equal(s.fund, 19)
  assert.equal(s.awards.length, 1)
})

test('multiple settlements conserve the original budget', () => {
  let s = team()
  for (let i = 0; i < 30; i++) {
    s = step(s, { ...offer, amount: 1 }, 'al')
    s = step(s, { kind: 'authorize', proposal: s.pending.proposal })
    assert.equal(s.fund + s.awards.reduce((sum, x) => sum + x.amount, 0), 30)
  }
  assert.throws(() => step(s, { ...offer, amount: 1 }), /BAD_AMOUNT/)
})

test('unsafe arithmetic, weak identifiers and forged snapshots fail', () => {
  for (const fund of [-1, 0.2, NaN, 2 ** 53, '1']) assert.throws(() => createGuild('g', 'lia', fund))
  for (const amount of [0, 31, -1, 0.2, NaN, 2 ** 53, '1']) assert.throws(() => step(team(), { ...offer, amount }))
  for (const bad of ['', '__proto__', 'A', null, 'ab cd']) assert.throws(() => createGuild(bad, 'lia'))
  assert.throws(() => roleOf({ ...team() }, 'lia'), /BAD_GUILD/)
  assert.throws(() => step(team(), { kind: 'overrule', target: 'lu' }), /BAD_COMMAND/)
})

test('the roster is bounded and returned entries are frozen', () => {
  let state = createGuild('g', 'lia')
  for (let i = 1; i < 128; i++) state = step(state, { kind: 'admit', target: 'a' + i })
  assert.throws(() => step(state, { kind: 'admit', target: 'overflow' }), /ROSTER_LIMIT/)
  assert.throws(() => { state.members[1].role = 'leader' })
})
