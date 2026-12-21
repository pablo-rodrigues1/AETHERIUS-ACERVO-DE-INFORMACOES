// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { balanceOf, createLedger, transfer } from './index.js'

const account = (id, balance = 0) => ({ id, balance })
const pay = (amount) => ({ from: 'a', to: 'b', amount })
const sum = ledger => ledger.accounts.reduce((total, a) => total + BigInt(a.balance), 0n)

test('repeated small transfers conserve money even above the safe aggregate limit', () => {
  const input = [account('a', 100), account('b'), account('constructor', Number.MAX_SAFE_INTEGER)]
  const initial = createLedger(input)
  input[0].balance = 0
  let next = initial
  for (let i = 0; i < 100; i++) {
    next = transfer(next, pay(1))
    assert.equal(sum(next), sum(initial))
  }
  assert.equal(balanceOf(initial, 'a'), 100)
  assert.equal(balanceOf(next, 'a'), 0)
  assert.equal(balanceOf(next, 'b'), 100)
  assert.throws(() => transfer(next, pay(1)), /INSUFFICIENT/)
  assert.throws(() => { next.accounts[0].balance = 1 }, TypeError)
})

test('rejects missing, duplicate or malformed account data', () => {
  assert.throws(() => createLedger([account('x'), account('x')]), /DUPLICATE/)
  assert.throws(() => createLedger([account('')]), TypeError)
  assert.throws(() => createLedger([account('x', -1)]), /INVALID_BALANCE/)
  const ledger = createLedger([account('a', 2)])
  assert.throws(() => transfer(ledger, pay(1)), /UNKNOWN/)
  assert.throws(() => transfer(ledger, { ...pay(1), to: 'a' }), /SELF/)
})

test('declines invalid amounts and overflow before debiting the payer', () => {
  const ledger = createLedger([account('a', 2), account('b', Number.MAX_SAFE_INTEGER)])
  for (const n of [0, -1, 0.5, NaN, Infinity, '2', Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => transfer(ledger, pay(n)), /INVALID_AMOUNT/)
  }
  assert.throws(() => transfer(ledger, pay(1)), /OVERFLOW/)
  assert.equal(balanceOf(ledger, 'a'), 2)
})
