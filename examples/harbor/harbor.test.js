import test from 'node:test'
import assert from 'node:assert/strict'
import { reconnect } from './demo.js'
import { openBoard,relay } from './projection.js'
import { timeline } from '../../packages/skymp-test-kit/index.js'

test('restart after a board write before ACK never charges twice',()=>{
  assert.deepEqual(reconnect(),{replay:true,delivery:{fresh:0,repeated:1},credits:18,
    board:[{listing:'dara/night',revision:2,remaining:2,revenue:12}],pending:0})
})
test('late and duplicate updates add unseen sales without reverting newer inventory', t=>{
  const q=timeline(), board=openBoard(':memory:')
  t.after(()=>board.close())
  const e={listing:'olive/tide',id:1,revision:1,remaining:8,total:0}
  q.send(e,[8])
  q.send({...e,id:2,revision:2,remaining:6,total:4},[4,5])
  q.send({...e,id:3,revision:3,remaining:3,total:6},[1,2])
  for(const {body} of q.advance(10)) board.accept(body)
  assert.deepEqual(board.rows(),[{listing:'olive/tide',revision:3,remaining:3,revenue:10}])
})
test('a receiver failure never acknowledges an uncommitted message',()=>{
  let calls=0
  const source={pending:()=>[{id:8}],acknowledge:()=>calls++}
  assert.throws(()=>relay(source,{accept(){throw Error('unavailable')}}),/unavailable/)
  assert.equal(calls,0)
})
