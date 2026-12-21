// SPDX-License-Identifier: MIT
function key(value) {
  if (typeof value !== 'string' || !/^[a-z][a-z0-9-]{0,39}$/.test(value)) {
    throw new TypeError('INVALID_IDENTIFIER')
  }
  return value
}

function integer(value, lo, hi, code) {
  if (!Number.isSafeInteger(value) || value < lo || value > hi) throw new RangeError(code)
  return value
}

function eligible(catalog, biome) {
  if (!Array.isArray(catalog) || !catalog.length || catalog.length > 32) {
    throw new RangeError('CATALOG_SIZE')
  }
  const seen = new Set()
  const pool = []
  for (const row of catalog) {
    const id = key(row?.id)
    if (seen.has(id)) throw new RangeError('DUPLICATE_ID')
    seen.add(id)
    const cost = integer(row.cost, 1, 1024, 'INVALID_COST')
    const limit = integer(row.limit, 1, 12, 'INVALID_LIMIT')
    if (!Array.isArray(row.biomes) || !row.biomes.length || row.biomes.length > 32) {
      throw new RangeError('BIOME_LIST')
    }
    const habitats = new Set()
    for (const tag of row.biomes) {
      if (habitats.has(key(tag))) throw new RangeError('DUPLICATE_BIOME')
      habitats.add(tag)
    }
    if (habitats.has(biome)) pool.push({ id, cost, limit })
  }
  return pool.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
}

export function planEncounter(catalog, room) {
  const biome = key(room?.biome)
  const budget = integer(room.budget, 0, 1024, 'INVALID_BUDGET')
  const slots = integer(room.slots, 0, 12, 'INVALID_SLOTS')
  const pool = eligible(catalog, biome)
  // For each reachable spend keep the smallest roster. Future kinds have
  // independent caps, so a bigger roster at that spend can never help.
  const best = Array(budget + 1)
  best[0] = { count: 0, members: [] }
  for (const kind of pool) {
    // Descending order ensures the source predates this kind's allocation.
    for (let spend = budget - kind.cost; spend >= 0; spend--) {
      const source = best[spend]
      if (!source) continue
      const max = Math.min(kind.limit, slots - source.count, Math.floor((budget - spend) / kind.cost))
      for (let quantity = 1; quantity <= max; quantity++) {
        const total = spend + quantity * kind.cost
        const count = source.count + quantity
        if (best[total] && best[total].count <= count) continue
        const member = Object.freeze({ id: kind.id, cost: kind.cost, quantity })
        best[total] = { count, members: [...source.members, member] }
      }
    }
  }
  let spent = budget
  while (!best[spent]) spent--
  const { count, members } = best[spent]
  return Object.freeze({ biome, spent, left: budget - spent, count, members: Object.freeze(members) })
}
