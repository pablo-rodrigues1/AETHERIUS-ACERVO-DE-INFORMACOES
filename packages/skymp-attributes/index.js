// SPDX-License-Identifier: MIT
const SCALE = 10000n
const ID = /^[a-z][a-z0-9-]{0,47}$/

function record(row, keys) {
  if (!row || typeof row !== 'object' || Array.isArray(row) ||
      ![null, Object.prototype].includes(Object.getPrototypeOf(row)) ||
      Reflect.ownKeys(row).some(key => !keys.includes(key))) {
    throw new TypeError('INVALID_RECORD')
  }
}

function integer(value) {
  if (!Number.isSafeInteger(value)) throw new RangeError('EXPECTED_SAFE_INTEGER')
  return value
}

function narrow(value) {
  const n = Number(value)
  if (!Number.isSafeInteger(n)) throw new RangeError('TOTAL_OUT_OF_RANGE')
  return n
}

function normalize(row) {
  record(row, ['id', 'flat', 'bps'])
  if (!Object.hasOwn(row, 'id') || typeof row.id !== 'string' || !ID.test(row.id)) {
    throw new TypeError('INVALID_MODIFIER_ID')
  }
  const { id } = row
  const flat = Object.hasOwn(row, 'flat') ? integer(row.flat) : 0
  const bps = Object.hasOwn(row, 'bps') ? integer(row.bps) : 0
  if (flat === 0 && bps === 0) throw new RangeError('EMPTY_MODIFIER')
  return Object.freeze({ id, flat, bps })
}

/** Aggregate all terms before rounding. Half units round away from zero. */
export function evaluateAttribute(bounds, modifiers = []) {
  record(bounds, ['base', 'min', 'max'])
  const [base, min, max] = ['base', 'min', 'max'].map(key =>
    integer(Object.hasOwn(bounds, key) ? bounds[key] : undefined))
  if (min > max) throw new RangeError('INVERTED_LIMITS')
  if (!Array.isArray(modifiers) || modifiers.length > 256) throw new RangeError('MODIFIER_LIST')
  const terms = Array.from(modifiers, normalize)
  terms.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  let flat = 0n
  let bps = 0n
  for (const [i, term] of terms.entries()) {
    if (term.id === terms[i - 1]?.id) throw new RangeError('DUPLICATE_MODIFIER')
    flat += BigInt(term.flat)
    bps += BigInt(term.bps)
  }
  if (bps < -SCALE) throw new RangeError('NEGATIVE_MULTIPLIER')
  const adjusted = BigInt(base) + flat
  const numerator = adjusted * (SCALE + bps)
  const rounded = numerator < 0n
    ? -((-numerator + SCALE / 2n) / SCALE)
    : (numerator + SCALE / 2n) / SCALE
  const raw = narrow(rounded)
  const cappedBy = raw > max ? 'max' : raw < min ? 'min' : null
  return Object.freeze({
    base, min, max, terms: Object.freeze(terms),
    flat: narrow(flat), bps: narrow(bps), adjusted: narrow(adjusted),
    raw, cappedBy, value: Math.max(min, Math.min(raw, max))
  })
}
