// SPDX-License-Identifier: MIT
// Only accept arrays validated here. Recompile JSON thresholds after loading a save.
const compiled = new WeakSet()

export function createTrack(thresholds) {
  if (!Array.isArray(thresholds)) throw new TypeError('EXPECTED_THRESHOLDS')
  const copy = [...thresholds]
  if (copy[0] !== 0) throw new RangeError('FIRST_THRESHOLD_MUST_BE_ZERO')
  let previous = -1
  for (const threshold of copy) {
    if (!Number.isSafeInteger(threshold) || threshold <= previous) {
      throw new RangeError('INVALID_THRESHOLD')
    }
    previous = threshold
  }
  compiled.add(copy)
  return Object.freeze(copy)
}

export function levelAt(track, xp) {
  if (!compiled.has(track)) throw new TypeError('UNCOMPILED_TRACK')
  if (!Number.isSafeInteger(xp) || xp < 0) throw new RangeError('INVALID_XP')
  // Upper bound: count thresholds less than or equal to xp.
  let low = 0
  let high = track.length
  while (low < high) {
    const mid = low + Math.floor((high - low) / 2)
    if (track[mid] <= xp) low = mid + 1
    else high = mid
  }
  return low
}

export function grantXp(track, xp, points) {
  const previousLevel = levelAt(track, xp)
  if (!Number.isSafeInteger(points) || points <= 0) throw new RangeError('INVALID_GRANT')
  if (points > Number.MAX_SAFE_INTEGER - xp) throw new RangeError('XP_OVERFLOW')
  const next = xp + points
  const level = levelAt(track, next)
  const untilNext = level < track.length ? track[level] - next : null
  return Object.freeze({ xp: next, previousLevel, level, untilNext })
}
