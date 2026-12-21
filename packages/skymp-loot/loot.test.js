// SPDX-License-Identifier: MIT
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compileLoot, describeLoot, drawLoot } from './index.js'

const sample = () => [
  { id: 'miss', weight: 1, give: [] },
  { id: 'hit', weight: 3, give: [{ item: 'flint', quantity: 2 }] },
  { id: 'rich', weight: 2, give: [{ item: 'flint', quantity: 6 }, { item: 'salt', quantity: 1 }] }
]

test('every ticket belongs to exactly one weighted interval', () => {
  const table = compileLoot(sample())
  const labels = Array.from({ length: 6 }, (_, i) => drawLoot(table, n => {
    assert.equal(n, 6)
    return i
  }).id)
  assert.deepEqual(labels, ['miss', 'hit', 'hit', 'hit', 'rich', 'rich'])
  assert.deepEqual(describeLoot(table), [
    { item: 'flint', chance: 5 / 6, mean: 3 },
    { item: 'salt', chance: 1 / 3, mean: 1 / 3 }
  ])
})

test('snapshots detach input and freeze public results', () => {
  const rows = sample()
  const table = compileLoot(rows)
  rows[1].give[0].quantity = 99
  rows.pop()
  const hit = drawLoot(table, () => 1)
  assert.equal(hit.give[0].quantity, 2)
  assert.throws(() => { hit.give[0].quantity = 99 }, TypeError)
  assert.throws(() => { describeLoot(table)[0].mean = 99 }, TypeError)
  assert.throws(() => drawLoot({ ...table }, () => 0), /COMPILED_TABLE_REQUIRED/)
})

test('empty outcomes are explicit, including a table that pays nothing', () => {
  const table = compileLoot(sample().slice(0, 1))
  assert.deepEqual(drawLoot(table, () => 0).give, [])
  assert.deepEqual(describeLoot(table), [])
})

test('reject invalid tickets rather than rounding or biasing a draw', () => {
  const table = compileLoot(sample())
  for (const bad of [null, false, '1', NaN, Infinity, -1, 6, 0.25]) {
    assert.throws(() => drawLoot(table, () => bad), /INVALID_TICKET/)
  }
  assert.throws(() => drawLoot(table), /PICKER_REQUIRED/)
})

test('duplicate outcomes, stacks, malformed bundles and unsafe sizes fail at startup', () => {
  const [blank, row] = sample()
  for (const bad of [[], new Array(1), Array(257).fill(blank), [blank, blank],
    [{ ...row, id: '' }], [{ ...row, give: null }], [{ ...row, give: row.give.concat(row.give) }],
    [{ ...row, weight: 0 }], [{ ...row, weight: 0.5 }], [{ ...row, weight: 1_000_001 }],
    [{ ...row, give: [{ item: 'gem', quantity: -1 }] }]]) assert.throws(() => compileLoot(bad))
})

test('all items at the documented maximum keep valid means', () => {
  const table = compileLoot(Array.from({ length: 256 }, (_, i) => ({
    id: 'row-' + i, weight: 1_000_000, give: [{ item: 'grain', quantity: 1_000_000 }]
  })))
  assert.equal(table.tickets, 256_000_000)
  assert.equal(drawLoot(table, n => n - 1).id, 'row-255')
  assert.equal(describeLoot(table)[0].mean, 1_000_000)
})
