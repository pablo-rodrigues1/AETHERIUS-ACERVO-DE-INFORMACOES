// SPDX-License-Identifier: MIT
const guilds = new WeakSet()
function id(value) {
  if (typeof value !== 'string' || !/^[a-z][a-z0-9-]{0,39}$/.test(value)) throw new TypeError('BAD_ID')
  return value
}
const officer = role => role === 'leader' || role === 'steward'
const member = (actor, role) => Object.freeze({ actor, role })

function seal(state) {
  Object.freeze(state.members)
  Object.freeze(state.awards)
  guilds.add(state)
  return Object.freeze(state)
}

export function createGuild(guild, founder, fund = 0) {
  if (!Number.isSafeInteger(fund) || fund < 0) throw new RangeError('BAD_FUND')
  return seal({
    guild: id(guild), leader: id(founder), revision: 0, fund,
    members: [member(founder, 'leader')], pending: null, awards: []
  })
}

export function roleOf(state, actor) {
  if (!guilds.has(state)) throw new TypeError('BAD_GUILD')
  id(actor)
  return state.members.find(m => m.actor === actor)?.role ?? null
}

export function updateGuild(state, actor, expected, command) {
  const role = roleOf(state, actor)
  if (!officer(role)) throw new Error('OFFICER_ONLY')
  if (state.revision !== expected) throw new RangeError('STALE_GUILD')
  if (expected === Number.MAX_SAFE_INTEGER) throw new RangeError('REVISION_LIMIT')
  if (!command || typeof command !== 'object' || Array.isArray(command)) throw new TypeError('BAD_COMMAND')
  const revision = expected + 1
  const { kind } = command
  // Every accepted roster change invalidates the outstanding proposal.
  const next = { ...state, revision, pending: null }
  if (kind === 'propose') {
    const { target, amount } = command
    if (state.pending) throw new Error('PROPOSAL_OPEN')
    if (!roleOf(state, target) || target === actor) throw new Error('BAD_RECIPIENT')
    if (!Number.isSafeInteger(amount) || amount <= 0 || amount > state.fund) {
      throw new RangeError('BAD_AMOUNT')
    }
    next.pending = Object.freeze({ proposal: revision, author: actor, target, amount })
    return seal(next)
  }
  if (kind === 'authorize' || kind === 'cancel') {
    const { pending } = state
    if (!pending || pending.proposal !== command.proposal) throw new Error('NO_MATCHING_PROPOSAL')
    if (kind === 'cancel') return seal(next)
    if (pending.author === actor || pending.target === actor) throw new Error('NEEDS_DISTINCT_OFFICER')
    // Settlement stays inside this aggregate. No remote transfer is implied.
    next.fund -= pending.amount
    next.awards = [...state.awards, Object.freeze({ ...pending, approver: actor })]
    return seal(next)
  }
  if (role !== 'leader') throw new Error('LEADER_ONLY')
  const { target } = command
  const previous = roleOf(state, target)
  if (target === actor) throw new Error('LEADER_PROTECTED')
  if (kind === 'admit') {
    if (previous) throw new Error('ALREADY_MEMBER')
    if (state.members.length >= 128) throw new RangeError('ROSTER_LIMIT')
    next.members = [...state.members, member(target, 'member')]
  } else if (kind === 'appoint') {
    const { role: desired } = command
    if (desired !== 'member' && desired !== 'steward') throw new Error('BAD_ROLE')
    if (!previous || previous === desired) throw new Error('BAD_APPOINTMENT')
    next.members = state.members.map(m => m.actor === target ? member(target, desired) : m)
  } else if (kind === 'dismiss') {
    if (!previous) throw new Error('NOT_MEMBER')
    next.members = state.members.filter(m => m.actor !== target)
  } else if (kind === 'handover') {
    if (previous !== 'steward') throw new Error('STEWARD_REQUIRED')
    next.leader = target
    next.members = state.members.map(m => {
      if (m.actor === actor) return member(actor, 'member')
      if (m.actor === target) return member(target, 'leader')
      return m
    })
  } else throw new TypeError('BAD_COMMAND')
  return seal(next)
}
