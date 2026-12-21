// SPDX-License-Identifier: MIT
// Exercise the public declarations with the same imports a server adapter uses.
import { openMarket, type Market } from '../packages/skymp-market/index.js'
import { createGuild, roleOf, updateGuild } from '../packages/skymp-guilds/index.js'
import { createTenancy, updateTenancy, canUse } from '../packages/skymp-tenancy/index.js'
import { createStable, transition } from '../packages/skymp-mounts/index.js'
import { planEncounter } from '../packages/skymp-encounters/index.js'
import { compileLoot, drawLoot, describeLoot } from '../packages/skymp-loot/index.js'
import { createEffects, applyEffect, selectEffects, advanceTo, dispel } from '../packages/skymp-effects/index.js'
import { evaluateAttribute } from '../packages/skymp-attributes/index.js'
import { createNode, reserve, harvest } from '../packages/skymp-harvesting/index.js'
import { createTool, wear, repairCost, repair, transferTool } from '../packages/skymp-durability/index.js'
import { createPostOffice, normalizeBody, type PostOffice } from '../packages/skymp-mail/index.js'

export function world() {
  const guild = createGuild('miners', 'ada', 20)
  const crew = updateGuild(guild, 'ada', guild.revision, { kind: 'admit', target: 'ben' })
  const house = createTenancy('lodge', 'ada')
  const lodge = updateTenancy(house, 'ada', house.revision, 0, {
    kind: 'grant', holder: 'ben', until: 1000, store: roleOf(crew, 'ben') === 'steward'
  })
  const access = canUse(lodge, 'ben', 'visit', 1)

  const stall = createStable({ slot: 'pony', owner: 'ben' })
  const rider = transition(stall, 0, { type: 'connect', actor: 'ben', region: 'ridge' }).state
  const mount = transition(rider, 1, { type: 'summon', session: rider.session, generation: rider.generation })
  const ttl = mount.state.status === 'stabled' ? 0 : mount.state.until - mount.state.now

  const room = planEncounter([{ id: 'wolf', cost: 2, limit: 3, biomes: ['ridge'] }],
    { biome: 'ridge', budget: 5, slots: 2 })
  const table = compileLoot([{ id: 'hide', weight: 1, give: [{ item: 'hide', quantity: 1 }] }])
  const reward = drawLoot(table, upper => upper - 1)
  const forecast = describeLoot(table).map(row => row.mean * room.count)

  const effects = applyEffect(createEffects([{ group: 'food', slots: 1 }]), {
    id: 'warmth', source: 'tea', group: 'food', priority: 1, durationMs: 500
  })
  const buffs = selectEffects(advanceTo(effects, 100))
  const speed = evaluateAttribute({ base: 10, min: 0, max: 20 },
    buffs.active.map(({ id }) => ({ id, flat: 1, bps: 500 })))
  const cleared = dispel(effects, { source: 'tea' })

  const vein = createNode({ capacity: 4, slots: 1, quota: 2, cycleMs: 5000,
    workMs: 500, graceMs: 50, cooldownMs: 20 })
  const { node, ticket } = reserve(vein, 'ben', 1)
  const stock = harvest(node, ticket.actor, ticket.id, ticket.readyAt).stock
  const pick = createTool('pick', 'ben', 10)
  const used = wear(pick, 'ben', pick.revision, 1)
  const unit = repairCost(used, 1, 2)
  const fixed = repair(used, 'ben', used.revision, 1)
  const tool = transferTool(fixed, 'ben', fixed.revision, 'ada')

  const market = openMarket(':memory:', [
    { actor: 'ben', credits: 0, capacity: 10, goods: [{ sku: 'ore', qty: 1 }] },
    { actor: 'ada', credits: 20, capacity: 10, goods: [] }
  ])
  try {
    const { listing, revision } = market.execute('ben', { kind: 'list', request: 'lot', sku: 'ore', qty: 1, unit })
    const sale = market.execute('ada', { kind: 'buy', request: 'order', listing, revision, qty: 1 })
    const office = createPostOffice([
      { id: 'ben', name: 'Ben', station: 'ridge' },
      { id: 'ada', name: 'Ada', station: 'town' },
      { id: 'cy', name: 'Cy', station: 'town', courier: true }
    ])
    const body = normalizeBody([[{ text: 'Paid ', bold: true }, { text: String(sale.total) }]])
    const sent = office.dispatch('ben', { kind: 'send', request: 'receipt', to: 'ada', signed: true, body })
    const letter = office.read('ben', sent.id)
    const routes = office.routes('cy').map(route => route.station)
    return { access, ttl, reward, forecast, speed, cleared, stock, tool, sale, letter, routes }
  } finally {
    market.close()
  }
}

// Compile only. Each directive should fail the build if the API becomes too permissive.
export function rejectedCalls(market: Market, office: PostOffice) {
  const guild = createGuild('miners', 'ada')
  // @ts-expect-error Leadership requires a handover.
  updateGuild(guild, 'ada', 0, { kind: 'appoint', target: 'ben', role: 'leader' })
  // @ts-expect-error A key must explicitly grant or deny storage.
  updateTenancy(createTenancy('lodge', 'ada'), 'ada', 0, 0, { kind: 'grant', holder: 'ben', until: 10 })
  // @ts-expect-error A summon must reference the generation as well as the session.
  transition(createStable({ slot: 'pony', owner: 'ben' }), 0, { type: 'summon', session: 1 })
  // @ts-expect-error Only compileLoot can issue a table.
  drawLoot({ tickets: 1, entries: [] }, () => 0)
  // @ts-expect-error Empty filters cannot clear all effects.
  dispel(createEffects([]), {})
  // @ts-expect-error Routes must never disclose the letter body.
  office.routes('cy').map(route => route.body)
  // @ts-expect-error A purchase needs the revision observed by the buyer.
  market.execute('ada', { kind: 'buy', request: 'order', listing: 'ben/lot', qty: 1 })
}
