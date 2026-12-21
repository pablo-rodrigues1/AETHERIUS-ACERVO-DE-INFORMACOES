import test from 'node:test'
import assert from 'node:assert/strict'
import { StateManager, ConflictError } from './index.js'

test('reads and writes detach nested objects including special keys', () => {
  const state = new StateManager()
  const data = JSON.parse('{"__proto__":{"tag":true},"rows":[[1,null,"yes"]]}')
  const revision = state.write('zone', 0, data)
  data.rows.length = 0
  state.read('zone').value.rows[0][0] = 9
  assert.equal(state.read('zone').revision, revision)
  assert.deepEqual(state.read('zone').value.rows, [[1, null, 'yes']])
  assert.equal(state.read('zone').value.tag, undefined)
  assert.equal(state.read('zone').value.__proto__.tag, true)
})

test('stale edit, delete and insert fail with revision information', () => {
  const state = new StateManager()
  const first = state.write('a', 0, true)
  const next = state.write('a', first, false)
  assert.throws(() => state.write('a', first, true), err =>
    err instanceof ConflictError && err.expected === first && err.actual === next)
  assert.throws(() => state.write('a', 0, true), ConflictError)
  assert.throws(() => state.remove('a', first), ConflictError)
  assert.equal(state.read('a').value, false)
})

test('delete and recreation do not reuse an old revision', () => {
  const state = new StateManager()
  const old = state.write('a', 0, 2)
  assert.equal(state.remove('a', old), true)
  assert.equal(state.size, 0)
  assert.equal(state.remove('a', 0), false)
  assert.notEqual(state.write('a', 0, 3), old)
  assert.throws(() => state.remove('a', old), ConflictError)
})

test('invalid data is rejected without invoking accessors or changing revision', () => {
  const state = new StateManager()
  const revision = state.write('a', 0, 8)
  const getter = { get x() { assert.fail() } }
  for (const value of [undefined, NaN, Infinity, 1n, getter, new Array(3), new Date(),
    new SharedArrayBuffer(1), { [Symbol()]: 1 }, () => {}]) {
    assert.throws(() => state.write('a', revision, value), TypeError)
  }
  const cycle = {}
  cycle.x = cycle
  assert.throws(() => state.write('a', revision, cycle), RangeError)
  assert.throws(() => state.write('a', revision, Array(10000).fill(0)), RangeError)
  assert.deepEqual(state.read('a'), { revision, value: 8 })
})

test('invalid keys and revisions fail closed', () => {
  const state = new StateManager()
  assert.throws(() => state.read(''), TypeError)
  assert.throws(() => state.write('a', -1, 12), TypeError)
  assert.throws(() => state.remove('a', '0'), TypeError)
})
