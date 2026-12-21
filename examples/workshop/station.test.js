// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { workAtStation } from './station.js'
import { openWorkshop } from './workshop.js'

const request = { id: 'a', recipe: 'paper-kite', count: 1, revision: 0 }
const context = { role: 'paper-guide', station: 'club-table', inReach: true, supervisingXp: 12 }

test('all gates come from an independent server context and the threshold is inclusive', () => {
  const state = openWorkshop()
  for (const patch of [{ role: 'guest' }, { station: 'elsewhere' }, { inReach: 'yes' }]) {
    assert.throws(() => workAtStation(state, request, { ...context, ...patch }), /STATION_DENIED/)
  }
  assert.throws(() => workAtStation(state, request, { ...context, supervisingXp: 11 }), /TRAINING/)
  assert.throws(() => workAtStation(state, { ...request, ...context }, context), /INVALID_REQUEST/)
  assert.equal(workAtStation(state, request, context).xp, 8)
  assert.equal(state.revision, 0)
})
