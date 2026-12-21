import assert from 'node:assert/strict'
import test from 'node:test'
import { createCounter, renderLetter } from './counter.js'
import { timeline } from '../../packages/skymp-test-kit/index.js'

const send = {
  kind: 'send', request:'dawn', to:'elva', signed:true,
  body: [[{ text:'North' }, { text:' <br>', bold:true }], [{text:'At dawn.'}]]
}
const action = (kind, item) => ({ kind, request:kind, id:item.id, version:item.version })

test('routes never include body, and a superseded visit cannot finish delivery', () => {
  const open = createCounter()
  const author = open('juno', 'dock')
  const row = author.submit(send)
  const old = open('spar','dock')
  assert.deepEqual(old.board(), [{ ...row, station:'hall' }])
  assert.throws(() => old.read(row.id), /DENIED/)
  const packet = old.submit(action('take',row))
  assert.throws(() => old.submit(action('deliver',packet)), /WRONG_DESK/)
  const next = open('spar','hall')
  assert.throws(() => old.submit(action('release',packet)), /CLOSED/)
  old.close()
  assert.equal(next.submit(action('deliver',packet)).status, 'waiting')
  next.close()
  assert.throws(() => next.board(), /CLOSED/)
})

test('a repeated deposit and collection create one letter and a single completed version', () => {
  const open = createCounter()
  const row = open('juno','dock').submit(send)
  const packet = open('spar','dock').submit(action('take',row))
  const deliver = open('spar','hall')
  const clock = timeline()
  clock.send(action('deliver',packet),[50,1])
  const first = deliver.submit(clock.advance(1)[0].body)
  assert.throws(() => open('elva','dock').submit(action('collect',first)), /WRONG_DESK/)
  const reader = open('elva','hall')
  const result = reader.submit(action('collect',first))
  assert.deepEqual(deliver.submit(clock.advance(49)[0].body), first)
  assert.deepEqual(reader.submit(action('collect',first)), result)
  assert.deepEqual(reader.inbox(),[{ ...result, box:'in', version:4 }])
})

test('a refusal returns the envelope to the dock without revealing the message', () => {
  const open = createCounter()
  const row = open('juno','dock').submit(send)
  const packet = open('spar','dock').submit(action('take',row))
  const first = open('spar','hall').submit(action('deliver',packet))
  const reader = open('elva','hall')
  const refused = reader.submit(action('return',first))
  assert.throws(() => reader.read(row.id), /DENIED/)
  assert.throws(() => open('juno','hall').submit(action('collect',refused)), /WRONG_DESK/)
  assert.equal(open('juno','dock').submit(action('collect',refused)).status,'recovered')
})

test('a fake DOM records a fixed set of elements and no interpreted user formatting', () => {
  const author = createCounter()('juno','dock')
  const letter = author.read(author.submit(send).id)
  const container = {
    ownerDocument: { createElement(tag) {
      return { tag, children:[], append(child){ this.children.push(child) } }
    }},
    replaceChildren(...nodes){ this.nodes = nodes }
  }
  renderLetter(container,letter)
  assert.deepEqual(container.nodes.map(n => n.tag), ['p','p','footer'])
  assert.deepEqual(container.nodes[0].children.map(n => n.tag), ['span','strong'])
  assert.equal(container.nodes[0].children[1].textContent,' <br>')
  assert.equal(container.nodes[2].textContent,'Juno')
  renderLetter(container, { ...letter, signature:null })
  assert.equal(container.nodes.length, 2)
})

test('unknown accounts, injected sender fields and invalid counters cannot send a letter', () => {
  const open = createCounter()
  assert.throws(() => open('other','dock'), /NO_SESSION/)
  assert.throws(() => open('juno','outside'), /NO_SESSION/)
  assert.throws(() => open('juno','hall').submit(send), /WRONG_DESK/)
  assert.throws(() => open('elva','dock').submit({...send, from:'juno'}), /INVALID/)
  assert.deepEqual(open('vale','dock').board(), [])
})
