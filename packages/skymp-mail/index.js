// SPDX-License-Identifier: MIT
// Inputs are decoded JSON. The host resolves a trusted actor separately.
function check(condition, code = 'INVALID') {
  if (!condition) throw new Error(code)
}

function record(value, fields, optional = []) {
  check(value !== null && typeof value === 'object' && !Array.isArray(value))
  const keys = Object.keys(value)
  check(fields.every(key => Object.hasOwn(value, key)))
  check(keys.every(key => fields.includes(key) || optional.includes(key)))
}

function identifier(value) {
  check(typeof value === 'string' && /^[a-z][a-z0-9-]{0,47}$/.test(value))
  return value
}

function line(value, max) {
  check(typeof value === 'string' && value.length <= max * 2 && value.isWellFormed())
  const text = value.normalize('NFC')
  check(text.trim().length && !/[\p{Cc}\p{Bidi_Control}\u2028\u2029]/u.test(text))
  check([...text].length <= max)
  return text
}

export function normalizeBody(body) {
  check(Array.isArray(body) && body.length >= 1 && body.length <= 8)
  let remaining = 720
  return Array.from(body, paragraph => {
    check(Array.isArray(paragraph) && paragraph.length >= 1 && paragraph.length <= 12)
    return Array.from(paragraph, span => {
      record(span, ['text'], ['bold'])
      check(!Object.hasOwn(span, 'bold') || typeof span.bold === 'boolean')
      const text = line(span.text, 180)
      remaining -= [...text].length
      check(remaining >= 0)
      return { text, bold: span.bold === true }
    })
  })
}

function decode(cmd) {
  if (cmd?.kind === 'send') {
    record(cmd, ['kind', 'request', 'to', 'signed', 'body'])
    check(typeof cmd.signed === 'boolean')
    return { kind: 'send', request: identifier(cmd.request), to: identifier(cmd.to),
      signed: cmd.signed, body: normalizeBody(cmd.body) }
  }
  record(cmd, ['kind', 'request', 'id', 'version'])
  check(['take', 'release', 'deliver', 'return', 'collect'].includes(cmd.kind))
  check(Number.isSafeInteger(cmd.version) && cmd.version > 0)
  return { kind: cmd.kind, request: identifier(cmd.request),
    id: identifier(cmd.id), version: cmd.version }
}

function summary(letter) {
  return { id: letter.id, version: letter.version, status: letter.status }
}

function transition(letter, actor, cmd) {
  // Check participation before disclosing a version mismatch.
  const assigned = actor.courier && letter.carrier === actor.id
  const recipient = letter.to === actor.id
  const sender = letter.from === actor.id
  if (cmd.kind === 'take') check(actor.courier && !sender && !recipient, 'DENIED')
  if (cmd.kind === 'deliver' || cmd.kind === 'release') check(assigned, 'DENIED')
  if (cmd.kind === 'return') check(assigned || recipient, 'DENIED')
  if (cmd.kind === 'collect') check(recipient || sender, 'DENIED')
  check(letter.version === cmd.version, 'STALE')
  check(letter.version < Number.MAX_SAFE_INTEGER, 'EXHAUSTED')

  let status
  if (cmd.kind === 'take' && letter.status === 'queued') status = 'carried'
  if (cmd.kind === 'release' && letter.status === 'carried') status = 'queued'
  if (cmd.kind === 'deliver' && letter.status === 'carried') status = 'waiting'
  if (cmd.kind === 'return' && (
    (assigned && letter.status === 'carried') || (recipient && letter.status === 'waiting')
  )) status = 'returned'
  if (cmd.kind === 'collect') {
    if (recipient && letter.status === 'waiting') status = 'received'
    if (sender && letter.status === 'returned') status = 'recovered'
  }
  check(status, 'STATE')
  return { ...letter, status, version: letter.version + 1,
    carrier: status === 'carried' ? actor.id : null }
}

export function createPostOffice(directory) {
  check(Array.isArray(directory) && directory.length > 0)
  const people = new Map()
  const couriers = new Set()
  const letters = new Map()
  const receipts = new Map()
  for (const person of directory) {
    record(person, ['id', 'name', 'station'], ['courier'])
    const id = identifier(person.id)
    check(!people.has(id) && (!Object.hasOwn(person, 'courier') || typeof person.courier === 'boolean'))
    people.set(id, { id, name: line(person.name, 48), station: identifier(person.station),
      courier: person.courier === true })
    if (people.get(id).courier) couriers.add(id)
    receipts.set(id, new Map())
  }

  function member(id) {
    const actor = people.get(id)
    check(actor, 'DENIED')
    return actor
  }

  function dispatch(actorId, command) {
    const actor = member(actorId)
    const cmd = decode(command)
    const log = receipts.get(actorId)
    const previous = log.get(cmd.request)
    const fingerprint = JSON.stringify(cmd)
    if (previous) {
      check(previous.fingerprint === fingerprint, 'REUSED')
      return { ...previous.result }
    }

    let next
    if (cmd.kind === 'send') {
      check(actor.id !== cmd.to && people.has(cmd.to), 'DESTINATION')
      const excluded = Number(couriers.has(actor.id)) + Number(couriers.has(cmd.to))
      check(couriers.size > excluded, 'NO_ROUTE')
      next = {
        id: 'mail-' + (letters.size + 1), version: 1, status: 'queued', carrier: null,
        from: actor.id, to: cmd.to, signature: cmd.signed ? actor.name : null, body: cmd.body
      }
    } else {
      const current = letters.get(cmd.id)
      check(current, 'DENIED')
      next = transition(current, actor, cmd)
    }
    const result = summary(next)
    letters.set(next.id, next)
    log.set(cmd.request, { fingerprint, result })
    return { ...result }
  }

  function routes(actorId) {
    const actor = member(actorId)
    check(actor.courier, 'DENIED')
    const orders = []
    for (const letter of letters.values()) {
      if (letter.from === actorId || letter.to === actorId) continue
      if (letter.status === 'queued' || letter.carrier === actorId) {
        orders.push({ ...summary(letter), station: people.get(letter.to).station })
      }
    }
    return orders
  }

  function mailbox(actorId) {
    member(actorId)
    const entries = []
    for (const letter of letters.values()) {
      if (letter.from === actorId) entries.push({ ...summary(letter), box: 'out' })
      if (letter.to === actorId && ['waiting', 'received'].includes(letter.status)) {
        entries.push({ ...summary(letter), box: 'in' })
      }
    }
    return entries
  }

  function read(actorId, id) {
    member(actorId)
    const letter = letters.get(id)
    check(letter && (letter.from === actorId ||
      (letter.to === actorId && letter.status === 'received')), 'DENIED')
    return { ...summary(letter), signature: letter.signature, body: structuredClone(letter.body) }
  }

  return Object.freeze({ dispatch, mailbox, read, routes })
}
