import { EventBus } from '../packages/skymp-event-bus/index.js'
import { StateManager } from '../packages/skymp-state-manager/index.js'
import { createTrack, grantXp } from '../packages/skymp-progression/index.js'
import { compileBook, planCraft } from '../packages/skymp-crafting/index.js'
import { parseConfig } from '../packages/skymp-config/index.js'
import { createInventory, exchange } from '../packages/skymp-inventory/index.js'
import { createLedger, transfer } from '../packages/skymp-economy/index.js'
import { timeline } from '../packages/skymp-test-kit/index.js'
import { createChannel } from '../packages/skymp-ui-bridge/index.js'
import { compilePolicy } from '../packages/skymp-permissions/index.js'
import { createLogger } from '../packages/skymp-logger/index.js'
import { openSnapshots } from '../packages/skymp-persistence/index.js'
import { install, type Host } from '../templates/skymp-server-starter/gamemode.js'

// Compile only, never executed.
export function consumer(host: Host, path: string) {
  const plan = planCraft(compileBook([{ id: 'test', take: [{item:'a',quantity:1}],
    give: [{item:'b',quantity:1}], fee: 1, xp: 1, maxBatch: 1 }]), 'test')
  const items = exchange(createInventory(3, plan.take),plan)
  const funds = transfer(createLedger([{id:'u',balance:3},{id:'v',balance:0}]),{from:'u',to:'v',amount:plan.fee})
  const grant = grantXp(createTrack([0,2]),0,plan.xp)
  const queue = timeline<number>()
  queue.send(grant.xp)
  const config = parseConfig({LIMIT:{type:'integer',default:1}}, {})
  const state = new StateManager<number>()
  const version = state.write('session',0,config.LIMIT)
  const policy = compilePolicy({owner:{allow:['view']}})
  const stream = new EventBus<{updated: number}>()
  stream.on('updated', xp => createLogger().log('info','update',{xp}))
  const wire = createChannel('demo',(x): x is number => typeof x === 'number')
  const result = wire.receive(wire.encode(1,grant.xp))
  if (result.ok && policy.can(['owner'],'view')) void stream.emit('updated',result.data)
  // @ts-expect-error audience only accepts numeric XP
  void stream.emit('updated','bad')
  return { items, funds, handle: install(host), saved:openSnapshots(path).write('a',0,version) }
}
