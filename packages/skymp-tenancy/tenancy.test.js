import test from 'node:test'
import assert from 'node:assert/strict'
import { createTenancy, canUse, updateTenancy } from './index.js'

const home = () => createTenancy('studio', 'lia')
const key = { kind: 'grant', holder: 'kai', store: false, until: 20 }
const apply = (s, cmd, now = 10) => updateTenancy(s, 'lia', s.revision, now, cmd)

test('expiry excludes its deadline without needing a scheduled task', () => {
  const s = apply(home(), key)
  assert.equal(canUse(s, 'kai', 'visit', 19), true)
  assert.equal(canUse(s, 'kai', 'visit', 20), false)
  assert.equal(canUse(s, 'kai', 'store', 19), false)
  assert.equal(canUse(s, 'lia', 'store', 200), true)
  assert.equal(canUse(s, 'lia', 'admin', 200), false)
  assert.equal(canUse(s, 'zara', 'visit', 10), false)
})

test('renewal replaces permissions and does not mutate the original', () => {
  const strong = apply(home(), { ...key, store: true })
  const weak = apply(strong, { ...key, until: 30 })
  assert.equal(weak.keys.length, 1)
  assert.equal(canUse(strong, 'kai', 'store', 18), true)
  assert.equal(canUse(weak, 'kai', 'store', 18), false)
  assert.equal(canUse(weak, 'kai', 'visit', 24), true)
  assert.throws(() => { weak.keys[0].store = true })
})

test('revoke handles stale writes and repeated operations', () => {
  const revoke = { kind: 'revoke', holder: 'kai' }
  const first = apply(home(), key)
  const s = apply(first, revoke)
  assert.equal(canUse(s, 'kai', 'visit', 10), false)
  assert.throws(() => apply(s, revoke), /NO_LIVE_KEY/)
  assert.throws(() => apply(first, revoke, 20), /NO_LIVE_KEY/)
  assert.throws(() => updateTenancy(s, 'lia', first.revision, 11, key), /STALE_TENANCY/)
})

test('transfer drops all prior keys and revokes owner privileges', () => {
  const s = apply(apply(home(), key), { kind: 'transfer', holder: 'teo' })
  for (const former of ['kai', 'lia']) {
    assert.equal(canUse(s, former, 'visit', 11), false)
    assert.throws(() => updateTenancy(s, former, 2, 11, key), /OWNER_ONLY/)
  }
  assert.equal(canUse(s, 'teo', 'store', 11), true)
  assert.deepEqual(s.keys, [])
})

test('the cap applies to live keys and renewals free obsolete entries', () => {
  let s = home()
  for (let i = 0; i < 64; i++) s = apply(s, { ...key, holder: 'who-' + i })
  assert.throws(() => apply(s, key), /KEY_LIMIT/)
  s = apply(s, { ...key, holder: 'who-1', until: 40 })
  assert.equal(s.keys.length, 64)
  assert.equal(apply(s, { ...key, until: 30 }, 20).keys.length, 2)
})

test('malformed clocks, keys and deserialized data cannot grant access', () => {
  const s = apply(home(), key)
  for (const now of [9, -1, 1.25, NaN, 2 ** 53]) assert.throws(() => canUse(s, 'kai', 'visit', now))
  for (const until of [10, 10.5, Infinity, '11']) assert.throws(() => apply(home(), { ...key, until }))
  for (const store of [null, 1, 'true']) assert.throws(() => apply(home(), { ...key, store }))
  assert.throws(() => canUse({ ...s }, 'kai', 'visit', 11), /BAD_TENANCY/)
  assert.throws(() => apply(s, { ...key, holder: 'lia' }), /ALREADY_OWNER/)
  assert.throws(() => apply(s, { ...key, holder: '' }), /BAD_ID/)
  assert.throws(() => apply(s, { ...key, kind: 'copy' }), /BAD_COMMAND/)
})
