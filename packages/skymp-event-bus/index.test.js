import test from 'node:test'
import assert from 'node:assert/strict'
import { EventBus } from './index.js'

test('serial delivery, removals and additions during emit', async () => {
  const bus = new EventBus()
  const calls = []
  bus.on('join', async n => {
    await Promise.resolve()
    calls.push(n)
    remove()
    bus.on('join', () => calls.push(3))
  }, { once: true })
  const remove = bus.on('join', () => calls.push(2))
  assert.equal(await bus.emit('join', 1), 1)
  assert.equal(remove(), false)
  assert.deepEqual(calls, [1])
  assert.equal(await bus.emit('join', 9), 1)
  assert.deepEqual(calls, [1, 3])
})

test('parallel and reentrant emits cannot repeat a one-shot listener', async () => {
  const bus = new EventBus()
  bus.on('tick', async () => { await bus.emit('tick') }, { once: true })
  assert.deepEqual(await Promise.all([bus.emit('tick'), bus.emit('tick')]), [1, 0])
  assert.equal(bus.count('tick'), 0)
})

test('abort disconnects scoped subscriptions and ignores already aborted scopes', async () => {
  const bus = new EventBus()
  const scope = new AbortController()
  bus.on('open', assert.fail, { signal: scope.signal })
  scope.abort()
  assert.equal(bus.on('open', assert.fail, { signal: scope.signal })(), false)
  assert.equal(await bus.emit('open'), 0)
})

test('one failure does not prevent other handlers from running', async () => {
  const bus = new EventBus()
  let called = false
  bus.on('send', () => { throw new Error('sync') })
  bus.on('send', async () => { throw new Error('async') })
  bus.on('send', () => { called = true })
  await assert.rejects(bus.emit('send'), err =>
    err instanceof AggregateError && err.errors.length === 2 && called)
})

test('invalid inputs fail before registering', async () => {
  const bus = new EventBus()
  assert.throws(() => bus.on(' ', () => {}), TypeError)
  assert.throws(() => bus.on('a', null), TypeError)
  assert.throws(() => bus.on('a', () => {}, { signal: {} }), TypeError)
  await assert.rejects(bus.emit(2), TypeError)
})
