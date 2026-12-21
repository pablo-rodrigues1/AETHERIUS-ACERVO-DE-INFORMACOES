// SPDX-License-Identifier: MIT
// The caller owns identity, persistence, scheduling and the scene adapter.
function id(value) {
  if (typeof value !== 'string' || !/^[a-z][a-z0-9-]{0,47}$/.test(value)) {
    throw new TypeError('expected a lowercase identifier')
  }
  return value
}

function number(value, min = 0) {
  if (!Number.isSafeInteger(value) || value < min) throw new RangeError('invalid counter or time')
  return value
}

function shape(obj, keys) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) ||
      Object.keys(obj).length !== keys.length || !keys.every(k => Object.hasOwn(obj, k))) {
    throw new TypeError('unexpected record shape')
  }
}

export function createStable({ slot, owner, leaseMs = 10000 }) {
  return Object.freeze({
    slot: id(slot), owner: id(owner), leaseMs: number(leaseMs, 1),
    now: 0, session: 0, generation: 0, region: null, status: 'stabled', until: null
  })
}

function validate(state) {
  shape(state, ['slot','owner','leaseMs','now','session','generation','region','status','until'])
  id(state.slot)
  id(state.owner)
  number(state.leaseMs, 1)
  number(state.now)
  number(state.generation)
  number(state.session)
  if (state.region !== null) {
    id(state.region)
    number(state.session, 1)
  }
  if (state.status === 'stabled' && state.until === null) return
  if (state.status !== 'pending' && state.status !== 'active') throw new TypeError('invalid phase')
  id(state.region)
  number(state.generation, 1)
  number(state.until, state.now + 1)
  if (state.until - state.now > state.leaseMs) throw new RangeError('invalid expiry')
}

function checkEvent(event) {
  switch (event?.type) {
    case 'connect':
      shape(event, ['type','actor','region'])
      id(event.actor)
      id(event.region)
      return
    case 'disconnect':
      shape(event, ['type','session'])
      number(event.session, 1)
      return
    case 'tick':
    case 'retry':
      shape(event, ['type'])
      return
    case 'ack':
      shape(event, ['type','slot','generation','region','outcome'])
      id(event.slot)
      id(event.region)
      if (!['ready','rejected','unavailable'].includes(event.outcome)) throw new TypeError('invalid outcome')
      number(event.generation, 1)
      return
    case 'summon':
    case 'store':
    case 'travel':
    case 'renew': {
      const keys = ['type','session','generation']
      if (event.type === 'travel') {
        keys.push('region')
        id(event.region)
      }
      if (event.type === 'renew') {
        keys.push('until')
        number(event.until, 1)
      }
      shape(event, keys)
      number(event.generation)
      number(event.session, 1)
      return
    }
    default: throw new TypeError('unknown event')
  }
}

/** Reduce exactly one validated event. Commit the returned record and effects together. */
export function transition(state, now, event) {
  validate(state)
  number(now, state.now)
  checkEvent(event)
  const s = { ...state, now }
  const effects = []
  function finish(result) {
    return Object.freeze({ state: Object.freeze(s), result, effects: Object.freeze(effects) })
  }
  function emit(type, { slot, generation, region } = s) {
    effects.push(Object.freeze({ type, slot, generation, region }))
  }
  function retire() {
    if (s.status === 'stabled') return
    emit('remove')
    s.status = 'stabled'
    s.until = null
  }
  function reserve() {
    s.generation = number(s.generation + 1)
    s.status = 'pending'
    s.until = number(now + s.leaseMs)
    emit('spawn')
    return finish('reserved')
  }
  function enter(region) {
    retire()
    s.session = number(s.session + 1)
    s.region = region
  }

  // Expiration wins a tie even with a ready acknowledgement or a renewal.
  const expired = s.until !== null && now >= s.until
  if (expired) retire()
  switch (event.type) {
    case 'tick': return finish(expired ? 'expired' : 'idle')
    case 'retry':
      if (s.status !== 'pending') return finish(expired ? 'expired' : 'idle')
      emit('spawn')
      return finish('resent')
    case 'connect':
      if (event.actor !== s.owner) return finish('denied')
      enter(event.region)
      return finish('connected')
    case 'ack':
      if (event.slot !== s.slot || event.generation > s.generation) return finish('unknown')
      if (event.generation < s.generation || s.status === 'stabled') {
        if (event.outcome === 'ready' && !effects.some(e => e.generation === event.generation &&
            e.region === event.region)) emit('remove', event)
        return finish('retired')
      }
      if (event.region !== s.region) return finish('unknown')
      if (s.status === 'active') return finish('settled')
      if (event.outcome === 'unavailable') return finish('waiting')
      if (event.outcome === 'rejected') {
        retire()
        return finish('rejected')
      }
      s.status = 'active'
      return finish('confirmed')
  }
  if (!s.region || event.session !== s.session) return finish('stale-session')
  if (event.type === 'disconnect') {
    retire()
    s.region = null
    return finish('disconnected')
  }
  if (event.generation !== s.generation) return finish('stale-generation')
  switch (event.type) {
    case 'summon': return s.status === 'stabled' ? reserve() : finish('occupied')
    case 'travel': {
      if (event.region === s.region) return finish('unchanged')
      const mounted = s.status !== 'stabled'
      enter(event.region)
      return mounted ? reserve() : finish('moved')
    }
    case 'store':
      if (s.status === 'stabled') return finish(expired ? 'expired' : 'idle')
      retire()
      return finish('stored')
    case 'renew':
      if (s.status !== 'active') return finish(expired ? 'expired' : 'idle')
      if (s.until !== event.until) return finish('stale-deadline')
      if (s.until - now === s.leaseMs) return finish('unchanged')
      s.until = number(now + s.leaseMs)
      return finish('renewed')
  }
}
