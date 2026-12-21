// SPDX-License-Identifier: MIT
import { compileBook, planCraft } from '../../packages/skymp-crafting/index.js'
import { createInventory, exchange } from '../../packages/skymp-inventory/index.js'
import { createLedger, transfer } from '../../packages/skymp-economy/index.js'
import { createTrack, grantXp } from '../../packages/skymp-progression/index.js'

const track = createTrack([0, 6, 15, 36])
const book = compileBook([{
  id: 'paper-kite',
  take: [{ item: 'sheet', quantity: 2 }, { item: 'string', quantity: 1 }],
  give: [{ item: 'kite', quantity: 1 }],
  fee: 3, xp: 8, maxBatch: 3
}])
const keys = ['count', 'id', 'recipe', 'revision']

export function openWorkshop() {
  return Object.freeze({
    revision: 0, xp: 0, last: null,
    inventory: createInventory(12, [{ item: 'sheet', quantity: 8 }, { item: 'string', quantity: 4 }]),
    ledger: createLedger([{ id: 'visitor', balance: 10 }, { id: 'club', balance: 0 }])
  })
}

// One trusted actor and serialized, synchronous writes. The caller owns the commit.
export function craft(state, request) {
  if (!request || typeof request !== 'object' || Array.isArray(request)
      || Object.keys(request).sort().join('|') !== keys.join('|')
      || !keys.every(key => Object.hasOwn(request, key))) {
    throw new TypeError('INVALID_REQUEST')
  }
  const { id, recipe, count, revision } = request
  if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(id)
      || !Number.isSafeInteger(revision) || revision < 0
      || !Number.isSafeInteger(count) || count < 1 || typeof recipe !== 'string') {
    throw new TypeError('INVALID_REQUEST')
  }
  const prior = state.last
  if (prior?.id === id) {
    if (prior.recipe !== recipe || prior.count !== count || prior.revision !== revision) {
      throw new RangeError('REQUEST_CONFLICT')
    }
    return state
  }
  if (revision !== state.revision) throw new RangeError('STALE_REVISION')
  if (revision === Number.MAX_SAFE_INTEGER) throw new RangeError('REVISION_OVERFLOW')

  const plan = planCraft(book, recipe, count)
  const inventory = exchange(state.inventory, plan)
  const ledger = plan.fee === 0 ? state.ledger : transfer(state.ledger, {
    from: 'visitor', to: 'club', amount: plan.fee
  })
  const xp = plan.xp === 0 ? state.xp : grantXp(track, state.xp, plan.xp).xp
  return Object.freeze({
    inventory, ledger, xp, revision: revision + 1,
    last: Object.freeze({ id, recipe, count, revision })
  })
}
