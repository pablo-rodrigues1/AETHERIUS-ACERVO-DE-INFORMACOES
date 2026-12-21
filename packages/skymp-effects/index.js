// SPDX-License-Identifier: MIT
const NAME = /^[a-z][a-z0-9-]{0,47}$/
const ALL = ['id', 'source', 'group', 'priority', 'until']
const FILTER = ['id', 'source', 'group']

function fields(row, keys, partial = false) {
  if (!row || typeof row !== 'object' || Array.isArray(row) ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(row))) throw new TypeError('INVALID_ROW')
  const actual = Reflect.ownKeys(row)
  if (!actual.length || (!partial && actual.length !== keys.length) ||
      actual.some(k => !keys.includes(k))) throw new TypeError('INVALID_FIELDS')
  return actual
}

function name(value) {
  if (typeof value !== 'string' || !NAME.test(value)) throw new TypeError('INVALID_NAME')
  return value
}

function integer(value, lower = 0, upper = Number.MAX_SAFE_INTEGER) {
  if (!Number.isSafeInteger(value) || value < lower || value > upper) throw new RangeError('INTEGER_RANGE')
  return value
}

function compare(a, b) {
  if (a.priority !== b.priority) return a.priority > b.priority ? -1 : 1
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0
}

function finish(now, limits, rows) {
  if (rows.length > 128) throw new RangeError('EFFECT_LIMIT')
  return Object.freeze({
    now, limits: Object.freeze(limits),
    rows: Object.freeze(rows.sort(compare))
  })
}

function groupMap(limits) {
  return new Map(limits.map(({ group, slots }) => [group, slots]))
}

/** Revalidate the entire snapshot, including data loaded from JSON. */
function snapshot(state) {
  fields(state, ['now', 'limits', 'rows'])
  const now = integer(state.now)
  if (!Array.isArray(state.limits) || !state.limits.length || state.limits.length > 64) {
    throw new RangeError('GROUP_LIMIT')
  }
  const limits = Array.from(state.limits, row => {
    fields(row, ['group', 'slots'])
    return Object.freeze({ group: name(row.group), slots: integer(row.slots, 1, 128) })
  })
  const groups = groupMap(limits)
  if (groups.size !== limits.length) throw new RangeError('DUPLICATE_GROUP')
  if (!Array.isArray(state.rows) || state.rows.length > 128) throw new RangeError('EFFECT_LIMIT')
  const seen = new Set()
  const rows = Array.from(state.rows, row => {
    fields(row, ALL)
    const { id, source, group, priority, until } = row
    if (seen.has(name(id))) throw new RangeError('DUPLICATE_EFFECT')
    seen.add(id)
    if (!groups.has(name(group))) throw new RangeError('UNKNOWN_GROUP')
    name(source)
    integer(priority, -32768, 32767)
    if (integer(until) <= now) throw new RangeError('EXPIRED_ROW')
    return Object.freeze({ id, source, group, priority, until })
  })
  return finish(now, limits, rows)
}

export function createEffects(limits, now = 0) {
  return snapshot({ now, limits, rows: [] })
}

export function applyEffect(state, grant) {
  const { now, limits, rows } = snapshot(state)
  fields(grant, [...FILTER, 'priority', 'durationMs'])
  const { id, group, source, priority, durationMs } = grant
  name(id)
  name(source)
  if (!groupMap(limits).has(name(group))) throw new RangeError('UNKNOWN_GROUP')
  integer(priority, -32768, 32767)
  const until = integer(now + integer(durationMs, 1))
  const old = rows.find(r => r.id === id)
  if (old && (old.source !== source || old.group !== group || old.priority !== priority)) {
    throw new RangeError('EFFECT_ID_CONFLICT')
  }
  const row = Object.freeze({ id, source, group, priority, until: Math.max(old?.until ?? 0, until) })
  return finish(now, limits, [...rows.filter(r => r.id !== id), row])
}

export function advanceTo(state, timeMs) {
  const { now, limits, rows } = snapshot(state)
  integer(timeMs, now)
  return finish(timeMs, limits, rows.filter(r => r.until > timeMs))
}

export function dispel(state, filter) {
  const { now, limits, rows } = snapshot(state)
  const keys = fields(filter, FILTER, true)
  for (const key of keys) name(filter[key])
  if (keys.includes('group') && !groupMap(limits).has(filter.group)) throw new RangeError('UNKNOWN_GROUP')
  return finish(now, limits, rows.filter(row => !keys.every(k => row[k] === filter[k])))
}

export function selectEffects(state) {
  const { limits, rows } = snapshot(state)
  const available = groupMap(limits)
  const active = []
  const suppressed = []
  for (const row of rows) {
    const left = available.get(row.group)
    if (left > 0) {
      active.push(row)
      available.set(row.group, left - 1)
    } else suppressed.push(row)
  }
  return Object.freeze({ active: Object.freeze(active), suppressed: Object.freeze(suppressed) })
}
