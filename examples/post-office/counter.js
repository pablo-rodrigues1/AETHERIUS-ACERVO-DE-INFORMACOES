// SPDX-License-Identifier: MIT
import { createPostOffice } from '../../packages/skymp-mail/index.js'

// Two counters. All recipients pick up at the same reading room.
// Only host code may call open() and choose the actor and station.
const roster = [
  { id: 'juno', name: 'Juno', station: 'hall' },
  { id: 'elva', name: 'Elva', station: 'hall' },
  { id: 'spar', name: 'Spar', station: 'hall', courier: true },
  { id: 'vale', name: 'Vale', station: 'hall', courier: true }
]
const desks = {
  dock: ['send', 'take', 'release', 'collect'],
  hall: ['deliver', 'return', 'collect']
}

export function createCounter() {
  const office = createPostOffice(roster)
  const sessions = new Map()

  return function open(actor, station) {
    if (!roster.some(person => person.id === actor) ||
        !['dock', 'hall'].includes(station)) throw new Error('NO_SESSION')
    const token = Symbol('current visit')
    sessions.set(actor, token)
    function current() {
      if (sessions.get(actor) !== token) throw new Error('CLOSED')
    }
    return Object.freeze({
      submit(command) {
        current()
        if (!desks[station].includes(command?.kind)) throw new Error('WRONG_DESK')
        if (command.kind === 'collect') {
          const box = station === 'hall' ? 'in' : 'out'
          if (!office.mailbox(actor).some(m => m.box === box && m.id === command.id)) {
            throw new Error('WRONG_DESK')
          }
        }
        return office.dispatch(actor, command)
      },
      inbox() { current(); return office.mailbox(actor) },
      board() { current(); return office.routes(actor) },
      read(id) { current(); return office.read(actor, id) },
      close() { if (sessions.get(actor) === token) sessions.delete(actor) }
    })
  }
}

// Supply a private DOM element controlled by the viewer. Text is never markup.
export function renderLetter(container, { signature, body }) {
  const doc = container.ownerDocument
  const paragraphs = body.map(runs => {
    const p = doc.createElement('p')
    for (const run of runs) {
      const element = doc.createElement(run.bold ? 'strong' : 'span')
      element.textContent = run.text
      p.append(element)
    }
    return p
  })
  if (signature !== null) {
    const footer = doc.createElement('footer')
    footer.textContent = signature
    paragraphs.push(footer)
  }
  container.replaceChildren(...paragraphs)
}
