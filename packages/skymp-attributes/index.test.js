import { test } from 'node:test'
import assert from 'node:assert/strict'
import { evaluateAttribute as score } from './index.js'

const limits = { base: 80, min: 0, max: 120 }
test('all flat changes precede one combined rate and cap', () => {
  const row = score(limits, [{id:'oak',flat:20,bps:1500},{id:'bee',bps:1000}])
  assert.deepEqual(row, {
    ...limits, terms: [{id:'bee',flat:0,bps:1000},{id:'oak',flat:20,bps:1500}],
    flat:20,bps:2500,adjusted:100,raw:125,cappedBy:'max',value:120
  })
  assert.equal(score(limits, [{id:'rock',flat:-85}]).cappedBy, 'min')
  assert.equal(score(limits).cappedBy, null)
})

test('round a tie away from zero and handle full cancellation', () => {
  for (const sign of [1,-1]) {
    const bounds = { base:3*sign,min:-7,max:7 }
    assert.equal(score(bounds,[{id:'fog',bps:-5000}]).value,2*sign)
    assert.equal(score(bounds,[{id:'fog',bps:-5001}]).value,sign)
    assert.equal(score(bounds,[{id:'fog',bps:-10000}]).value,0)
  }
})

test('large exact intermediates and cancellation are order independent', () => {
  const n = Number.MAX_SAFE_INTEGER
  const mods = [{id:'a',flat:n},{id:'b',flat:1},{id:'c',flat:-n}]
  assert.deepEqual(score(limits,mods),score(limits,[...mods].reverse()))
  assert.equal(score(limits,mods).value,81)
  assert.equal(score({min:0,max:n,base:n},[{id:'fog',bps:-5000}]).value,4503599627370496)
})

test('input mutation cannot change a report, and output is frozen', () => {
  const mod = { id:'shoe', flat:1 }
  const result = score(limits,[mod])
  mod.flat = 80
  assert.equal(result.terms[0].flat,1)
  assert.throws(()=>{ result.terms[0].flat = 20 },TypeError)
  assert.deepEqual(JSON.parse(JSON.stringify(result)), result)
})

test('reject malformed records and overloaded input', () => {
  for (const row of [null, {base:1}, {...limits,min:121}, {...limits,extra:4}, {...limits,base:NaN}]) {
    assert.throws(()=>score(row))
  }
  for (const row of [{}, {id:'1',flat:4},{id:'a',flat:0},{id:'a',bps:0.1},
    {id:'a',flat:'3'},{id:'a',bp:1},{id:'a',bps:-10001},new Date()]) {
    assert.throws(()=>score(limits,[row]))
  }
  assert.throws(()=>score(limits,Array(1)))
  assert.throws(()=>score(limits,Array(257)),/MODIFIER_LIST/)
  assert.throws(()=>score(limits,[{id:'a',flat:4},{id:'a',flat:-4}]),/DUPLICATE/)
})

test('a cap cannot hide arithmetic outside the report range', () => {
  assert.throws(()=>score(limits,[{id:'hat',flat:Number.MAX_SAFE_INTEGER}]),/TOTAL_OUT_OF_RANGE/)
})
