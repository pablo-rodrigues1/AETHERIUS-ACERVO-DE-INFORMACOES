import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createNode, reserve, advanceNode, harvest, cancel } from './index.js'

const defaults = { capacity:4, slots:2, quota:2, cycleMs:30, workMs:3, graceMs:2, cooldownMs:4 }
const fresh = partial => createNode({...defaults,...partial})

test('impossible rules and unsafe arithmetic fail before a new node is returned', () => {
  for (const bad of [{capacity:1},{slots:0},{workMs:30},{typo:1},{quota:NaN},{graceMs:0},{cooldownMs:-1}]) {
    assert.throws(()=>fresh(bad))
  }
  assert.throws(()=>createNode(defaults,Number.MAX_SAFE_INTEGER), /INVALID_INTEGER/)
  assert.throws(()=>advanceNode(fresh(),Number.MAX_SAFE_INTEGER), /INVALID_INTEGER/)
  assert.throws(()=>advanceNode({...fresh()},3), /UNKNOWN_NODE/)
  assert.throws(()=>reserve(fresh(),'a:bad',0), /INVALID_ACTOR/)
})

test('reservations protect both concurrency slots and remaining stock', () => {
  const a = reserve(fresh(),'a',0)
  assert.throws(()=>reserve(a.node,'a',1),/ALREADY_RESERVED/)
  const b = reserve(a.node,'b',1)
  assert.throws(()=>reserve(b.node,'c',1),/NO_FREE_SLOT/)
  const c = harvest(b.node,'a',a.ticket.id,3)
  assert.equal(c.stock,3)
  assert.equal(c.tickets.length,1)
  const last = reserve(fresh({capacity:2}),'a',0)
  const pair = reserve(last.node,'b',1)
  const only = harvest(pair.node,'a',last.ticket.id,3)
  assert.throws(()=>reserve(only,'c',3),/NO_FREE_UNIT/)
  assert.equal(harvest(only,'b',pair.ticket.id,4).stock,0)
})

test('tickets belong to the actor and expire on the exclusive endpoint', () => {
  const {node,ticket:t} = reserve(fresh(),'a',1)
  assert.throws(()=>harvest(node,'a',t.id,3), /NOT_READY/)
  assert.throws(()=>cancel(node,'b',t.id,3), /UNKNOWN_TICKET/)
  assert.throws(()=>harvest(node,'b',t.id,4), /UNKNOWN_TICKET/)
  assert.throws(()=>harvest(node,'a',t.id,6), /UNKNOWN_TICKET/)
  assert.equal(harvest(node,'a',t.id,5).stock,3)
  assert.equal(node.stock,4)
  assert.throws(()=>{node.tickets[0].id=9}, TypeError)
})

test('a stale ticket cannot consume a new reservation after cancel or expiry', () => {
  const first = reserve(fresh(),'a',0)
  const free = cancel(first.node,'a',first.ticket.id,1)
  assert.equal(free.stock,4)
  const next = reserve(free,'a',1)
  assert.throws(()=>harvest(next.node,'a',first.ticket.id,4),/UNKNOWN_TICKET/)
  const last = reserve(next.node,'a',6)
  assert.equal(last.ticket.id,3)
  assert.throws(()=>cancel(last.node,'a',next.ticket.id,6),/UNKNOWN_TICKET/)
})

test('readiness and cooldown have inclusive starts, quota resets on the next cycle', () => {
  const a = reserve(fresh(),'a',0)
  const first = harvest(a.node,'a',1,3)
  assert.throws(()=>reserve(first,'a',6),/COOLDOWN/)
  const b = reserve(first,'a',7)
  const second = harvest(b.node,'a',2,10)
  assert.throws(()=>reserve(second,'a',14), /QUOTA_REACHED/)
  const c = reserve(second,'a',30)
  assert.equal(c.node.stock,4)
  assert.equal(c.node.usage.length,0)
  assert.equal(c.ticket.id,3)
})

test('end of cycle clips grace but does not erase cooldown', () => {
  const start = createNode(defaults,10)
  assert.throws(()=>reserve(start,'a',37),/WINDOW_CLOSING/)
  const a = reserve(start,'a',36)
  assert.equal(a.ticket.expiresAt,40)
  const done = harvest(a.node,'a',1,39)
  assert.throws(()=>reserve(done,'a',40),/COOLDOWN/)
  assert.equal(reserve(done,'a',43).node.stock,4)
  assert.throws(()=>harvest(a.node,'a',1,40),/UNKNOWN_TICKET/)
  assert.throws(()=>advanceNode(done,38),/CLOCK_ROLLBACK/)
  const later = advanceNode(done,3011)
  assert.equal(later.resetAt,3040)
  assert.equal(later.rest.length,0)
})

test('interleaved attempts conserve yield through hundreds of transitions', () => {
  let state=fresh({capacity:3,cooldownMs:0})
  let taken=0
  for (let now=0; now<300; now++) {
    state=advanceNode(state,now)
    if (now%defaults.cycleMs===0) taken=0
    for(const actor of ['a','b','c','d']) {
      const ticket=state.tickets.find(t=>t.actor===actor)
      if (ticket && ticket.readyAt<=now) {
        state=harvest(state,actor,ticket.id,now)
        taken++
      } else if (!ticket) {
        try { state=reserve(state,actor,now).node }
        catch(error){ assert.match(error.message,/NO_FREE_(UNIT|SLOT)|WINDOW_CLOSING|QUOTA_REACHED/) }
      }
      assert.equal(state.stock+taken,3)
      assert.equal(state.usage.reduce((sum,r)=>sum+r.count,0),taken)
      assert.ok(state.tickets.length<=Math.min(state.stock,2))
      assert.equal(new Set(state.tickets.map(t=>t.actor)).size,state.tickets.length)
    }
  }
})
