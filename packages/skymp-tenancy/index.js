// SPDX-License-Identifier: MIT
const leases = new WeakSet()
function id(value) {
  if (typeof value !== 'string' || !/^[a-z][a-z0-9-]{0,39}$/.test(value)) {
    throw new TypeError('BAD_ID')
  }
  return value
}

function seal(house, owner, revision, changedAt, keys) {
  const record = Object.freeze({ house, owner, revision, changedAt, keys: Object.freeze(keys) })
  leases.add(record)
  return record
}

function check(state, actor, now) {
  if (!leases.has(state)) throw new TypeError('BAD_TENANCY')
  id(actor)
  if (!Number.isSafeInteger(now) || now < state.changedAt) throw new RangeError('BAD_CLOCK')
}

export function createTenancy(house, owner) {
  return seal(id(house), id(owner), 0, 0, [])
}

export function canUse(state, actor, action, now) {
  check(state, actor, now)
  if (action !== 'visit' && action !== 'store') return false
  return actor === state.owner || state.keys.some(key =>
    key.holder === actor && now < key.until && (action === 'visit' || key.store))
}

export function updateTenancy(state, actor, expected, now, command) {
  check(state, actor, now)
  if (state.owner !== actor) throw new Error('OWNER_ONLY')
  if (expected !== state.revision) throw new RangeError('STALE_TENANCY')
  if (expected === Number.MAX_SAFE_INTEGER) throw new RangeError('REVISION_LIMIT')
  if (!command || typeof command !== 'object' || Array.isArray(command)) throw new TypeError('BAD_COMMAND')
  const { kind, holder } = command
  id(holder)
  if (holder === actor) throw new Error('ALREADY_OWNER')
  const next = expected + 1
  if (kind === 'transfer') return seal(state.house, holder, next, now, [])

  const live = state.keys.filter(key => now < key.until)
  const other = live.filter(key => key.holder !== holder)
  if (kind === 'grant') {
    const { until, store } = command
    if (!Number.isSafeInteger(until) || until <= now) throw new RangeError('BAD_EXPIRY')
    if (typeof store !== 'boolean') throw new TypeError('BAD_SCOPE')
    if (other.length >= 64) throw new RangeError('KEY_LIMIT')
    // Replacement can narrow access. A renewal never inherits old storage rights.
    other.push(Object.freeze({ holder, until, store }))
  } else if (kind === 'revoke') {
    if (live.length === other.length) throw new Error('NO_LIVE_KEY')
  } else {
    throw new TypeError('BAD_COMMAND')
  }
  return seal(state.house, actor, next, now, other)
}
