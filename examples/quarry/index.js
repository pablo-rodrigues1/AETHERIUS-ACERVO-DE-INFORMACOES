// SPDX-License-Identifier: MIT
import { createNode, reserve, cancel, advanceNode, harvest } from '../../packages/skymp-harvesting/index.js'
import { createTool, wear, repair, repairCost } from '../../packages/skymp-durability/index.js'
import { createInventory, exchange, countItem } from '../../packages/skymp-inventory/index.js'
import { createLedger, balanceOf, transfer } from '../../packages/skymp-economy/index.js'

const schema = new Map([
  ['reserve', []], ['cancel', ['ticket']], ['collect', ['ticket','revision']],
  ['sell', ['units']], ['repair', ['units','revision']]
])
const item = 'umber'
const rules = { capacity: 7, slots: 2, quota: 3, cycleMs: 60000,
  workMs: 1200, graceMs: 600, cooldownMs: 900 }
const roster = ['ria','sol','uma']

function parse(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new TypeError('BAD_COMMAND')
  const keys = schema.get(body.kind)
  if (!keys || !Object.hasOwn(body,'kind') || Reflect.ownKeys(body).length !== keys.length + 1) {
    throw new TypeError('BAD_COMMAND')
  }
  const command = { kind: body.kind }
  for (const key of keys) {
    const n = body[key]
    if (!Object.hasOwn(body,key) || !Number.isSafeInteger(n) || n < (key === 'revision' ? 0 : 1)) {
      throw new TypeError('BAD_COMMAND')
    }
    command[key] = n
  }
  return command
}

export function openQuarry() {
  let node = createNode(rules)
  let till = createLedger([{ id: 'studio', balance: 32 }, { id: 'smith', balance: 0 },
    ...roster.map(id => ({ id, balance: 0 }))])
  let studio = createInventory(20)
  const workers = new Map(roster.map(id => [id, {
    tool: createTool('rake-' + id, id, 3), bag: createInventory(2)
  }]))
  const receipts = new Map()

  function find(actor) {
    if (!workers.has(actor)) throw new RangeError('UNKNOWN_WORKER')
    return workers.get(actor)
  }

  function view(actor) {
    const { bag, tool } = find(actor)
    const ticket = node.tickets.find(t => t.actor === actor)
    return Object.freeze({ actor, pigment: countItem(bag,item), balance: balanceOf(till,actor),
      tool, ticket: ticket ?? null, now: node.now, stock: node.stock,
      free: node.stock - node.tickets.length, occupied: node.tickets.length })
  }

  // Only a server-side test operator uses this view.
  function audit() {
    return { node, studioUnits: countItem(studio,item), accounts: till.accounts }
  }

  function dispatch(actor, request, now, body) {
    const worker = find(actor)
    if (typeof request !== 'string' || !/^[a-z0-9_-]{1,40}$/.test(request)) {
      throw new TypeError('BAD_REQUEST')
    }
    const cmd = parse(body)
    const key = actor + ':' + request
    const signature = JSON.stringify(cmd)
    const saved = receipts.get(key)
    if (saved) {
      if (signature !== saved.signature) throw new RangeError('REQUEST_CONFLICT')
      return saved.result
    }
    // Time advances even when the subsequent action is turned down.
    node = advanceNode(node, now)
    let { bag, tool } = worker
    let next = node, books = till, purchase = studio
    switch (cmd.kind) {
      case 'reserve':
        if (tool.condition === 0) throw new RangeError('BROKEN_TOOL')
        next = reserve(node, actor, now).node
        break
      case 'cancel':
        next = cancel(node, actor, cmd.ticket, now)
        break
      case 'collect':
        next = harvest(node, actor, cmd.ticket, now)
        tool = wear(tool, actor, cmd.revision, 1)
        bag = exchange(bag, { give: [{ item, quantity: 1 }] })
        break
      case 'sell': {
        const stack = [{ item, quantity: cmd.units }]
        bag = exchange(bag, { take: stack })
        purchase = exchange(studio, { give: stack })
        books = transfer(till, { from: 'studio', to: actor, amount: cmd.units * 4 })
        break
      }
      case 'repair': {
        const amount = repairCost(tool, cmd.units, 2)
        tool = repair(tool, actor, cmd.revision, cmd.units)
        books = transfer(till, { from: actor, to: 'smith', amount })
        break
      }
    }
    // Only publish fully validated state. No await or external effects in this section.
    node = next
    till = books
    studio = purchase
    workers.set(actor, { tool, bag })
    const result = Object.freeze({ request, kind: cmd.kind, after: view(actor) })
    receipts.set(key, { signature, result })
    return result
  }
  return Object.freeze({ view, audit, dispatch })
}
