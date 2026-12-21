// SPDX-License-Identifier: MIT
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { planEncounter } from './index.js'

const kind = (id, cost, limit = 2, biome = 'grass') => ({ id, cost, limit, biomes: [biome] })
const room = { biome: 'grass', budget: 10, slots: 3 }

test('a smaller unit beats the tempting highest cost', () => {
  const result = planEncounter([kind('cat', 5), kind('elk', 6)], room)
  assert.deepEqual(result.members, [{ id: 'cat', cost: 5, quantity: 2 }])
  assert.equal(result.spent, 10)
  assert.equal(result.left, 0)
})

test('break ties by fewer bodies and deterministic first solution', () => {
  const catalog = [kind('badger', 10), kind('fox', 5), kind('ant', 10)]
  const first = planEncounter(catalog, room)
  assert.equal(first.count, 1)
  assert.equal(first.members[0].id, 'ant')
  assert.deepEqual(planEncounter(catalog.reverse(), room), first)
  assert.throws(() => { first.members[0].quantity++ }, TypeError)
})

test('empty plan is explicit for an unreachable biome, zero slots or no funds', () => {
  for (const change of [{ biome: 'sea' }, { slots: 0 }, { budget: 0 }]) {
    const plan = planEncounter([kind('elk', 1)], { ...room, ...change })
    assert.equal(plan.spent, 0)
    assert.equal(plan.count, 0)
    assert.deepEqual(plan.members, [])
  }
})

test('validate even catalog entries unavailable in the requested room', () => {
  const ant = kind('ant', 1)
  for (const broken of [
    [], [ant, ant], [ant, kind('eel', 0, 1, 'sea')], [kind('fox', 3, 13)],
    [{ ...ant, biomes: [] }], [{ ...ant, biomes: ['sea', 'sea'] }], [kind('BAD', 3)]
  ]) assert.throws(() => planEncounter(broken, room))
  for (const change of [{ budget: 1025 }, { slots: 13 }, { budget: 1.5 }, { biome: null }]) {
    assert.throws(() => planEncounter([ant], { ...room, ...change }))
  }
})

test('bounded planner agrees with exhaustive enumeration for 256 room profiles', () => {
  const catalog = [kind('a', 3, 2), kind('b', 6, 3), kind('c', 11, 1), kind('d', 1, 4, 'sea')]
  for (let budget = 0; budget < 32; budget++) {
    for (let slots = 0; slots < 8; slots++) {
      const result = planEncounter(catalog, { ...room, budget, slots })
      let spent = 0
      let count = 0
      for (let a = 0; a <= 2; a++) for (let b = 0; b <= 3; b++) for (let c = 0; c <= 1; c++) {
        const n = a + b + c
        const amount = 3 * a + 6 * b + 11 * c
        if (n > slots || amount > budget) continue
        if (amount > spent || (amount === spent && n < count)) {
          spent = amount
          count = n
        }
      }
      assert.deepEqual([result.spent, result.count, result.left], [spent, count, budget - spent])
      assert.equal(result.members.reduce((n, row) => n + row.cost * row.quantity, 0), spent)
      assert.ok(result.members.every(row => row.id !== 'd'))
    }
  }
})
