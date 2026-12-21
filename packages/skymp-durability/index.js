// SPDX-License-Identifier: MIT
function identifier(id) {
  if (typeof id !== 'string' || !/^[a-z0-9][a-z0-9_-]{0,47}$/.test(id)) {
    throw new TypeError('INVALID_ID')
  }
  return id
}

function integer(n, min = 0) {
  if (!Number.isSafeInteger(n) || n < min) throw new RangeError('INVALID_INTEGER')
  return n
}

function checked(tool) {
  if (!tool || typeof tool !== 'object' || Array.isArray(tool)) throw new TypeError('INVALID_TOOL')
  const serial = identifier(tool.serial)
  const owner = identifier(tool.owner)
  const maximum = integer(tool.maximum, 1)
  const condition = integer(tool.condition)
  if (condition > maximum) throw new RangeError('INVALID_CONDITION')
  return Object.freeze({ serial, owner, maximum, condition, revision: integer(tool.revision) })
}

export function createTool(serial, owner, maximum) {
  return checked({ serial, owner, maximum, condition: maximum, revision: 0 })
}

function authorize(tool, owner, revision) {
  const state = checked(tool)
  if (identifier(owner) !== state.owner) throw new RangeError('NOT_OWNER')
  if (integer(revision) !== state.revision) throw new RangeError('STALE_REVISION')
  return { ...state, revision: integer(revision + 1) }
}

export function wear(tool, owner, revision, units) {
  const next = authorize(tool, owner, revision)
  if (integer(units, 1) > next.condition) throw new RangeError('INSUFFICIENT_CONDITION')
  next.condition -= units
  return Object.freeze(next)
}

function restorable(tool, units) {
  if (integer(units, 1) > tool.maximum - tool.condition) throw new RangeError('EXCESS_REPAIR')
  return units
}

export function repairCost(tool, units, rate) {
  return integer(restorable(checked(tool), units) * integer(rate))
}

export function repair(tool, owner, revision, units) {
  const next = authorize(tool, owner, revision)
  next.condition += restorable(next, units)
  return Object.freeze(next)
}

export function transferTool(tool, owner, revision, recipient) {
  const next = authorize(tool, owner, revision)
  if (identifier(recipient) === next.owner) throw new RangeError('SAME_OWNER')
  next.owner = recipient
  return Object.freeze(next)
}
