import test from 'node:test'
import assert from 'node:assert/strict'
import { createPostOffice, normalizeBody } from './index.js'

const users = [
  { id: 'ada', name: 'Ada', station: 'mill' },
  { id: 'eli', name: 'Eli', station: 'pier' },
  { id: 'ren', name: 'Ren', station: 'mill', courier: true },
  { id: 'tam', name: 'Tam', station: 'pier', courier: true }
]
const make = () => createPostOffice(users)
const post = () => ({ kind: 'send', request: 'one', to: 'eli', signed: true,
  body: [[{ text: 'At dawn' }, { text: ' arrive early', bold: true }], [{ text: 'Thank you' }]] })
const step = (kind, { id, version }) => ({ id, version, kind, request: kind + '-' + version })
const fails = code => error => error.message === code

test('recipient collects once, bystander and carrier see no private contents', () => {
  const office = make()
  const first = office.dispatch('ada', post())
  assert.deepEqual(office.mailbox('eli'), [])
  assert.deepEqual(office.routes('ren'), [{ id: first.id, status: 'queued', version: 1, station: 'pier' }])
  const carried = office.dispatch('ren', step('take', first))
  assert.deepEqual(office.routes('tam'), [])
  for (const who of ['ren','tam','eli','missing']) {
    assert.throws(() => office.read(who, first.id), fails('DENIED'))
  }
  const waiting = office.dispatch('ren', step('deliver', carried))
  assert.deepEqual(office.mailbox('eli'), [{ ...waiting, box: 'in' }])
  assert.throws(() => office.read('eli', waiting.id), fails('DENIED'))
  const accepted = office.dispatch('eli', step('collect', waiting))
  assert.equal(accepted.status, 'received')
  assert.deepEqual(office.dispatch('eli', step('collect', waiting)), accepted)
  assert.equal(office.read('eli', first.id).signature, 'Ada')
  assert.deepEqual(office.read('eli', first.id).body, normalizeBody(post().body))
  assert.deepEqual(office.mailbox('ren'), [])
  assert.throws(() => office.read('tam', first.id), fails('DENIED'))
  assert.throws(() => office.dispatch('eli', step('return', accepted)), fails('STATE'))
})

test('signature uses directory snapshot and unsigned mail has no sender identity', () => {
  const people = structuredClone(users)
  const office = createPostOffice(people)
  people[0].name = 'Forged'
  const signed = office.dispatch('ada', post())
  assert.equal(office.read('ada', signed.id).signature, 'Ada')
  const first = office.dispatch('ada', { ...post(), signed: false, request: 'two' })
  const carried = office.dispatch('ren', step('take', first))
  const waiting = office.dispatch('ren', step('deliver', carried))
  const got = office.dispatch('eli', step('collect', waiting))
  assert.deepEqual(office.read('eli', got.id), { ...got, signature: null, body: normalizeBody(post().body) })
  assert.throws(() => office.dispatch('ada', { ...post(), signature: 'Fake' }), fails('INVALID'))
})

test('sender recovers an envelope returned either in transit or at the counter', () => {
  for (const atCounter of [false, true]) {
    const office = make()
    const first = office.dispatch('ada', post())
    const carried = office.dispatch('ren', step('take', first))
    const next = atCounter ? office.dispatch('ren', step('deliver', carried)) : carried
    const back = office.dispatch(atCounter ? 'eli' : 'ren', step('return', next))
    assert.equal(back.status, 'returned')
    assert.deepEqual(office.mailbox('eli'), [])
    assert.throws(() => office.dispatch('eli', step('collect', back)), fails('STATE'))
    assert.equal(office.dispatch('ada', step('collect', back)).status, 'recovered')
    assert.throws(() => office.read('eli', first.id), fails('DENIED'))
  }
})

test('two competing couriers, a release and a delayed delivery leave one carrier', () => {
  const office = make()
  const first = office.dispatch('ada', post())
  const carried = office.dispatch('ren', step('take', first))
  assert.throws(() => office.dispatch('tam', step('take', first)), fails('STALE'))
  assert.throws(() => office.dispatch('tam', step('deliver', carried)), fails('DENIED'))
  const released = office.dispatch('ren', step('release', carried))
  const second = office.dispatch('tam', step('take', released))
  assert.throws(() => office.dispatch('ren', step('deliver', carried)), fails('DENIED'))
  assert.equal(office.dispatch('tam', step('deliver', second)).status, 'waiting')
  assert.deepEqual(office.dispatch('ren', step('take', first)), carried)
  assert.deepEqual(office.routes('ren'), [])
})

