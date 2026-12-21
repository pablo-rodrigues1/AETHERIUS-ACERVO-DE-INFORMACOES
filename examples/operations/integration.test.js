import test from 'node:test'
import assert from 'node:assert/strict'
import { createGate } from './index.js'
import { ConflictError } from '../../packages/skymp-state-manager/index.js'

test('deny overrides allow, client roles are ignored and no change is published', async () => {
  const gate = createGate({ sink: assert.fail, notify: assert.fail })
  const before = gate.read()
  for (const roles of [['observer'], ['operator', 'restricted']]) {
    await assert.rejects(gate.set(roles, {
      expected: before.revision, open: true, roles: ['operator']
    }), /Forbidden/)
  }
  await assert.rejects(gate.set(['operator'], { expected: before.revision, open: 'false' }), TypeError)
  assert.deepEqual(gate.read(), before)
})

test('only one competing writer commits and publishes an allowlisted event', async () => {
  const records = []
  const gate = createGate({
    sink: line => records.push(JSON.parse(line)), now: () => 40,
    env: { GATE_OPEN: 'true', GATE_LABEL: 'staging' }
  })
  const expected = gate.read().revision
  const [first, second] = await Promise.allSettled([
    gate.set(['operator'], { expected, open: false, raw: 'private' }),
    gate.set(['operator'], { expected, open: true })
  ])
  assert.equal(first.value.delivered, true)
  assert.ok(second.reason instanceof ConflictError)
  assert.equal(gate.read().value.open, false)
  assert.deepEqual(records, [{
    time: 40, event: 'gate.changed', level: 'info',
    data: { open: false, revision: first.value.revision, label: 'staging' }
  }])
})

test('a failing log sink preserves the write and the remaining notification', async () => {
  let observed
  const gate = createGate({
    sink: () => { throw new Error('offline') }, notify: change => { observed = change }
  })
  const receipt = await gate.set(['operator'], { expected: gate.read().revision, open: true })
  assert.deepEqual(receipt, { revision: gate.read().revision, delivered: false, failures: 1 })
  assert.equal(observed.revision, receipt.revision)
  assert.equal(gate.read().value.open, true)
})

test('invalid environment fails during startup', () => {
  assert.throws(() => createGate({ env: { GATE_OPEN: 'sometimes' } }), /GATE_OPEN/)
})

test('a slow first delivery can finish last without reversing committed state', async () => {
  let resume
  const wait = new Promise(resolve => { resume = resolve })
  const seen = []
  const gate = createGate({
    sink: line => JSON.parse(line).data.revision === 2 ? wait : undefined,
    notify: ({ revision }) => seen.push(revision)
  })
  const first = gate.set(['operator'], { expected: 1, open: true })
  await gate.set(['operator'], { expected: gate.read().revision, open: false })
  resume()
  await first
  assert.deepEqual(seen, [3, 2])
  assert.deepEqual(gate.read(), { revision: 3, value: { open: false } })
})
