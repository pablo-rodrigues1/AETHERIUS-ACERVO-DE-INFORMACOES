// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { craft, openWorkshop } from './workshop.js'
import { countItem } from '../../packages/skymp-inventory/index.js'
import { balanceOf } from '../../packages/skymp-economy/index.js'

const request = { id: 'one', recipe: 'paper-kite', count: 2, revision: 0 }

test('one committed aggregate contains materials, product, payment, XP and receipt', () => {
  const before = openWorkshop()
  const after = craft(before, request)
  assert.equal(countItem(before.inventory, 'sheet'), 8)
  assert.equal(countItem(after.inventory, 'sheet'), 4)
  assert.equal(countItem(after.inventory, 'string'), 2)
  assert.equal(countItem(after.inventory, 'kite'), 2)
  assert.equal(balanceOf(after.ledger, 'visitor'), 4)
  assert.equal(balanceOf(after.ledger, 'club'), 6)
  assert.equal(after.xp, 16)
  assert.equal(after.revision, 1)
  assert.equal(craft(after, { ...request }), after)
  assert.throws(() => craft(after, { ...request, count: 1 }), /CONFLICT/)
  assert.throws(() => craft(after, { ...request, id: 'two' }), /STALE/)
})

test('payment or XP failures discard all staged changes', () => {
  const first = craft(openWorkshop(), request)
  const copy = JSON.stringify(first)
  const next = { ...request, id: 'two', revision: 1 }
  assert.throws(() => craft(first, next), /INSUFFICIENT_BALANCE/)
  const full = { ...first, xp: Number.MAX_SAFE_INTEGER }
  assert.throws(() => craft(full, { ...next, count: 1 }), /XP_OVERFLOW/)
  assert.equal(JSON.stringify(first), copy)
  const after = craft(first, { ...next, count: 1 })
  assert.equal(after.xp, 24)
  assert.throws(() => craft(after, request), /STALE/)
})

test('rejects injected authorizations and malformed commands', () => {
  for (const bad of [null, {}, { ...request, xp: 999 }, { ...request, count: undefined },
    { ...request, fee: 0 }, { ...request, id: '' }, { ...request, revision: -1 }]) {
    assert.throws(() => craft(openWorkshop(), bad), /INVALID_REQUEST/)
  }
  assert.throws(() => craft(openWorkshop(), { ...request, count: 4 }), /BATCH_LIMIT/)
  assert.throws(() => craft(openWorkshop(), { ...request, recipe: 'other' }), /UNKNOWN_RECIPE/)
})
