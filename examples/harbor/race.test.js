import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { once } from 'node:events'
import { spawnSync } from 'node:child_process'
import { Worker } from 'node:worker_threads'
import { openMarket } from '../../packages/skymp-market/index.js'
import { openBoard, relay } from './projection.js'

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(),'harbor-race-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const file=join(dir,'market.sqlite')
  const m=openMarket(file,[
    { actor:'noa',credits:0,capacity:2,goods:[{sku:'ink',qty:1}] },
    { actor:'lia',credits:5,capacity:2,goods:[] },
    { actor:'ari',credits:5,capacity:2,goods:[] }
  ])
  try { m.execute('noa',{kind:'list',sku:'ink',unit:4,qty:1,request:'jar'}) }
  finally { m.close() }
  return { file, board:join(dir,'board.sqlite') }
}

test('two writers start together, one transfers the jar, a stale retry spends nothing',
  { timeout:20000 }, async t=>{
    const {file} = fixture(t)
    const workers=[]
    const actors=['lia','ari']
    try {
      // Open serially so that only the purchases compete for the SQLite write lock.
      for (const actor of actors) {
        const w=new Worker(new URL('buyer.js',import.meta.url),{workerData:{file,actor}})
        workers.push(w)
        const [lot]=await once(w,'message')
        assert.equal(lot.revision,1)
        assert.equal(lot.remaining,1)
      }
      const results=workers.map(w=>once(w,'message'))
      for (const w of workers) w.postMessage('start')
      const states=(await Promise.all(results)).flat()
      assert.equal(states.filter(s=>s==='sold').length,1)
      const loser=actors[states.indexOf('sold')===0 ? 1 : 0]
      const m=openMarket(file)
      try {
        assert.throws(()=>m.execute(loser,{kind:'buy',listing:'noa/jar',revision:1,request:'buy',qty:1}),/STALE/)
        assert.equal(m.read(loser).credits,5)
        assert.equal(m.read('noa').credits,4)
        assert.deepEqual(actors.map(actor=>m.read(actor).credits).sort(),[1,5])
        assert.equal(actors.flatMap(actor=>m.read(actor).goods).length,1)
        assert.equal(m.pending().length,2)
      } finally { m.close() }
    } finally { await Promise.all(workers.map(w=>w.terminate())) }
  })

test('process exits after board commit with no cleanup, restart recognizes the purchase', t=>{
  const {file,board}=fixture(t)
  const order={kind:'buy',listing:'noa/jar',revision:1,request:'buy',qty:1}
  const cmd=`
    import { openMarket } from '../../packages/skymp-market/index.js'
    import { openBoard,relay } from './projection.js'
    const m=openMarket(process.argv[1]), b=openBoard(process.argv[2])
    relay(m,b)
    m.execute('lia',JSON.parse(process.argv[3]))
    b.accept(m.pending()[0])
    process.exit(37)
  `
  const r=spawnSync(process.execPath,['--input-type=module','-e',cmd,file,board,JSON.stringify(order)],
    {cwd:new URL('./',import.meta.url),encoding:'utf8',timeout:15000})
  assert.equal(r.status,37,r.stderr)
  const m=openMarket(file), b=openBoard(board)
  try {
    assert.equal(m.execute('lia',order).replay,true)
    assert.deepEqual(relay(m,b),{fresh:0,repeated:1})
    assert.equal(m.read('lia').credits,1)
    assert.deepEqual(b.rows(),[{listing:'noa/jar',revision:2,remaining:0,revenue:4}])
    assert.deepEqual(m.pending(),[])
  } finally { b.close(); m.close() }
})
