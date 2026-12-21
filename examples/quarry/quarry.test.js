import assert from 'node:assert/strict'
import test from 'node:test'
import { openQuarry } from './index.js'

const claim = {kind:'reserve'}
const order = (ticket,revision) => ({kind:'collect',ticket,revision})
const sell = {kind:'sell',units:1}
const fix = revision => ({kind:'repair',revision,units:1})

test('the first two workers hold the only slots, cancellation frees a place and no stock is spent', () => {
  const {dispatch:send,view} = openQuarry()
  const a=send('ria','q',0,claim)
  const b=send('sol','q',0,claim)
  assert.throws(()=>send('uma','q',0,claim), /NO_FREE_SLOT/)
  assert.throws(()=>send('sol','r',100,{kind:'cancel',ticket:a.after.ticket.id}),/UNKNOWN_TICKET/)
  send('sol','x',200,{kind:'cancel',ticket:b.after.ticket.id})
  const c=send('uma','q',200,claim)
  assert.equal(c.after.occupied,2)
  assert.equal(view('sol').stock,7)
  assert.equal(view('sol').ticket,null)
})

test('a lost reply and a changed request have distinct handling', () => {
  const {dispatch:send,view,audit} = openQuarry()
  send('ria','q',0,claim)
  const a=send('ria','p',1200,order(1,0))
  send('ria','s',1220,sell)
  send('ria','r',1240,fix(1))
  assert.equal(send('ria','p',1260,{revision:0,ticket:1,kind:'collect'}),a)
  assert.equal(a.after.pigment,1)
  assert.equal(view('ria').pigment,0)
  assert.throws(()=>send('ria','p',1270,order(1,2)),/REQUEST_CONFLICT/)
  assert.equal(audit().studioUnits,1)
  assert.equal(view('ria').balance,2)
  assert.equal(view('ria').tool.condition,3)
  assert.equal(audit().accounts.reduce((sum,a)=>sum+a.balance,0),32)
})

test('a full bag preserves a valid reservation and a retry can follow a sale', () => {
  const {dispatch:send,view}=openQuarry()
  for(let i=0;i<2;i++) {
    send('ria','r'+i,i*2100,claim)
    send('ria','h'+i,i*2100+1200,order(i+1,i))
  }
  send('ria','r2',4200,claim)
  assert.throws(()=>send('ria','h2',5400,order(3,2)),/CAPACITY_EXCEEDED/)
  assert.equal(view('ria').stock,5)
  assert.equal(view('ria').ticket.id,3)
  assert.equal(view('ria').tool.revision,2)
  send('ria','s',5401,sell)
  send('ria','h2',5402,order(3,2))
  assert.throws(()=>send('ria','a',6500,claim), /BROKEN_TOOL/)
  assert.equal(view('ria').pigment,2)
})

test('a rejected payment cannot repair a tool or spend a unit twice', () => {
  const {dispatch:send,view,audit}=openQuarry()
  send('sol','q',0,claim)
  assert.throws(()=>send('sol','f',1200,order(1,7)),/STALE_REVISION/)
  send('sol','p',1201,order(1,0))
  assert.throws(()=>send('sol','r',1210,fix(1)),/INSUFFICIENT_BALANCE/)
  assert.equal(view('sol').tool.condition,2)
  assert.equal(view('sol').tool.revision,1)
  assert.throws(()=>send('sol','p2',1220,order(1,0)),/UNKNOWN_TICKET/)
  assert.equal(audit().node.stock,6)
})

test('an empty buyer account leaves the last pigment in its original bag', () => {
  const {dispatch:send,view,audit}=openQuarry()
  let sequence=0
  for(let i=0;i<3;i++) {
    for (const id of ['ria','sol','uma']) {
      const now = sequence*60000
      const {after}=send(id,'q'+i,now,claim)
      sequence++
      send(id,'p'+i,now+1200,order(after.ticket.id,i))
      if(sequence===9) assert.throws(()=>send(id,'s'+i,now+1201,sell),/INSUFFICIENT_BALANCE/)
      else send(id,'s'+i,now+1201,sell)
    }
  }
  assert.equal(view('uma').pigment,1)
  assert.equal(audit().studioUnits,8)
  assert.equal(audit().accounts.find(a=>a.id==='studio').balance,0)
})

test('only host prices and authenticated worker identities are accepted', () => {
  const {dispatch:send}=openQuarry()
  assert.throws(()=>send('smith','q',0,claim), /UNKNOWN_WORKER/)
  assert.throws(()=>send('ria','q',0,{...sell,price:99}), /BAD_COMMAND/)
  assert.throws(()=>send('ria','q',0,{kind:'sell',units:0}), /BAD_COMMAND/)
  assert.throws(()=>send('ria','',0,claim),/BAD_REQUEST/)
  send('ria','x',1,claim)
  assert.throws(()=>send('ria','q',0,sell),/CLOCK_ROLLBACK/)
})
