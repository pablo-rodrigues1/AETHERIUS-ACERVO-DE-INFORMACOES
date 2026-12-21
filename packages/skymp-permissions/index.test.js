import test from 'node:test'
import assert from 'node:assert/strict'
import { compilePolicy } from './index.js'

const policy = compilePolicy({
  user: { allow: ['ticket.create'] },
  staff: { inherits: ['user'], allow: ['ticket.read'] },
  suspended: { deny: ['ticket.read'] },
  limited: { inherits: ['staff', 'suspended'], allow: ['ticket.read'] }
})

test('allow requires an exact match and known roles', () => {
  assert.equal(policy.can(['staff'], 'ticket.create'), true)
  assert.equal(policy.can(['staff'], 'ticket'), false)
  assert.equal(policy.can(['staff'], 'ticket.*'), false)
  assert.equal(policy.can(['staff', 'ghost'], 'ticket.read'), false)
  assert.equal(policy.can([], 'ticket.create'), false)
  assert.equal(policy.can('staff', 'ticket.read'), false)
  assert.equal(policy.can(['constructor'], 'ticket.read'), false)
})

test('deny prevails across any role order or inheritance depth', () => {
  for (const roles of [['limited'], ['suspended','staff'], ['staff','suspended']]) {
    assert.equal(policy.can(roles, 'ticket.read'), false)
    assert.equal(policy.can(roles, 'ticket.create'), true)
  }
})

test('malformed rules do not compile', () => {
  for (const rules of [
    { user: { inherits: ['user'] } },
    { a: { inherits: ['b'] }, b: { inherits: ['a'] } },
    { user: { inherits: ['constructor'] } },
    { user: { denies: ['ticket.read'] } },
    { user: { deny: null } },
    { user: { allow: ['*'] } },
    { user: { allow: new Array(1) } },
    { user: [] }, []
  ]) assert.throws(() => compilePolicy(rules), TypeError)
  assert.throws(() => compilePolicy(Object.fromEntries(
    Array.from({length:129}, (_, i) => ['role' + i, {}]))), RangeError)
})

test('editing source arrays does not alter the active policy', () => {
  const actions = ['read']
  const active = compilePolicy({ viewer: { allow: actions } })
  actions.push('write')
  assert.equal(active.can(['viewer'], 'write'), false)
})
