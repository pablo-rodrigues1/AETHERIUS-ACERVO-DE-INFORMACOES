import test from 'node:test'
import assert from 'node:assert/strict'
import { timeline } from './index.js'
test('delay, lost message, equal-time tie and duplicate', () => {
  const q = timeline({start:2})
  q.send('A',[20,10])
  q.send('B',[10])
  q.send('C',[])
  assert.deepEqual(q.advance(9),[])
  assert.deepEqual(q.advance(1).map(x=>x.body),['A','B'])
  assert.deepEqual(q.advance(10),[{id:1,at:22,body:'A'}])
  assert.equal(q.pending,0)
})
test('cancellation and cloned payloads', () => {
  const q = timeline()
  const o = {a:[1]}
  const ids = q.send(o,[0,1,2])
  o.a[0] = 2
  assert.equal(q.cancel(ids[2]),true)
  assert.equal(q.cancel(ids[2]),false)
  q.advance(0)[0].body.a.pop()
  assert.deepEqual(q.advance(3)[0].body.a,[1])
})
test('invalid inputs and overflow are atomic', () => {
  const q = timeline({start:2,capacity:2})
  for(const bad of [NaN,-1,Number.MAX_SAFE_INTEGER, 0.5]) {
    assert.throws(()=>q.send('b',[0,bad]))
    assert.throws(()=>q.advance(bad))
  }
  assert.throws(()=>q.send(()=>{}))
  assert.equal(q.now,2)
  assert.deepEqual(q.send('ok'),[1])
  assert.throws(()=>q.send('b',[1,2]))
  assert.equal(q.pending,1)
})

test('a large explicit capacity is independent of the JS argument limit', () => {
  const q = timeline({capacity:135000})
  q.send(1, Array(135000).fill(0))
  assert.equal(q.advance(0).length, 135000)
})
