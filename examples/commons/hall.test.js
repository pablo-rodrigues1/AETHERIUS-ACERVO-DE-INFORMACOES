import test from 'node:test'
import assert from 'node:assert/strict'
import { openHall, allowed, dispatch, replay } from './hall.js'
import { timeline } from '../../packages/skymp-test-kit/index.js'

const seed = { guild: 'glass', house: 'loft', founder: 'lui', fund: 20 }
const start = [
  { actor: 'lui', now: 1, expected: 0, command: { kind: 'admit', target: 'eva' } },
  { actor: 'lui', now: 2, expected: 1, command: { kind: 'admit', target: 'ida' } },
  { actor: 'lui', now: 3, expected: 2, command: { kind: 'appoint', target: 'eva', role: 'steward' } },
  { actor: 'lui', now: 4, expected: 3, command: { kind: 'grant', holder: 'ida', until: 70, store: true } }
]
const handover = { kind: 'handover', target: 'eva' }
test('only membership plus a valid grant permits a storage operation', () => {
  const hall = replay(seed, start)
  assert.equal(allowed(hall, 'eva', 'visit', 5), false)
  assert.equal(allowed(hall, 'ida', 'store', 69), true)
  assert.equal(allowed(hall, 'ida', 'store', 70), false)
  assert.throws(() => dispatch(hall, 'lui', 6, 4, { ...start[3].command, holder: 'outsider' }), /MEMBERS_ONLY/)
  assert.throws(() => dispatch(hall, 'eva', 6, 4, start[3].command), /OWNER_ONLY/)
})

test('readmission cannot recover old keys and stale menus are rejected', () => {
  const s = replay(seed, start)
  const gone = dispatch(s, 'lui', 5, 4, { kind: 'dismiss', target: 'ida' })
  const back = dispatch(gone, 'lui', 6, 5, { kind: 'admit', target: 'ida' })
  assert.equal(allowed(back, 'ida', 'store', 7), false)
  assert.throws(() => dispatch(back, 'lui', 7, 4, start[3].command), /STALE_HALL/)
  assert.equal(allowed(s, 'ida', 'store', 7), true)
})

test('new leader changes custody in the same revision and cancels proposals', () => {
  const hall = replay(seed, start)
  const p = dispatch(hall, 'eva', 7, 4, { kind: 'propose', target: 'ida', amount: 5 })
  assert.throws(() => dispatch(p, 'lui', 8, 5, { kind: 'transfer', holder: 'eva' }), /USE_HANDOVER/)
  const next = dispatch(p, 'lui', 8, 5, handover)
  assert.deepEqual([next.revision, next.guild.leader, next.tenancy.owner, next.guild.pending], [6, 'eva', 'eva', null])
  assert.equal(next.guild.fund, 20)
  assert.equal(allowed(next, 'ida', 'store', 9), false)
  assert.equal(allowed(next, 'lui', 'visit', 9), false)
})

test('out-of-order events fail replay instead of silently skipping a missing revision', () => {
  assert.throws(() => replay(seed, start.slice(1)), /STALE_HALL/)
  assert.throws(() => dispatch(replay(seed, start), 'lui', 3, 4, handover), /BAD_CLOCK/)
  assert.throws(() => allowed({ ...openHall(seed) }, 'lui', 'visit', 8), /BAD_HALL/)
  assert.deepEqual(replay(seed, JSON.parse(JSON.stringify(start))), replay(seed, start))
})

test('delayed duplicate award affects the fund only once', () => {
  let hall = dispatch(replay(seed, start), 'eva', 5, 4, { kind: 'propose', target: 'ida', amount: 9 })
  const q = timeline({ start: 5 })
  q.send({ kind: 'authorize', proposal: hall.guild.pending.proposal }, [15, 10])
  const [first, late] = q.advance(15)
  hall = dispatch(hall, 'lui', first.at, 5, first.body)
  assert.throws(() => dispatch(hall, 'lui', late.at, 5, late.body), /STALE_HALL/)
  assert.deepEqual([hall.guild.fund, hall.guild.awards.length], [11, 1])
})

test('expiry is evaluated at commit even when the original screen remains open', () => {
  const s = replay(seed, start)
  const expired = dispatch(s, 'lui', 71, 4, { kind: 'dismiss', target: 'ida' })
  assert.equal(allowed(expired, 'ida', 'visit', 71), false)
  const back = dispatch(expired, 'lui', 72, 5, { kind: 'admit', target: 'ida' })
  assert.equal(allowed(back, 'ida', 'visit', 73), false)
})
