// SPDX-License-Identifier: MIT
const validId = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,63}$/

function itemKey(item) {
  if (typeof item !== 'string' || !validId.test(item)) throw new TypeError('INVALID_ITEM')
  return item
}

function units(value) {
  if (!Number.isSafeInteger(value) || value < 1) throw new RangeError('INVALID_QUANTITY')
  return value
}

function stacks(rows) {
  if (!Array.isArray(rows)) throw new TypeError('EXPECTED_STACKS')
  const result = new Map()
  for (const { item, quantity } of rows) {
    if (result.has(itemKey(item))) throw new RangeError('DUPLICATE_ITEM')
    result.set(item, units(quantity))
  }
  return result
}

function snapshot(capacity, quantities) {
  units(capacity)
  let remaining = capacity
  const items = []
  for (const [item, quantity] of quantities) {
    remaining -= quantity
    if (remaining < 0) throw new RangeError('CAPACITY_EXCEEDED')
    items.push(Object.freeze({ item, quantity }))
  }
  return Object.freeze({ capacity, items: Object.freeze(items) })
}

export function createInventory(capacity, items = []) {
  return snapshot(capacity, stacks(items))
}

export function countItem(inventory, item) {
  return stacks(inventory.items).get(itemKey(item)) ?? 0
}

export function exchange(inventory, { take = [], give = [] }) {
  const opening = createInventory(inventory.capacity, inventory.items)
  const next = stacks(opening.items)
  // A credit in this operation can never pay its own debit.
  for (const [item, quantity] of stacks(take)) {
    const left = (next.get(item) ?? 0) - quantity
    if (left < 0) throw new RangeError('INSUFFICIENT_ITEMS')
    if (left === 0) next.delete(item)
    else next.set(item, left)
  }
  for (const [item, quantity] of stacks(give)) {
    next.set(item, units((next.get(item) ?? 0) + quantity))
  }
  return snapshot(opening.capacity, next)
}
