// SPDX-License-Identifier: MIT
import { openRuins, rewards, rooms } from './index.js'
import { seededPicker } from './simulate.js'
import { describeLoot } from '../../packages/skymp-loot/index.js'

const actor = 'ivy'
const host = openRuins({
  runId: 'glasshouse-8',
  roster: [{ actor, bag: { capacity: 40, items: [] } }],
  pick: seededPicker(73)
})
console.log('Expected yield per chest', describeLoot(rewards))
for (const room of rooms) {
  console.log('Plan', room.biome, room.spent, room.left, room.members)
  host.markCleared(room.biome)
  const receipt = host.claim(actor, room.biome)
  const repeat = host.claim(actor, room.biome)
  console.log(receipt.id, receipt.outcome, { replay: receipt === repeat })
}
console.log('Final bag', host.bag(actor))
