// SPDX-License-Identifier: MIT
const compiled = new WeakMap()

function key(value) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,63}$/.test(value)) {
    throw new TypeError('INVALID_IDENTIFIER')
  }
  return value
}

function count(value, max) {
  if (!Number.isSafeInteger(value) || value < 1 || value > max) throw new RangeError('INVALID_COUNT')
  return value
}

export function compileLoot(rows) {
  if (!Array.isArray(rows)) throw new TypeError('EXPECTED_ROWS')
  count(rows.length, 256)
  const ids = new Set()
  const entries = []
  const ends = []
  const totals = new Map()
  let tickets = 0
  for (const row of rows) {
    const id = key(row?.id)
    if (ids.has(id)) throw new RangeError('DUPLICATE_OUTCOME')
    ids.add(id)
    const weight = count(row.weight, 1_000_000)
    if (!Array.isArray(row.give) || row.give.length > 32) throw new TypeError('INVALID_BUNDLE')
    const seen = new Set()
    const give = []
    for (const stack of row.give) {
      const item = key(stack?.item)
      const quantity = count(stack.quantity, 1_000_000)
      if (seen.has(item)) throw new RangeError('DUPLICATE_ITEM')
      seen.add(item)
      give.push(Object.freeze({ item, quantity }))
      // Per-item numerator <= 256 * 10^6 * 10^6 < Number.MAX_SAFE_INTEGER.
      const stat = totals.get(item) ?? { hits: 0, units: 0 }
      stat.hits += weight
      stat.units += weight * quantity
      totals.set(item, stat)
    }
    tickets += weight
    ends.push(tickets)
    entries.push(Object.freeze({ id, weight, give: Object.freeze(give) }))
  }
  const table = Object.freeze({ tickets, entries: Object.freeze(entries) })
  const yields = Array.from(totals, ([item, { hits, units }]) =>
    Object.freeze({ item, chance: hits / tickets, mean: units / tickets }))
  compiled.set(table, { ends, yields: Object.freeze(yields) })
  return table
}

function details(table) {
  const data = compiled.get(table)
  if (!data) throw new TypeError('COMPILED_TABLE_REQUIRED')
  return data
}

export function describeLoot(table) {
  return details(table).yields
}

export function drawLoot(table, pick) {
  const { ends } = details(table)
  if (typeof pick !== 'function') throw new TypeError('PICKER_REQUIRED')
  const ticket = pick(table.tickets)
  if (!Number.isSafeInteger(ticket) || ticket < 0 || ticket >= table.tickets) {
    throw new RangeError('INVALID_TICKET')
  }
  // First *exclusive* end greater than the drawn ticket.
  let lo = 0
  let hi = ends.length - 1
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    if (ticket < ends[mid]) hi = mid
    else lo = mid + 1
  }
  return table.entries[lo]
}
