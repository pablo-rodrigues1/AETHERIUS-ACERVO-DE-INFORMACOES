import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { openMarket } from './index.js'

const start = [
  {actor:'loom',credits:4,capacity:20,goods:[{sku:'sail',qty:8}]},
  {actor:'pilot',credits:20,capacity:5,goods:[]},
  {actor:'porter',credits:50,capacity:1,goods:[]}
]
const offer = {kind:'list', request:'fair', sku:'sail', qty:6, unit:5}
const buy = {kind:'buy', request:'one', listing:'loom/fair', revision:1, qty:1}
const cancel = {kind:'cancel',request:'off',listing:buy.listing,revision:1}
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(),'market-'))
  t.after(()=>rmSync(dir,{force:true,recursive:true}))
  return join(dir,'fair.sqlite')
}
function instance(t, seed=start) {
  const m = openMarket(':memory:',seed)
  t.after(()=>m.close())
  return m
}
test('reservations, partial fills and cancellation conserve goods', t => {
  const m = instance(t)
  m.execute('loom',offer)
  assert.throws(()=>m.execute('loom',{...offer,request:'more',qty:3}),/STOCK/)
  assert.equal(m.read('loom').goods[0].reserved,6)
  assert.equal(m.execute('pilot',{...buy,qty:2}).total,10)
  assert.deepEqual(m.read('loom').goods,[{sku:'sail',qty:6,reserved:4}])
  assert.equal(m.read('pilot').credits,10)
  assert.throws(()=>m.execute('loom',cancel),/STALE/)
  m.execute('loom',{...cancel,revision:2})
  assert.equal(m.read('loom').goods[0].reserved,0)
  assert.equal(m.read('loom').credits,14)
  assert.equal(m.listings().length,0)
  assert.throws(()=>m.execute('porter',{...buy,revision:3}),/CLOSED/)
})
test('the host supplies identity, price and inventory bounds', t => {
  const m=instance(t)
  m.execute('loom',offer)
  for(const [actor,cmd,reason] of [
    ['pilot',cancel,/NOT_SELLER/],['other',buy,/UNKNOWN_ACTOR/],['loom',buy,/SELF_BUY/],
    ['porter',{...buy,qty:2},/FULL/],['pilot',{...buy,qty:5},/FUNDS/],
    ['pilot',{...buy,qty:7},/STOCK/],['pilot',{...buy,unit:0},/BAD_SHAPE/],
    ['pilot',{...buy,actor:'porter'},/BAD_SHAPE/],['pilot',{...buy,qty:0.5},/BAD_AMOUNT/],
    ['pilot',{...buy,listing:'/other/third'},/BAD_LISTING/],['pilot',{...buy,request:'a b'},/BAD_ID/]
  ]) assert.throws(()=>m.execute(actor,cmd),reason)
  assert.equal(m.pending().length,1)
  assert.equal(m.read('pilot').credits,20)
})
test('a rejected payment cannot overflow the seller', t => {
  const m=instance(t,[{...start[0],credits:1_000_000_000},start[1]])
  m.execute('loom',offer)
  assert.throws(()=>m.execute('pilot',buy),/BALANCE_LIMIT/)
  assert.equal(m.listings()[0].remaining,6)
})
test('reopen, retry after another sale and scope identical request IDs by buyer', t=>{
  const path=fixture(t)
  let m=openMarket(path,start)
  m.execute('loom',offer)
  const historical=m.execute('pilot',buy)
  m.execute('porter',{...buy,revision:2})
  m.close()
  m=openMarket(path)
  try {
    assert.deepEqual(m.execute('pilot',buy),{...historical,replay:true})
    assert.equal(m.listings()[0].revision,3)
    assert.throws(()=>m.execute('pilot',{...buy,qty:2}),/REQUEST_CONFLICT/)
    assert.equal(m.pending().length,3)
    assert.equal(m.acknowledge(1),true)
    assert.equal(m.acknowledge(1),false)
    assert.equal(m.pending(1)[0].id,2)
    assert.throws(()=>m.pending(201),/BAD_AMOUNT/)
    assert.throws(()=>openMarket(path,start),/ALREADY_SEEDED/)
  } finally { m.close() }
})
test('two connections read the last unit, only one spends', t=>{
  const path=fixture(t), a=openMarket(path,start), b=openMarket(path)
  try {
    a.execute('loom',{...offer,qty:1})
    assert.deepEqual(a.listings(),b.listings())
    assert.equal(a.execute('pilot',buy).state,'sold')
    assert.throws(()=>b.execute('porter',buy),/STALE/)
    assert.equal(b.read('porter').credits,50)
    assert.equal(b.read('loom').credits,9)
  } finally { b.close();a.close() }
})
test('lock contention and failed outbox insert roll back every change', t=>{
  const path=fixture(t), m=openMarket(path,start), other=new DatabaseSync(path)
  try {
    m.execute('loom',offer)
    other.exec('BEGIN IMMEDIATE')
    assert.throws(()=>m.execute('pilot',buy),/locked|busy/i)
    other.exec("ROLLBACK; CREATE TRIGGER fail_outbox BEFORE INSERT ON outbox BEGIN SELECT RAISE(ABORT, 'offline'); END")
    assert.throws(()=>m.execute('pilot',buy),/offline/)
    assert.equal(m.read('pilot').credits,20)
    assert.equal(m.read('loom').goods[0].qty,8)
    assert.equal(m.listings()[0].revision,1)
    assert.equal(m.pending().length,1)
    other.exec('DROP TRIGGER fail_outbox')
    assert.equal(m.execute('pilot',buy).replay,false)
  } finally {other.close();m.close()}
})
test('unknown files, duplicate identities and invalid opening stock do not initialize a market', t=>{
  const path=fixture(t)
  assert.throws(()=>openMarket(path),/MISSING_SEED/)
  assert.throws(()=>openMarket(path,[start[0],start[0]]),/UNIQUE/)
  assert.throws(()=>openMarket(path,[{...start[0],capacity:7,goods:[{sku:'a',qty:6},{sku:'b',qty:2}]}]),/FULL/)
  const db=new DatabaseSync(path)
  db.exec('CREATE TABLE unrelated (id INTEGER)')
  db.close()
  assert.throws(()=>openMarket(path,start),/FOREIGN_DATABASE/)
})
