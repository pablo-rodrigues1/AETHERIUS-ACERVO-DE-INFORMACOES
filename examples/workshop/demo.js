// SPDX-License-Identifier: MIT
import { craft, openWorkshop } from './workshop.js'
import { balanceOf } from '../../packages/skymp-economy/index.js'
import { countItem } from '../../packages/skymp-inventory/index.js'

const request = { id: 'demo-1', recipe: 'paper-kite', count: 2, revision: 0 }
const first = craft(openWorkshop(), request)
const retry = craft(first, request)
console.log(JSON.stringify({
  revision: retry.revision,
  kites: countItem(retry.inventory, 'kite'),
  balance: balanceOf(retry.ledger, 'visitor'),
  xp: retry.xp,
  replayUnchanged: retry === first
}))
