// SPDX-License-Identifier: MIT
// One independent connection per worker. Both will observe the same open lot.
import { parentPort, workerData } from 'node:worker_threads'
import { openMarket } from '../../packages/skymp-market/index.js'

const { file, actor } = workerData
const market = openMarket(file)
const [lot] = market.listings()
parentPort.once('message', () => {
  let result
  try {
    result = market.execute(actor, {
      kind:'buy', listing:lot.id, revision:lot.revision, request:'buy', qty:1
    }).state
  } catch (error) {
    if (error.message === 'STALE') result = 'stale'
    else if (/busy|locked/i.test(error.message)) result = 'busy'
    else throw error
  } finally { market.close() }
  parentPort.postMessage(result)
})
parentPort.postMessage(lot)
