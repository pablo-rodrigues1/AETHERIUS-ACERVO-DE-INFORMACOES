// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { createInventory, countItem, exchange } from './index.js'

const row = (item, quantity = 1) => ({ item, quantity })

test('a full bag can exchange items at the capacity boundary', () => {
  const input = [row('thread', 3)]
  const bag = createInventory(3, input)
  input[0].quantity = 9
  const next = exchange(bag, { take: [row('thread', 3)], give: [row('loop', 3)] })
  assert.equal(countItem(bag, 'thread'), 3)
  assert.equal(countItem(next, 'thread'), 0)
  assert.equal(countItem(next, 'loop'), 3)
  assert.throws(() => { next.items[0].quantity = 2 }, TypeError)
})

test('partial debit, extra credit and circular supply leave the original intact', () => {
  const bag = createInventory(2, [row('thread', 2)])
  for (const change of [
    { take: [row('thread'), row('missing')] },
    { take: [row('thread')], give: [row('loop', 2)] },
    { take: [row('loop')], give: [row('loop')] }
  ]) assert.throws(() => exchange(bag, change), RangeError)
  assert.deepEqual(bag.items, [row('thread', 2)])
})

test('rejects ambiguous stacks and unsafe values, including restored snapshots', () => {
  const max = Number.MAX_SAFE_INTEGER
  for (const value of [-1, 0, 1.5, NaN, max + 1, '2']) {
    assert.throws(() => createInventory(max, [row('a', value)]), RangeError)
  }
  assert.throws(() => createInventory(5, [row('a'), row('a')]), /DUPLICATE_ITEM/)
  assert.throws(() => createInventory(1, [row('a b')]), TypeError)
  assert.throws(() => exchange({ capacity: 1, items: [row('x', 2)] }, { take: [row('x')] }), /CAPACITY/)
  const bag = createInventory(max, [row('x', max)])
  assert.throws(() => exchange(bag, { give: [row('x')] }), /INVALID_QUANTITY/)
  assert.throws(() => exchange(bag, { take: [row('x'), row('x')] }), /DUPLICATE/)
})

test('exhaustively checks small exchanges against the integer model', () => {
  for (let start = 1; start <= 5; start++) {
    const bag = createInventory(5, [row('a', start)])
    for (let take = 1; take <= 6; take++) {
      for (let give = 1; give <= 6; give++) {
        const apply = () => exchange(bag, { take: [row('a', take)], give: [row('a', give)] })
        const expected = start - take + give
        if (take > start || expected > 5) assert.throws(apply, RangeError)
        else assert.equal(countItem(apply(), 'a'), expected)
      }
    }
  }
})
