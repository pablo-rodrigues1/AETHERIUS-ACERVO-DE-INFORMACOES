import test from 'node:test'
import assert from 'node:assert/strict'
import {createCaravan} from './caravan.js'

function ready() {
  const lab = createCaravan({leaseMs:100})
  lab.dispatch({type:'connect',actor:'mira',region:'bay'})
  const [first] = lab.dispatch({type:'summon',session:1,generation:0})
  lab.send(first)
  lab.advance(0)
  return {lab, first}
}

test('public observer gets a distance-limited projection without owner or session',()=>{
  const {lab} = ready()
  const projection = lab.visible('bay', 10)
  assert.deepEqual(projection, [{id:'bay/willow/1',x:30,kind:'pack-animal'}])
  projection[0].x = 900
  assert.equal(lab.visible('bay',50)[0].x,30)
  assert.deepEqual(lab.visible('bay',9),[])
  assert.deepEqual(lab.visible('ridge',30),[])
  assert.throws(()=>lab.visible('bay', NaN))
  assert.throws(()=>lab.dispatch({type:'travel',session:1,generation:1,region:'dark'}))
  assert.equal(lab.stable.region,'bay')
})

test('loss on both links, repeated replies, old worker cleanup and late arrival',()=>{
  const {lab,first} = ready()
  const [remove,spawn] = lab.dispatch({type:'travel',session:1,generation:1,region:'ridge'})
  lab.send(remove, [])
  lab.send(spawn, [1], [])
  lab.advance(5)
  assert.deepEqual(lab.residents,['bay/willow/1','ridge/willow/2'])
  assert.deepEqual(lab.visible('bay',30),[])
  assert.deepEqual(lab.visible('ridge',200),[])
  const [retry] = lab.dispatch({type:'retry'})
  lab.send(retry,[0],[0,1])
  lab.advance(1)
  assert.equal(lab.log.at(-1).result,'settled')
  lab.reconcile()
  lab.send(first, [5], [2])
  lab.advance(5)
  assert.equal(lab.residents.length,2)
  assert.deepEqual(lab.visible('bay',30),[])
  lab.advance(2)
  assert.equal(lab.log.at(-1).result,'retired')
  assert.deepEqual(lab.residents,['ridge/willow/2'])
  assert.equal(lab.visible('ridge',200).length,1)
})

test('an unseen spawn is retried from inventory and the final lease expires',()=>{
  const {lab} = ready()
  const [remove,spawn] = lab.dispatch({type:'travel',session:1,generation:1,region:'ridge'})
  lab.send(remove)
  lab.send(spawn, [])
  lab.advance(7)
  assert.deepEqual(lab.residents,[])
  lab.reconcile()
  assert.equal(lab.stable.status,'active')
  lab.advance(93)
  assert.equal(lab.stable.status,'stabled')
  assert.deepEqual(lab.residents,[])
})

test('a delayed remove never targets a later summon at the same post',()=>{
  const {lab} = ready()
  const [remove] = lab.dispatch({type:'store',session:1,generation:1})
  const [spawn] = lab.dispatch({type:'summon',session:1,generation:1})
  lab.send(remove,[10])
  lab.send(spawn)
  lab.advance(10)
  assert.deepEqual(lab.residents,['bay/willow/2'])
  assert.equal(lab.stable.status,'active')
})

test('expiry takes priority over simultaneous delivery and a later delivery is compensated',()=>{
  const {lab} = ready()
  const [remove,spawn] = lab.dispatch({type:'travel',session:1,generation:1,region:'ridge'})
  lab.send(remove)
  lab.send(spawn,[100,101],[0])
  lab.advance(101)
  assert.equal(lab.stable.status,'stabled')
  assert.deepEqual(lab.residents,[])
  assert.throws(()=>lab.advance(10001))
})

test('a temporary outage can recover but rejection withdraws the reservation',()=>{
  const {lab} = ready()
  const [remove,spawn] = lab.dispatch({type:'travel',session:1,generation:1,region:'ridge'})
  lab.send(remove)
  lab.send(spawn,[1],[0],'unavailable')
  lab.advance(1)
  assert.equal(lab.stable.status,'pending')
  lab.send(spawn,[1],[0],'rejected')
  lab.advance(1)
  assert.equal(lab.stable.status,'stabled')
  lab.reconcile()
  assert.deepEqual(lab.residents,[])
})
