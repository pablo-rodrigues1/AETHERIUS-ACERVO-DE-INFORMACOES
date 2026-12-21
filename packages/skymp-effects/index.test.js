import test from 'node:test'
import assert from 'node:assert/strict'
import { createEffects, applyEffect, advanceTo, dispel, selectEffects } from './index.js'
const groups = [{ group:'aura', slots:1 },{ group:'boots', slots:2 }]
const start = createEffects(groups,10)
const mist = {id:'mist',source:'lake',group:'aura',priority:2,durationMs:500}
const star = {...mist,id:'star',source:'tower',priority:7,durationMs:100}
const withBoth = applyEffect(applyEffect(start,mist),star)
const active = s => selectEffects(s).active.map(x => x.id)

test('priority suppresses a live effect and expiry promotes it at the precise boundary',()=>{
  assert.deepEqual(active(advanceTo(withBoth,109)),['star'])
  assert.equal(selectEffects(withBoth).suppressed[0].until,510)
  assert.deepEqual(active(advanceTo(withBoth,110)),['mist'])
  assert.deepEqual(active(advanceTo(withBoth,510)),[])
  assert.deepEqual(advanceTo(advanceTo(withBoth,110),700),advanceTo(withBoth,700))
})
test('suppression never pauses duration',()=>{
  const s = applyEffect(withBoth,{...star,durationMs:700})
  assert.deepEqual(selectEffects(advanceTo(s,510)).suppressed,[])
  assert.deepEqual(active(advanceTo(s,710)),[])
})
test('ties use identifier ordering, independent of transport ordering',()=>{
  const rows = ['zebra','arrow','tower'].map(id=>({...mist,id,group:'boots'}))
  const a = rows.reduce(applyEffect,withBoth)
  const b = rows.reverse().reduce(applyEffect,withBoth)
  assert.deepEqual(a,b)
  assert.deepEqual(active(a),['star','arrow','tower'])
})
test('same identity refreshes to later deadline, never adds time or shortens',()=>{
  assert.deepEqual(applyEffect(withBoth,mist),withBoth)
  assert.deepEqual(applyEffect(withBoth,{...mist,durationMs:1}),withBoth)
  const s = applyEffect(advanceTo(withBoth,30),mist)
  assert.equal(s.rows.find(e=>e.id==='mist').until,530)
  assert.throws(()=>applyEffect(s,{...mist,source:'rock'}),/ID_CONFLICT/)
})
test('filter intersection keeps unrelated rows and includes suppressed rows',()=>{
  const s = applyEffect(withBoth,{...mist,id:'stone',group:'boots'})
  assert.deepEqual(active(dispel(s,{source:'lake',group:'boots'})),['star'])
  assert.deepEqual(active(dispel(s,{id:'star'})),['mist','stone'])
  assert.deepEqual(dispel(s,{source:'lake'}).rows.map(r=>r.id),['star'])
  assert.deepEqual(dispel(s,{id:'mist',source:'tower'}),s)
  for (const bad of [{},{src:'lake'},{group:'typo'},{id:'*'}]) assert.throws(()=>dispel(s,bad))
})
test('cloned state is checked on reload and retained objects are immutable',()=>{
  const clone=structuredClone(withBoth)
  assert.deepEqual(advanceTo(clone,10),withBoth)
  assert.throws(()=>{ withBoth.rows[0].until=0 },TypeError)
  assert.throws(()=>{ selectEffects(withBoth).active.push({}) },TypeError)
  clone.rows.push(clone.rows[0])
  assert.throws(()=>selectEffects(clone),/DUPLICATE/)
  assert.throws(()=>advanceTo({...withBoth,now:510},511),/EXPIRED/)
  assert.throws(()=>advanceTo(withBoth,9))
})
test('validate groups, deadlines and safe integer inputs',()=>{
  for(const bad of [[], [...groups,...groups], [{group:'?',slots:1}], [{group:'a',slots:0}], Array(3)]) {
    assert.throws(()=>createEffects(bad))
  }
  for(const bad of [{priority:32768},{group:'unknown'},{source:null},{id:'x y'},
    {durationMs:NaN},{durationMs:0},{durationMs:Number.MAX_SAFE_INTEGER},{extra:true}]) {
    assert.throws(()=>applyEffect(start,{...mist,...bad}))
  }
  assert.equal(start.rows.length,0)
})
test('bounded book allows refresh at full capacity',()=>{
  let s=start
  for(let i=0;i<128;i++)s=applyEffect(s,{...mist,id:'mist-'+i})
  assert.throws(()=>applyEffect(s,star),/EFFECT_LIMIT/)
  assert.equal(applyEffect(s,{...mist,id:'mist-2',durationMs:900}).rows.length,128)
})
