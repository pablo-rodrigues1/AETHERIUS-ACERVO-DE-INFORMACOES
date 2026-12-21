// SPDX-License-Identifier: MIT
// A ticket reserves one unit. All clocks belong to the host.
const issued = new WeakSet()
const keys = ['capacity','slots','quota','cycleMs','workMs','graceMs','cooldownMs']

function integer(n, min = 0) {
  if (!Number.isSafeInteger(n) || n < min) throw new RangeError('INVALID_INTEGER')
  return n
}

function identity(actor) {
  if (typeof actor !== 'string' || !/^[a-z0-9][a-z0-9_-]{0,47}$/.test(actor)) {
    throw new TypeError('INVALID_ACTOR')
  }
}

function freeze(state) {
  for (const list of [state.tickets, state.usage, state.rest]) {
    for (const record of list) Object.freeze(record)
    Object.freeze(list)
  }
  issued.add(state)
  return Object.freeze(state)
}

export function createNode(options, start = 0) {
  integer(start)
  if (!options || typeof options !== 'object' || Array.isArray(options) ||
      Reflect.ownKeys(options).length !== keys.length ||
      keys.some(k => !Object.hasOwn(options, k))) throw new TypeError('INVALID_OPTIONS')
  const rules = Object.freeze(Object.fromEntries(keys.map(k =>
    [k, integer(options[k], k === 'cooldownMs' ? 0 : 1)])))
  if (rules.slots > rules.capacity || rules.quota > rules.capacity ||
      rules.workMs >= rules.cycleMs) throw new RangeError('IMPOSSIBLE_RULES')
  return freeze({ rules, now: start, resetAt: integer(start + rules.cycleMs),
    stock: rules.capacity, sequence: 0, tickets: [], usage: [], rest: [] })
}

export function advanceNode(node, now) {
  if (!issued.has(node)) throw new TypeError('UNKNOWN_NODE')
  if (integer(now) < node.now) throw new RangeError('CLOCK_ROLLBACK')
  if (now === node.now) return node
  const reset = now >= node.resetAt
  const { cycleMs, capacity } = node.rules
  // Jump directly to the next cycle even after a long suspension.
  const remaining = reset ? cycleMs - (now - node.resetAt) % cycleMs : 0
  return freeze({ ...node, now,
    resetAt: reset ? integer(now + remaining) : node.resetAt,
    stock: reset ? capacity : node.stock,
    tickets: node.tickets.filter(t => now < t.expiresAt),
    usage: reset ? [] : node.usage,
    rest: node.rest.filter(r => now < r.until) })
}

export function reserve(node, actor, now) {
  identity(actor)
  const current = advanceNode(node, now)
  const { rules, sequence, tickets, resetAt, stock } = current
  if (tickets.some(t => t.actor === actor)) throw new RangeError('ALREADY_RESERVED')
  if (current.rest.some(r => r.actor === actor)) throw new RangeError('COOLDOWN')
  if (current.usage.some(u => u.actor === actor && u.count >= rules.quota)) {
    throw new RangeError('QUOTA_REACHED')
  }
  if (tickets.length >= stock) throw new RangeError('NO_FREE_UNIT')
  if (tickets.length >= rules.slots) throw new RangeError('NO_FREE_SLOT')
  if (rules.workMs >= resetAt - now) throw new RangeError('WINDOW_CLOSING')
  const readyAt = now + rules.workMs
  const expiresAt = readyAt + Math.min(resetAt - readyAt, rules.graceMs)
  const ticket = Object.freeze({ actor, id: integer(sequence + 1), readyAt, expiresAt })
  return Object.freeze({ ticket, node: freeze({ ...current, sequence: ticket.id,
    tickets: [...tickets, ticket] }) })
}

function lookup(node, actor, ticketId, now) {
  identity(actor)
  integer(ticketId, 1)
  const current = advanceNode(node, now)
  const ticket = current.tickets.find(t => t.actor === actor && t.id === ticketId)
  if (!ticket) throw new RangeError('UNKNOWN_TICKET')
  return { current, ticket, tickets: current.tickets.filter(t => t !== ticket) }
}

export function cancel(node, actor, ticketId, now) {
  const { current, tickets } = lookup(node, actor, ticketId, now)
  return freeze({ ...current, tickets })
}

export function harvest(node, actor, ticketId, now) {
  const { current, ticket, tickets } = lookup(node, actor, ticketId, now)
  if (now < ticket.readyAt) throw new RangeError('NOT_READY')
  const prior = current.usage.find(u => u.actor === actor)
  const usage = current.usage.filter(u => u.actor !== actor)
  usage.push({ actor, count: (prior?.count ?? 0) + 1 })
  const rest = current.rest.slice()
  const delay = current.rules.cooldownMs
  if (delay) rest.push({ actor, until: integer(now + delay) })
  return freeze({ ...current, stock: current.stock - 1, tickets, usage, rest })
}
