import test from 'node:test'
import assert from 'node:assert/strict'
import { inspect, issue, openLab, tick, ownerView } from './index.js'
import { countItem } from '../../packages/skymp-inventory/index.js'
import { timeline } from '../../packages/skymp-test-kit/index.js'

function use(state,item) {
  const brewed = issue(state,{kind:'brew',item,seq:state.seq+1})
  return issue(brewed,{kind:'drink',item,seq:brewed.seq+1})
}
test('the glass fog and two lenses follow distinct clocks',()=>{
  const start = openLab()
  assert.deepEqual(ownerView(start),{seq:0,now:0,active:['fog'],sight:45})
  const first = use(start,'amber')
  const both = use(tick(first,1000),'prism')
  assert.equal(inspect(first).sight.value,54)
  assert.equal(inspect(both).sight.value,63)
  assert.deepEqual(inspect(both).suppressed,['amber'])
  const noPrism = tick(both,3000)
  assert.equal(ownerView(noPrism).sight,54)
  const clean = use(noPrism,'rinse')
  assert.deepEqual(ownerView(clean),{seq:6,now:3000,active:['amber'],sight:72})
  assert.equal(ownerView(tick(clean,8000)).sight,60)
  assert.equal(ownerView(tick(both,15000)).sight,60)
})
test('failed consumption cannot leave free effects or remove a condition',()=>{
  const s=openLab()
  for(const item of ['amber','rinse']) {
    assert.throws(()=>issue(s,{kind:'drink',item,seq:1}),/INSUFFICIENT_ITEMS/)
    assert.equal(s.seq,0)
    assert.equal(ownerView(s).sight,45)
  }
})
test('the wrong target cannot consume a second antidote',()=>{
  const first = use(openLab(),'rinse')
  const bagged = issue(first,{kind:'brew',seq:3,item:'rinse'})
  assert.throws(()=>issue(bagged,{kind:'drink',seq:4,item:'rinse'}),/NO_MATCHING_HAZE/)
  assert.equal(countItem(bagged.bag,'rinse'),1)
})
test('a late duplicate consumes nothing and cannot refresh an expired tonic',()=>{
  const q=timeline()
  q.send({kind:'drink',seq:2,item:'amber'},[0,500,8900])
  let s=issue(openLab(),{kind:'brew',seq:1,item:'amber'})
  const seen=[]
  for (const {at,body} of q.advance(8900)) {
    s=issue(tick(s,at),body)
    seen.push(ownerView(s).sight)
  }
  assert.deepEqual(seen,[54,54,45])
  assert.equal(s.seq,2)
  assert.equal(countItem(s.bag,'amber'),0)
})
test('reject spoofed clock, hidden effects, request gaps and conflicting reuse',()=>{
  const s=openLab()
  const cmd={kind:'brew',seq:1,item:'amber'}
  for(const bad of [{now:0},{item:'fog'},{priority:3},{seq:1.5},{kind:'cure'}]) {
    assert.throws(()=>issue(s,{...cmd,...bad}),/BAD_REQUEST/)
  }
  assert.throws(()=>issue(s,{...cmd,seq:4}),/EXPECTED_NEXT/)
  const x=issue(s,cmd)
  assert.throws(()=>issue(x,{...cmd,item:'prism'}),/REQUEST_CONFLICT/)
  assert.throws(()=>issue(use(x,'prism'),cmd),/EXPECTED_NEXT/)
})
test('a legitimate new dose refreshes instead of doubling the bonus',()=>{
  const s=use(tick(use(openLab(),'amber'),1500),'amber')
  assert.equal(ownerView(tick(s,8100)).sight,54)
  assert.equal(ownerView(tick(s,9500)).sight,45)
  assert.throws(()=>use(s,'amber'),/INSUFFICIENT_ITEMS/)
})
