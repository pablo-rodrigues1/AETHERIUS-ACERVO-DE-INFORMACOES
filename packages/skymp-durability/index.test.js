import test from 'node:test'
import assert from 'node:assert/strict'
import {createTool, wear, repair, transferTool, repairCost} from './index.js'

test('wear stops at zero and repair cannot overfill or debit by rounding', () => {
  const first=createTool('iron-1','jo',5)
  const empty=wear(first,'jo',0,5)
  assert.equal(empty.condition,0)
  assert.throws(()=>wear(empty,'jo',1,1), /INSUFFICIENT_CONDITION/)
  assert.equal(repairCost(empty,4,7),28)
  assert.equal(repairCost(empty,2,0),0)
  assert.throws(()=>repairCost(empty,6,0),/EXCESS_REPAIR/)
  assert.throws(()=>repairCost(empty,3,Number.MAX_SAFE_INTEGER),/INVALID_INTEGER/)
  const patched=repair(empty,'jo',1,3)
  assert.equal(patched.condition,3)
  assert.equal(patched.revision,2)
  assert.equal(first.condition,5)
  assert.throws(()=>repair(patched,'jo',2,3), /EXCESS_REPAIR/)
})

test('old commands cannot be applied to another owner, even after the tool returns', () => {
  const old=wear(createTool('spade-7','jo',6),'jo',0,2)
  const given=transferTool(old,'jo',1,'ian')
  assert.throws(()=>wear(given,'jo',2,1),/NOT_OWNER/)
  assert.throws(()=>transferTool(given,'ian',2,'ian'), /SAME_OWNER/)
  const returned=transferTool(given,'ian',2,'jo')
  assert.throws(()=>repair(returned,'jo',1,1), /STALE_REVISION/)
  assert.equal(returned.condition,4)
  assert.equal(returned.serial,old.serial)
  assert.throws(()=>{returned.condition=6}, TypeError)
})

test('invalid state, id and quantities never produce a new instance', () => {
  const a=createTool('pin-4','amy',8)
  assert.throws(()=>createTool('','amy',1), /INVALID_ID/)
  for (const n of [0,-1,1.1,'1',Infinity,NaN,Number.MAX_SAFE_INTEGER+1]) {
    assert.throws(()=>wear(a,'amy',0,n), /INVALID_INTEGER/)
    assert.throws(()=>repair(a,'amy',0,n), /INVALID_INTEGER/)
  }
  assert.throws(()=>wear({...a,condition:9},'amy',0,1), /INVALID_CONDITION/)
  assert.throws(()=>wear({...a,revision:Number.MAX_SAFE_INTEGER},'amy',Number.MAX_SAFE_INTEGER,1), /INVALID_INTEGER/)
  assert.throws(()=>wear(a,'amy',1,1), /STALE_REVISION/)
})

test('quoted cost matches applied units across the whole permitted repair range', () => {
  for(let max=1; max<=16; max++) {
    const empty=wear(createTool('test','tester',max),'tester',0,max)
    for(let units=1; units<=max; units++) {
      assert.equal(repairCost(empty,units,3),repair(empty,'tester',1,units).condition*3)
    }
  }
})