test('a sender or recipient cannot claim the route even when also a courier', () => {
  const office = createPostOffice([...users, {id:'sol', name:'Sol', station:'mill', courier:true}])
  const entry = office.dispatch('ren', { ...post(), to: 'tam' })
  for (const who of ['ren','tam','ada']) {
    assert.throws(() => office.dispatch(who, step('take', entry)), fails('DENIED'))
  }
  assert.deepEqual(office.routes('ren'), [])
  assert.deepEqual(office.routes('tam'), [])
  assert.throws(() => office.routes('ada'), fails('DENIED'))
  assert.throws(() => office.mailbox('ghost'), fails('DENIED'))
})

test('requests are scoped by actor, normalized content and successful decisions', () => {
  const office = make()
  assert.throws(() => office.dispatch('ada', { ...post(), to: 'ada' }), fails('DESTINATION'))
  assert.throws(() => office.dispatch('ada', { ...post(), to: 'unknown' }), fails('DESTINATION'))
  const a = office.dispatch('ada', { ...post(), body: [[{ text: 'e\u0301' }]] })
  const b = office.dispatch('ada', { ...post(), body: [[{ bold: false, text: 'é' }]] })
  assert.deepEqual(a, b)
  assert.throws(() => office.dispatch('ada', post()), fails('REUSED'))
  const c = office.dispatch('eli', { ...post(), to: 'ada' })
  assert.notEqual(c.id, a.id)
  assert.equal(office.mailbox('ada').length, 1)
})

test('commands, projections, receipts and bodies are isolated from mutation', () => {
  const office = make()
  const cmd = post()
  const sent = office.dispatch('ada', cmd)
  sent.version = 99
  cmd.body[0][0].text = 'changed'
  office.read('ada', sent.id).body[0][0].text = 'also changed'
  office.routes('ren')[0].station = 'bad'
  assert.equal(office.dispatch('ada', post()).version, 1)
  assert.equal(office.read('ada', sent.id).body[0][0].text, 'At dawn')
  assert.equal(office.routes('ren')[0].station, 'pier')
})

test('Unicode limits, dense arrays and a closed formatting vocabulary', () => {
  const full = Array.from({ length: 4 }, () => ({ text: '🪶'.repeat(180) }))
  assert.equal(normalizeBody([full])[0].length, 4)
  for (const bad of [
    [], [[]], Array(1), [Array(1)], Array(9).fill([{ text: 'a' }]), [Array(13).fill({ text: 'a' })],
    [[...full, { text: 'x' }]], [[{ text: 'a'.repeat(181) }]], [[{ text: 'x', bold: 1 }]],
    [[{ text: 'x', url: 'file' }]], [[{ text: ' ' }]], [[{ text: '\ud800' }]],
    [[{ text: 'x\ny' }]], [[{ text: 'x\u202ey' }]]
  ]) assert.throws(() => normalizeBody(bad), fails('INVALID'))
})

test('rejects every Unicode bidi control in names and text while accepting ordinary RTL letters', () => {
  const text = 'موعد اللقاء'
  assert.equal(normalizeBody([[{ text }]])[0][0].text, text)
  for (const code of [0x061c, 0x200e, 0x200f, 0x202a, 0x202b, 0x202c,
    0x202d, 0x202e, 0x2066, 0x2067, 0x2068, 0x2069]) {
    const mark = String.fromCodePoint(code)
    assert.throws(() => normalizeBody([[{ text: mark }]]), fails('INVALID'))
    assert.throws(() => normalizeBody([[{ text: 'a' + mark + 'b' }]]), fails('INVALID'))
    assert.throws(() => createPostOffice([{ ...users[0], name: 'Ada' + mark }]), fails('INVALID'))
  }
})

test('rejects malformed identities and commands before writing', () => {
  for (const rows of [[], [...users, users[0]], [{...users[0], courier: 1}]]) {
    assert.throws(() => createPostOffice(rows), fails('INVALID'))
  }
  const office = make()
  for (const cmd of [
    null, {}, { ...post(), signed: 1 }, { ...post(), from: 'eli' }, { ...post(), request: 'a b' },
    { ...post(), request: 'a'.repeat(49) }, { kind:'deliver', request:'d', id:'mail-1', version:1.5 }
  ]) assert.throws(() => office.dispatch('ada', cmd), fails('INVALID'))
  assert.deepEqual(office.mailbox('ada'), [])
})

test('do not enqueue mail when no independent courier exists in the roster', () => {
  const office = make()
  assert.throws(() => office.dispatch('ren', { ...post(), to:'tam' }), fails('NO_ROUTE'))
  assert.deepEqual(office.mailbox('ren'), [])
  const valid = office.dispatch('ren', post())
  assert.equal(valid.id, 'mail-1')
  assert.equal(office.routes('tam').length, 1)
})
