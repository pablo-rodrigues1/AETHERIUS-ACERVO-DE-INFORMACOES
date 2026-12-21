// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { createTrack, grantXp, levelAt } from './index.js'

test('binary search agrees with the linear model including exact thresholds', () => {
  const input = [0, 1, 7, 22, 45, 55, 90, 250]
  const track = createTrack(input)
  input[1] = 42
  assert.equal(levelAt(track, 1), 2)
  for (let xp = 0; xp < 300; xp++) {
    assert.equal(levelAt(track, xp), track.filter(n => n <= xp).length)
  }
  assert.throws(() => track.push(300), TypeError)
})

test('a single grant crosses several levels and preserves XP after the last', () => {
  const track = createTrack([0, 5, 11, 18])
  assert.deepEqual(grantXp(track, 1, 10), { xp: 11, previousLevel: 1, level: 3, untilNext: 7 })
  assert.deepEqual(grantXp(track, 18, 9), { xp: 27, previousLevel: 4, level: 4, untilNext: null })
  assert.equal(levelAt(createTrack([0]), 4), 1)
})

test('restored data must be recompiled, grants and thresholds are exact', () => {
  for (const bad of [[], [1], [0, 0], [0, 4, 2], [0, 1.25], [0, NaN], [0, , 3]]) {
    assert.throws(() => createTrack(bad), RangeError)
  }
  const track = createTrack([0])
  assert.throws(() => levelAt([...track], 3), /UNCOMPILED/)
  assert.throws(() => levelAt(track, -1), /INVALID_XP/)
  assert.throws(() => grantXp(track, 1, 0), /INVALID_GRANT/)
  assert.throws(() => grantXp(track, Number.MAX_SAFE_INTEGER, 1), /OVERFLOW/)
})
