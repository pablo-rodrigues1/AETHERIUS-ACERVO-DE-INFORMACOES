// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { compileBook, planCraft } from './index.js'

const recipe = () => ({
  id: 'banner', take: [{ item: 'cloth', quantity: 2 }],
  give: [{ item: 'banner', quantity: 1 }], fee: 4, xp: 9, maxBatch: 3
})

test('scales every leg from a private copy of the catalog', () => {
  const r = recipe()
  const book = compileBook([r])
  r.take[0].quantity = 1
  r.xp = 100
  const plan = planCraft(book, 'banner', 3)
  assert.deepEqual(plan, {
    take: [{ item: 'cloth', quantity: 6 }], give: [{ item: 'banner', quantity: 3 }],
    fee: 12, xp: 27
  })
  assert.throws(() => { plan.give[0].quantity = 99 }, TypeError)
})

test('empty, duplicate, fractional or overflowing catalog entries fail at startup', () => {
  const r = recipe()
  assert.throws(() => compileBook([]), /EMPTY/)
  assert.throws(() => compileBook([r, r]), /DUPLICATE_RECIPE/)
  assert.throws(() => compileBook([{ ...r, give: [...r.give, ...r.give] }]), /DUPLICATE_ITEM/)
  assert.throws(() => compileBook([{ ...r, take: [] }]), /EMPTY/)
  assert.throws(() => compileBook([{ ...r, xp: 2.3 }]), /INVALID_INTEGER/)
  assert.throws(() => compileBook([{ ...r, fee: Number.MAX_SAFE_INTEGER }]), /OVERFLOW/)
})

test('free zero-XP recipes, projected catalogs and invalid requests', () => {
  const book = compileBook([{ ...recipe(), xp: 0, fee: 0 }])
  assert.equal(planCraft(book, 'banner').fee, 0)
  assert.throws(() => planCraft({ ...book }, 'banner'), /UNCOMPILED/)
  assert.throws(() => planCraft(book, 'unknown'), /UNKNOWN/)
  assert.throws(() => planCraft(book, 'banner', 4), /BATCH_LIMIT/)
  for (const n of [-1, 0, 1.1, NaN, '1']) assert.throws(() => planCraft(book, 'banner', n), /INVALID/)
})
