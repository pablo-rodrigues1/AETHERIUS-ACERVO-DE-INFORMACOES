// SPDX-License-Identifier: MIT
import { planEncounter } from '../../packages/skymp-encounters/index.js'
import { compileLoot, drawLoot } from '../../packages/skymp-loot/index.js'
import { createInventory, exchange } from '../../packages/skymp-inventory/index.js'

export const rewards = compileLoot([
  { id: 'dust', weight: 3, give: [] },
  { id: 'fragment', weight: 6, give: [{ item: 'chalk', quantity: 2 }] },
  { id: 'vein', weight: 2, give: [{ item: 'chalk', quantity: 5 }, { item: 'prism', quantity: 1 }] },
  { id: 'mirror', weight: 1, give: [{ item: 'chalk', quantity: 9 }, { item: 'prism', quantity: 2 }] }
])

const largestBundle = Math.max(...rewards.entries.map(({ give }) =>
  give.reduce((total, stack) => total + stack.quantity, 0)))

const kinds = [
  { id: 'paper-moth', cost: 3, limit: 3, biomes: ['garden', 'attic'] },
  { id: 'ring-bell', cost: 5, limit: 1, biomes: ['garden', 'kiln'] },
  { id: 'clay-owl', cost: 7, limit: 2, biomes: ['attic', 'kiln'] }
]
export const rooms = Object.freeze([
  planEncounter(kinds, { biome: 'garden', budget: 9, slots: 3 }),
  planEncounter(kinds, { biome: 'attic', budget: 13, slots: 3 }),
  planEncounter(kinds, { biome: 'kiln', budget: 20, slots: 3 })
])

function identifier(id) {
  if (typeof id !== 'string' || !/^[a-z][a-z0-9-]{0,39}$/.test(id)) throw new TypeError('INVALID_ID')
  return id
}

export function openRuins({ runId, roster, pick }) {
  identifier(runId)
  if (!Array.isArray(roster) || roster.length < 1 || roster.length > 8) throw new RangeError('ROSTER_SIZE')
  const players = new Map()
  for (const row of roster) {
    const id = identifier(row?.actor)
    if (players.has(id)) throw new RangeError('DUPLICATE_ACTOR')
    const bag = createInventory(row.bag.capacity, row.bag.items)
    // Discarding can free occupied space, but cannot increase total capacity.
    if (bag.capacity < largestBundle) throw new RangeError('BAG_TOO_SMALL')
    players.set(id, { bag, chests: new Map() })
  }
  // Draw exactly once per personal chest. A full bag never rerolls a prize.
  for (const player of players.values()) {
    for (const room of rooms) {
      player.chests.set(room.biome, { prize: drawLoot(rewards, pick), receipt: null })
    }
  }
  let cleared = 0
  function playerFor(actor) {
    const player = players.get(actor)
    if (!player) throw new Error('NOT_IN_PARTY')
    return player
  }
  return Object.freeze({
    // Only the encounter controller may call this method.
    markCleared(roomId) {
      if (cleared >= rooms.length || rooms[cleared].biome !== roomId) throw new Error('ROOM_ORDER')
      return ++cleared
    },
    claim(actor, roomId) {
      const player = playerFor(actor)
      const chest = player.chests.get(roomId)
      if (!chest) throw new Error('UNKNOWN_ROOM')
      if (chest.receipt) return chest.receipt
      if (!rooms.slice(0, cleared).some(room => room.biome === roomId)) throw new Error('LOCKED')
      const next = exchange(player.bag, { give: chest.prize.give })
      const receipt = Object.freeze({
        id: [runId, actor, roomId].join('/'),
        outcome: chest.prize.id,
        give: chest.prize.give
      })
      player.bag = next
      chest.receipt = receipt
      return receipt
    },
    discard(actor, stacks) {
      const player = playerFor(actor)
      player.bag = exchange(player.bag, { take: stacks })
    },
    bag(actor) { return playerFor(actor).bag }
  })
}
