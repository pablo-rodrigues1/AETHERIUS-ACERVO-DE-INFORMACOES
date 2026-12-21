import { createCounter } from './counter.js'
import { timeline } from '../../packages/skymp-test-kit/index.js'

const open = createCounter()
const author = open('juno', 'dock')
const recipient = open('elva', 'hall')
const rider = open('spar', 'dock')
const letter = author.submit({
  kind: 'send', request: 'invitation', to: 'elva', signed: true,
  body: [[{ text: 'Join us at ' }, { text: 'sunrise.', bold: true }], [{ text: 'Bring a map.' }]]
})
const [route] = rider.board()
const claimed = rider.submit({ kind: 'take', request: 'pickup', id: route.id, version: route.version })
const clock = timeline()
clock.send({ kind: 'deliver', request: 'visit', id: claimed.id, version: claimed.version }, [4, 19])
const arriving = open('spar', 'hall')
const replies = clock.advance(20).map(row => arriving.submit(row.body))
const [item] = recipient.inbox()
const final = recipient.submit({ kind: 'collect', request: 'pickup', id: item.id, version: item.version })
const opened = recipient.read(letter.id)
console.log(JSON.stringify({
  station: route.station, copies: replies.length, counterVersion: replies[1].version,
  letters: recipient.inbox().length, status: final.status, paragraphs: opened.body.length,
  signed: opened.signature !== null
}))
