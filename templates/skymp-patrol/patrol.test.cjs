'use strict'
const { test } = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const { install } = require('./gamemode.js')
const { host } = require('./demo.cjs')

test('no registration before checking the route, including sparse and touching points', () => {
  const mp = host()
  const base = { id:'lane',cell:'a',radius:5,points:[[0,0,0],[11,0,0]] }
  for (const bad of [{radius:0},{cell:' '},{id:'lane x'},{points:[[1,2,3]]},
    {points:[Array(3),[0,0,0]]},{points:[[0,0,0],[6,8,0]]},{points:[[0,0,0],[11,0,Infinity]]}]) {
    assert.throws(()=>install(mp,{...base,...bad}))
    assert.equal(mp.policy,undefined)
  }
  const observe = install(mp,base)
  base.points[0][0] = 600
  mp.move(2,[3,4,0],'a')
  assert.equal(observe(2),'advanced')
})
test('only online living actors, no stage or caller-provided coordinates', () => {
  const mp=host(), sample=install(mp)
  mp.move(5,[0,0,0])
  for (const id of [1.1, 0, -1, '5', 2**32]) assert.equal(sample(id),'rejected')
  for (const p of [5,[0,0,0],undefined]) assert.equal(mp._labPatrol(5,p),false)
  mp.set(5,'isDead',true)
  assert.equal(sample(5),'inactive')
  mp.move(5,[0,0,0])
  mp.set(5,'isOnline',false)
  assert.equal(sample(5),'inactive')
  assert.equal(mp.get(5,'labPatrol'),undefined)
})
test('exact area and 3D radius, including the edge', () => {
  const mp=host(), sample=install(mp)
  for (const p of [null,[],[0,0,NaN],[0,0,'0'],[0,0,0,0]]) {
    mp.move(1,p)
    assert.equal(sample(1),'bad-location')
  }
  mp.move(1,[0,0,0],'lab:other')
  assert.equal(sample(1),'outside')
  mp.move(1,[0,0,8.01])
  assert.equal(sample(1),'outside')
  mp.move(1,[0,0,8])
  assert.equal(mp._labPatrol(1),true)
})
test('order, repeated samples, progress per actor and completion after reloading the handler', () => {
  const mp=host(), sample=install(mp)
  mp.move(1,[80,0,0])
  assert.equal(sample(1),'outside')
  mp.move(1,[0,0,0])
  assert.equal(sample(1),'advanced')
  assert.equal(sample(1),'outside')
  mp.move(2,[80,0,0])
  assert.equal(sample(2),'outside')
  mp.move(1,[80,0,0])
  assert.equal(sample(1),'advanced')
  mp.move(1,[80,60,24])
  assert.equal(install(mp)(1),'finished')
  assert.equal(sample(1),'complete')
  assert.equal(mp._labPatrol(1),true)
  assert.equal(mp.writes,3)
})
test('preserve unknown progress and recover from a write with lost confirmation', () => {
  const mp=host(), sample=install(mp)
  mp.move(1,[0,0,0])
  for (const state of [{route:'estuary-2',step:1,total:3}, {route:'estuary-1',step:4,total:3}, 'x']) {
    mp.set(1,'labPatrol',state)
    assert.equal(sample(1),'conflict')
    assert.deepEqual(mp.get(1,'labPatrol'),state)
  }
  mp.move(2,[0,0,0])
  const save=mp.set
  mp.set=(...args)=>{ save(...args); throw Error('unavailable') }
  assert.equal(sample(2),'unavailable')
  assert.equal(sample(2),'outside')
  assert.equal(mp.get(2,'labPatrol').step,1)
})
test('client waits for assignment, sends no payload, and stops on frame or request budget', () => {
  const mp=host()
  install(mp)
  for (const ms of [0,10,1000]) {
    let frame=0, next, calls=0, last=-Infinity
    const ctx = {
      sp:{ once(name,fn) { assert.equal(name,'update'); next=fn } },
      getMyFormIdInServerFormat:()=>frame>3 ? 7 : 0,
      sendEvent(...args) {
        assert.ok(frame>3 && frame*ms-last>=1000)
        last=frame*ms
        assert.equal(args.length,0)
        calls++
      }
    }
    vm.runInNewContext(mp.code,{ctx,Date:{now:()=>frame*ms}})
    while(next && frame<4000) { const fn=next; next=undefined; frame++; fn() }
    assert.equal(calls,ms===0?1:ms===10?36:60)
    assert.equal(frame,ms===1000?63:3600)
  }
})
test('owner console emits once per change and ignores malformed stages', () => {
  const mp=host(), output=[]
  install(mp)
  assert.equal(mp.policy.isVisibleByNeighbors,false)
  assert.equal(mp.policy.isVisibleByOwner,true)
  const ctx={state:{},sp:{printConsole:x=>output.push(x)}}
  for (const step of [0,1,1,2,8]) {
    ctx.value={route:'fog',step,total:3}
    vm.runInNewContext(mp.policy.updateOwner,{ctx})
  }
  assert.deepEqual(output,['[patrol] fog 1/3','[patrol] fog 2/3'])
})
