import test from 'node:test'
import assert from 'node:assert/strict'
import { createExpedition } from './index.js'
import { timeline } from '../../packages/skymp-test-kit/index.js'

const make = options => createExpedition({ runId: 'dawn', roster: ['mira', 'noa'], ...options })
const strike = (seq, target = 'reed-moth') => ({ seq, kind: 'strike', target })
const flare = seq => ({ seq, kind: 'flare' })
const single = hp => [{ id: 'reed-moth', hp, power: 1 }]

test('delayed messages cannot trigger another strike or use an old connection', () => {
  const run = make()
  const old = run.join('mira')
  const clock = timeline()
  clock.send(['mira', old, strike(1)], [0, 500, 900])
  function deliver(ms) {
    run.advance(ms)
    const [packet] = clock.advance(ms)
    return run.act(...packet.body)
  }
  assert.equal(deliver(0), 'applied')
  assert.equal(deliver(500), 'replay')
  assert.equal(run.leave('mira', old), true)
  run.advance(300)
  assert.equal(clock.advance(300).length, 0)
  const current = run.join('mira')
  assert.equal(run.leave('mira', old), false)
  assert.equal(deliver(100), 'stale-session')
  assert.equal(run.snapshot().players[0].hp, 15)
  assert.equal(run.snapshot().enemies[0].hp, 3)
  assert.equal(run.act('mira', current, strike(1)), 'applied')
})

test('ordered attempts consume refused actions and preserve cooldowns on reentry', () => {
  const run = make()
  const first = run.join('mira')
  assert.equal(run.act('mira', first, strike(2)), 'gap')
  assert.equal(run.act('mira', first, strike(1)), 'applied')
  run.leave('mira', first)
  assert.equal(run.act('mira', first, strike(2)), 'stale-session')
  const current = run.join('mira')
  assert.equal(run.act('mira', current, strike(1)), 'cooldown')
  run.advance(500)
  assert.equal(run.act('mira', current, strike(1)), 'replay')
  assert.equal(run.act('mira', current, strike(2)), 'applied')
  assert.equal(run.act('mira', current, { ...strike(3), damage: 999 }), 'invalid')
  run.advance(500)
  assert.equal(run.act('mira', current, strike(4)), 'bad-target')
})

test('a flare is shared, cannot stack, expires at its exact boundary and recharges later', () => {
  const run = make({ enemies: single(20) })
  const a = run.join('mira')
  const b = run.join('noa')
  assert.equal(run.act('mira', a, flare(1)), 'applied')
  assert.equal(run.act('noa', b, flare(1)), 'cooldown')
  assert.equal(run.act('noa', b, strike(2)), 'applied')
  assert.equal(run.snapshot().enemies[0].hp, 14)
  run.advance(1199)
  assert.equal(run.snapshot().flare.owner, 'mira')
  run.advance(1)
  assert.equal(run.snapshot().flare, null)
  assert.equal(run.act('mira', a, flare(2)), 'cooldown')
  assert.equal(run.act('noa', b, strike(3)), 'applied')
  assert.equal(run.snapshot().enemies[0].hp, 10)
  run.advance(1800)
  assert.equal(run.act('mira', a, flare(3)), 'applied')
})

test('only contributors get one receipt each, including offline support', () => {
  const run = make({ roster: ['mira', 'noa', 'idle'], enemies: single(6), prize: 5 })
  const a = run.join('mira')
  const b = run.join('noa')
  run.join('idle')
  assert.equal(run.claim('mira'), null)
  run.act('mira', a, flare(1))
  run.leave('mira', a)
  run.act('noa', b, strike(1))
  assert.equal(run.snapshot().status, 'won')
  assert.equal(run.act('noa', b, strike(2)), 'closed')
  assert.throws(() => run.join('noa'))
  assert.equal(run.advance(50000), 'won')
  assert.deepEqual(run.claim('mira'), { id: 'dawn/mira', item: 'glass-token', count: 5 })
  assert.equal(run.claim('mira'), null)
  assert.equal(run.claim('noa').id, 'dawn/noa')
  assert.equal(run.claim('idle'), null)
  assert.equal(run.claim('outsider'), null)
})

test('enemy turns are independent of clock chunk size, disconnected players remain in danger', () => {
  const large = make()
  const small = make()
  large.advance(60000)
  for (let i = 0; i < 60; i++) small.advance(1000)
  assert.deepEqual(large.snapshot(), small.snapshot())
  assert.equal(large.snapshot().now, 4800)
  assert.equal(large.snapshot().status, 'lost')
  assert.equal(large.claim('noa'), null)
})

test('deadline beats enemy turn and prevents awards', () => {
  const run = make({ durationMs: 800, playerHp: 1 })
  const a = run.join('mira')
  run.act('mira', a, strike(1))
  assert.equal(run.advance(800), 'expired')
  assert.equal(run.snapshot().players[0].hp, 1)
  assert.equal(run.claim('mira'), null)
})

test('reject ambiguous settings and isolate state from input and output mutation', () => {
  for (const settings of [{ runId: 'with/slash' }, { roster: [] }, { roster: ['a', 'a'] },
    { prize: -1 }, { playerHp: 1.5 }, { enemies: single(0) }, { enemyMs: 1 },
    { flareCooldownMs: 5 }, { misspelt: true }]) {
    assert.throws(() => make(settings))
  }
  const enemies = single(12)
  const run = make({ enemies })
  enemies[0].hp = 70
  run.snapshot().enemies[0].hp = 80
  assert.equal(run.snapshot().enemies[0].hp, 12)
  assert.throws(() => run.join('unknown'))
  assert.throws(() => run.advance(-1))
})
