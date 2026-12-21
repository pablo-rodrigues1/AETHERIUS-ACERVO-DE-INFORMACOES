import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createStable, transition} from './index.js'

const init = createStable({owner:'mira',slot:'willow',leaseMs:100})
const connect = {type:'connect',actor:'mira',region:'bay'}
const summon = {type:'summon',session:1,generation:0}
const ready = {type:'ack',outcome:'ready',slot:'willow',generation:1,region:'bay'}
const travel = {type:'travel',session:1,generation:1,region:'ridge'}
const store = {type:'store',session:1,generation:1}
const renew = {type:'renew',session:1,generation:1,until:110}
const online = transition(init,0,connect).state
const pending = transition(online,10,summon).state
const active = transition(pending,12,ready).state
const advance = (state,now,event) => transition(state,now,event).state

test('identity is checked before a new session displaces the current rider',()=>{
  const denied = transition(active,15,{...connect,actor:'visitor'})
  assert.equal(denied.result,'denied')
  assert.deepEqual(denied.effects,[])
  assert.equal(denied.state.status,'active')
  assert.equal(denied.state.session,1)
  assert.equal(transition(init,0,summon).result,'stale-session')
})

test('state is serializable, effects and results are immutable',()=>{
  const result = transition(JSON.parse(JSON.stringify(online)),10,summon)
  assert.deepEqual(result.state,pending)
  assert.deepEqual(result.effects,[{type:'spawn',slot:'willow',generation:1,region:'bay'}])
  assert.equal(online.generation,0)
  assert.throws(()=>{result.effects[0].generation = 50})
  assert.throws(()=>{result.state.region = 'ridge'})
  assert.throws(()=>result.effects.pop())
  assert.throws(()=>{result.result = 'denied'})
})

test('a retry reuses the same key and never extends the deadline',()=>{
  assert.equal(transition(pending,11,summon).result,'stale-generation')
  assert.equal(transition(pending,11,{...summon,generation:1}).result,'occupied')
  const retry = transition(pending,80,{type:'retry'})
  assert.equal(retry.result,'resent')
  assert.equal(retry.state.until,110)
  assert.equal(retry.effects[0].generation,1)
  assert.equal(transition(active,50,{type:'retry'}).result,'idle')
})

test('a stale disconnect, store, or transfer cannot retire a new view',()=>{
  const move = transition(active,18,travel)
  assert.equal(move.state.session,2)
  assert.equal(move.state.generation,2)
  assert.equal(move.state.status,'pending')
  assert.deepEqual(move.effects,[
    {type:'remove',slot:'willow',generation:1,region:'bay'},
    {type:'spawn',slot:'willow',generation:2,region:'ridge'}
  ])
  for(const event of [{type:'disconnect',session:1},store,travel]) {
    assert.equal(transition(move.state,21,event).result,'stale-session')
  }
  assert.equal(transition(move.state,21,{...store,session:2}).result,'stale-generation')
  assert.equal(transition(move.state,21,{...travel,session:2,generation:2}).result,'unchanged')
  assert.deepEqual(transition(move.state,21,ready).effects,[move.effects[0]])
})

test('travel on foot invalidates stale summons even before first generation',()=>{
  const moved = transition(online,2,{...travel,generation:0})
  assert.equal(moved.result,'moved')
  assert.deepEqual(moved.effects,[])
  assert.equal(transition(moved.state,3,summon).result,'stale-session')
  assert.equal(transition(moved.state,3,{...summon,session:2}).result,'reserved')
})

test('re-entry revokes the old link, closes any lease and never reuses generation',()=>{
  const reconnect = transition(active,20,connect)
  assert.equal(reconnect.effects[0].type,'remove')
  assert.equal(reconnect.state.session,2)
  const offline = advance(reconnect.state,21,{type:'disconnect',session:2})
  assert.equal(offline.region,null)
  const next = advance(offline,25,connect)
  assert.equal(next.session,3)
  const newLease = advance(next,26,{...summon,session:3,generation:1})
  assert.equal(newLease.generation,2)
  assert.deepEqual(transition(newLease,27,ready).effects,[reconnect.effects[0]])
})

test('late or impossible acknowledgements cannot authorize another mount',()=>{
  for(const change of [{generation:2},{slot:'foreign'},{region:'ridge'}]) {
    const result=transition(pending,11,{...ready,...change})
    assert.equal(result.result,'unknown')
    assert.deepEqual(result.effects,[])
    assert.equal(result.state.status,'pending')
  }
  for(const outcome of ['ready','rejected','unavailable']) {
    assert.equal(transition(active,13,{...ready,outcome}).result,'settled')
  }
  const retired = advance(active,15,store)
  assert.equal(transition(retired,16,ready).effects[0].type,'remove')
  assert.deepEqual(transition(retired,16,{...ready,outcome:'rejected'}).effects,[])
})

test('renewal grants one lease from the current time even after repeated requests',()=>{
  const first = transition(active,20,renew)
  const current = {...renew,until:first.state.until}
  const duplicate = transition(first.state,20,current)
  assert.equal(duplicate.result,'unchanged')
  assert.equal(duplicate.state.until,120)
  const later = transition(duplicate.state,21,current)
  assert.equal(later.result,'renewed')
  assert.equal(later.state.until,121)
  assert.equal(transition(later.state,22,current).result,'stale-deadline')
})

test('renewal checks the previous deadline and cannot undo an expiry',()=>{
  const renewed = transition(active,20,renew)
  assert.equal(renewed.result,'renewed')
  assert.equal(renewed.state.until,120)
  assert.equal(transition(renewed.state,21,renew).result,'stale-deadline')
  assert.equal(transition(active,110,renew).result,'expired')
  const late = transition(pending,110,ready)
  assert.equal(late.result,'retired')
  assert.equal(late.state.status,'stabled')
  assert.equal(late.effects.length,1)
  assert.equal(transition(pending,109,ready).state.status,'active')
})

test('timer effects survive a valid event even when its actor is denied',()=>{
  const r = transition(active,150,{...connect,actor:'outsider'})
  assert.equal(r.result,'denied')
  assert.equal(r.effects[0].type,'remove')
  assert.equal(r.state.status,'stabled')
})

test('bad records, extended requests and counter overflow fail before mutation',()=>{
  assert.throws(()=>createStable({slot:'a',owner:'A'}))
  assert.throws(()=>createStable({slot:'a',owner:'b',leaseMs:0}))
  for(const event of [null,{type:'bad'}, {...summon,owner:'mira'},
    {...ready,outcome:'no'}, {...ready,generation:0}, {...renew,until:1.1}]) {
    assert.throws(()=>transition(active,12,event))
  }
  for(const state of [{...active,region:null},{...active,until:12},{...active,status:'lost'},
    {...pending,until:1000},{...active,now:-1}]) {
    assert.throws(()=>transition(state,12,{type:'tick'}))
  }
  assert.throws(()=>transition(active,11,{type:'tick'}))
  assert.throws(()=>transition(online,Number.MAX_SAFE_INTEGER,summon))
  assert.throws(()=>transition({...online,session:Number.MAX_SAFE_INTEGER},1,connect))
  assert.equal(active.until,110)
})
