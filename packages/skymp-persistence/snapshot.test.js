import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { openSnapshots } from './index.js'
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(),'snapshot-'))
  t.after(() => rmSync(dir, {recursive:true,force:true}))
  return { dir, ...openSnapshots(dir, {maxBytes:180}) }
}
test('restart, stale edit and monotonic writes', t => {
  const {dir, read, write} = fixture(t)
  assert.equal(read('npc'), null)
  assert.deepEqual(write('npc',0,{tags:['run',true,null]}),{ok:true,version:1})
  const next = openSnapshots(dir)
  assert.deepEqual(next.read('npc').data, {tags:['run',true,null]})
  assert.deepEqual(write('npc',0,{}),{ok:false,actual:1})
  assert.deepEqual(next.write('npc',1,null),{ok:true,version:2})
  assert.equal(read('npc').data,null)
  assert.deepEqual(readdirSync(dir),['slot-npc.json'])
})
test('invalid data fails without changes', t => {
  const {write,read} = fixture(t)
  const obj = {}; obj.x = obj
  for(const key of ['','../a','a/1','X','a.b','a'.repeat(65)]) assert.throws(()=>read(key))
  for(const value of [undefined, [undefined], new Date(), Infinity, NaN, new Array(1), -0, obj, 1n,
    { get x(){ throw Error('never call') } }, 'é'.repeat(100)]) assert.throws(()=>write('a',0,value))
  assert.equal(read('a'),null)
})
test('lock collision leaves the other lock alone', t => {
  const {dir,write} = fixture(t)
  writeFileSync(join(dir,'slot-a.json.lock'),'')
  assert.throws(()=>write('a',0,{}),{code:'EEXIST'})
  assert.deepEqual(readdirSync(dir),['slot-a.json.lock'])
})
test('reject corruption or future format without overwriting it', t => {
  const {dir,write,read} = fixture(t)
  for(const bad of ['{','null','{"schema":2,"version":1,"data":1}',Buffer.from([0xff])]) {
    writeFileSync(join(dir,'slot-a.json'),bad)
    assert.throws(()=>read('a'))
    assert.throws(()=>write('a',0,{}))
    assert.deepEqual(readdirSync(dir),['slot-a.json'])
  }
})
