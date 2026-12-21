import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { openMarket } from '../../packages/skymp-market/index.js'
import { openBoard,relay } from './projection.js'
import { pathToFileURL } from 'node:url'

export function reconnect() {
  const dir = mkdtempSync(join(tmpdir(),'harbor-'))
  const ledger=join(dir,'exchange.sqlite'), screen=join(dir,'board.sqlite')
  let market, board
  try {
    market = openMarket(ledger,[
      { actor:'dara', credits:0, capacity:7, goods:[{sku:'ink',qty:5}] },
      { actor:'ivo', credits:30, capacity:3, goods:[] }
    ])
    board = openBoard(screen)
    const offer=market.execute('dara',{kind:'list',request:'night',sku:'ink',unit:4,qty:5})
    relay(market,board)
    const order={kind:'buy',request:'page',listing:offer.listing,revision:offer.revision,qty:3}
    market.execute('ivo',order)
    board.accept(market.pending()[0])
    // Stop both sides after the display commit but before acknowledging it.
    board.close(); board=undefined
    market.close(); market=undefined
    market=openMarket(ledger)
    board=openBoard(screen)
    const {replay}=market.execute('ivo',order)
    const delivery=relay(market,board)
    return {replay,delivery,credits:market.read('ivo').credits,board:board.rows(),pending:market.pending().length}
  } finally {
    board?.close()
    market?.close()
    rmSync(dir,{recursive:true,force:true})
  }
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) console.log(JSON.stringify(reconnect()))
