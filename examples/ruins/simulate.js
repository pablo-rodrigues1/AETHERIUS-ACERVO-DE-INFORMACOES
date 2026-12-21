// SPDX-License-Identifier: MIT
import { pathToFileURL } from 'node:url'
import { rewards, rooms } from './index.js'
import { drawLoot } from '../../packages/skymp-loot/index.js'

// Simulation fixture only. Use a separate trusted picker in a live game.
export function seededPicker(seed) {
  const modulus = 2_147_483_647
  if (!Number.isSafeInteger(seed) || seed < 1 || seed >= modulus) throw new RangeError('SEED_RANGE')
  let state = seed
  return upper => {
    if (!Number.isSafeInteger(upper) || upper < 1 || upper >= modulus) throw new RangeError('UPPER_RANGE')
    const zone = modulus - 1 - (modulus - 1) % upper
    let value
    do {
      state = state * 48271 % modulus
      value = state - 1
    } while (value >= zone)
    return value % upper
  }
}

function units(row, item) {
  return row.give.find(stack => stack.item === item)?.quantity ?? 0
}

export function simulate(trials, seed) {
  if (!Number.isSafeInteger(trials) || trials < 1 || trials > 1_000_000) throw new RangeError('TRIALS_RANGE')
  const pick = seededPicker(seed)
  let theory = new Map([[0, 1]])
  for (const room of rooms) {
    const next = new Map()
    for (const [sum, mass] of theory) {
      for (const row of rewards.entries) {
        const key = sum + units(row, 'chalk')
        const combined = (next.get(key) ?? 0) + mass * row.weight
        if (!Number.isSafeInteger(combined)) throw new RangeError('MASS_OVERFLOW')
        next.set(key, combined)
      }
    }
    theory = next
  }
  const denominator = rewards.tickets ** rooms.length
  if (!Number.isSafeInteger(denominator)) throw new RangeError('MASS_OVERFLOW')
  const histogram = new Map()
  let chalk = 0
  let prisms = 0
  for (let i = 0; i < trials; i++) {
    let total = 0
    for (const room of rooms) {
      const outcome = drawLoot(rewards, pick)
      total += units(outcome, 'chalk')
      prisms += units(outcome, 'prism')
    }
    chalk += total
    histogram.set(total, (histogram.get(total) ?? 0) + 1)
  }
  const distribution = [...theory].sort(([a], [b]) => a - b).map(([amount, mass]) => ({
    amount, mass, probability: mass / denominator, observed: histogram.get(amount) ?? 0
  }))
  return { trials, seed, denominator, meanChalk: chalk / trials, meanPrisms: prisms / trials, distribution }
}

function decimal(text) {
  if (!/^[1-9][0-9]*$/.test(text)) throw new TypeError('POSITIVE_DECIMAL_REQUIRED')
  return Number(text)
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length > 4) throw new Error('EXTRA_ARGUMENT')
    const result = simulate(decimal(process.argv[2] ?? '24000'), decimal(process.argv[3] ?? '73'))
    console.log(JSON.stringify(result, null, 2))
  } catch (error) {
    console.error(error.message, 'Usage: node examples/ruins/simulate.js [trials] [seed]')
    process.exitCode = 1
  }
}
