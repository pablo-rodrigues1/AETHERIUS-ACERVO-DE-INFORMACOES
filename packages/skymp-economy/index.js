// SPDX-License-Identifier: MIT
const validId = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,63}$/

function accountKey(id) {
  if (typeof id !== 'string' || !validId.test(id)) throw new TypeError('INVALID_ACCOUNT')
  return id
}

function readAccounts(accounts) {
  if (!Array.isArray(accounts)) throw new TypeError('EXPECTED_ACCOUNTS')
  const balances = new Map()
  for (const { id, balance } of accounts) {
    if (balances.has(accountKey(id))) throw new RangeError('DUPLICATE_ACCOUNT')
    if (!Number.isSafeInteger(balance) || balance < 0) throw new RangeError('INVALID_BALANCE')
    balances.set(id, balance)
  }
  return balances
}

function snapshot(balances) {
  const accounts = Array.from(balances, ([id, balance]) => Object.freeze({ id, balance }))
  return Object.freeze({ accounts: Object.freeze(accounts) })
}

function requireBalance(balances, id) {
  const value = balances.get(accountKey(id))
  if (value === undefined) throw new RangeError('UNKNOWN_ACCOUNT')
  return value
}

export function createLedger(accounts) {
  return snapshot(readAccounts(accounts))
}

export function balanceOf(ledger, id) {
  return requireBalance(readAccounts(ledger.accounts), id)
}

export function transfer(ledger, { from, to, amount }) {
  const next = readAccounts(ledger.accounts)
  const debit = requireBalance(next, from)
  const credit = requireBalance(next, to)
  if (from === to) throw new RangeError('SELF_TRANSFER')
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new RangeError('INVALID_AMOUNT')
  if (debit < amount) throw new RangeError('INSUFFICIENT_BALANCE')
  if (amount > Number.MAX_SAFE_INTEGER - credit) throw new RangeError('BALANCE_OVERFLOW')
  next.set(from, debit - amount)
  next.set(to, credit + amount)
  return snapshot(next)
}
