// SPDX-License-Identifier: MIT
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { countItem } from '../../packages/skymp-inventory/index.js'
import { openRuins, rooms } from './index.js'
import { seededPicker, simulate } from './simulate.js'

const member = (actor, items = []) => ({ actor, bag: { capacity: 40, items } })
const run = (pick, roster = [member('ivy')]) => openRuins({ runId: 'opal', roster, pick })

test('room order and authorization do not disclose a prize', () => {
  const host = run(() => 11)
  assert.throws(() => host.claim('tom', 'garden'), /NOT_IN_PARTY/)
  assert.throws(() => host.bag('tom'), /NOT_IN_PARTY/)
  assert.throws(() => host.claim('ivy', 'grotto'), /UNKNOWN_ROOM/)
  assert.throws(() => host.claim('ivy', 'garden'), /LOCKED/)
  assert.throws(() => host.markCleared('attic'), /ROOM_ORDER/)
  for (const room of rooms) host.markCleared(room.biome)
  assert.throws(() => host.markCleared(undefined), /ROOM_ORDER/)
  assert.throws(() => run(() => 0, [member('ivy'), member('ivy')]), /DUPLICATE_ACTOR/)
  assert.throws(() => run(() => 0, []), /ROSTER_SIZE/)
})

test('two actors may each claim once and a duplicate never repeats the credit', () => {
  let draws = 0
  const host = run(() => { draws++; return 11 }, [member('ivy'), member('tom')])
  host.markCleared('garden')
  const receipt = host.claim('ivy', 'garden')
  assert.equal(host.claim('ivy', 'garden'), receipt)
  assert.equal(countItem(host.bag('tom'), 'chalk'), 0)
  assert.notEqual(host.claim('tom', 'garden').id, receipt.id)
  for (const actor of ['ivy', 'tom']) assert.equal(countItem(host.bag(actor), 'chalk'), 9)
  assert.equal(draws, 6)
})

test('check capacity for the largest bundle across the whole party before any draws', () => {
  let draws = 0
  const pick = upper => { draws++; return upper - 1 }
  const guest = capacity => ({ actor: 'tom', bag: { capacity, items: [] } })
  assert.throws(() => run(pick, [member('ivy'), guest(10)]), /BAG_TOO_SMALL/)
  assert.equal(draws, 0)
  const host = run(pick, [guest(11)])
  host.markCleared('garden')
  assert.equal(host.claim('tom', 'garden').outcome, 'mirror')
  assert.equal(draws, rooms.length)
})

test('failed credit leaves the bag and its original prize intact', () => {
  let draws = 0
  const host = run(() => draws++ === 0 ? 11 : 0, [member('ivy', [{ item: 'sand', quantity: 30 }])])
  host.markCleared('garden')
  const before = host.bag('ivy')
  assert.throws(() => host.claim('ivy', 'garden'), /CAPACITY_EXCEEDED/)
  assert.equal(host.bag('ivy'), before)
  host.discard('ivy', [{ item: 'sand', quantity: 1 }])
  assert.equal(host.claim('ivy', 'garden').outcome, 'mirror')
  assert.equal(countItem(host.bag('ivy'), 'prism'), 2)
  assert.equal(draws, 3)
})

test('empty prizes issue stable receipts as well', () => {
  const host = run(() => 0)
  host.markCleared('garden')
  const receipt = host.claim('ivy', 'garden')
  assert.deepEqual(receipt.give, [])
  assert.equal(receipt, host.claim('ivy', 'garden'))
  assert.deepEqual(host.bag('ivy').items, [])
})

test('convolution preserves all ticket triples and the exact first moment', () => {
  const { distribution, denominator } = simulate(500, 73)
  assert.equal(denominator, 1728)
  const mass = distribution.reduce((n, row) => n + row.mass, 0)
  assert.equal(mass, denominator)
  assert.equal(distribution.reduce((n, row) => n + row.mass * row.amount, 0) / mass, 7.75)
  assert.equal(distribution[0].mass, 27)
  assert.equal(distribution.at(-1).amount, 27)
  assert.equal(distribution.at(-1).mass, 1)
  assert.equal(distribution.reduce((n, row) => n + row.observed, 0), 500)
})

test('seeded output repeats exactly and validates all exposed bounds', () => {
  const a = simulate(24000, 73)
  assert.deepEqual(simulate(24000, 73), a)
  assert.equal(a.meanChalk, 185821 / 24000)
  assert.equal(a.meanPrisms, 23907 / 24000)
  for (const invalid of [0, -1, 0.25, 2147483647, '1']) {
    assert.throws(() => seededPicker(invalid))
    assert.throws(() => seededPicker(1)(invalid))
    assert.throws(() => simulate(invalid, 1))
  }
})

test('CLI rejects unreadable arguments before running a simulation', () => {
  const path = fileURLToPath(new URL('./simulate.js', import.meta.url))
  const result = spawnSync(process.execPath, [path, '1e2', '9'], { encoding: 'utf8' })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /POSITIVE_DECIMAL_REQUIRED/)
})
