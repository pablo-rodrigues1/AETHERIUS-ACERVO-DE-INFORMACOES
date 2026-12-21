import test from 'node:test'
import assert from 'node:assert/strict'
import { parseConfig } from './index.js'

const schema = {
  PORT: { type: 'integer', min: 1, max: 65535 },
  READY: { type: 'boolean', default: false },
  PROFILE: { type: 'enum', values: ['local', 'staging'], default: 'local' }
}

test('parses exact names, excludes unrelated settings and freezes output', () => {
  const config = parseConfig(schema, { OTHER: 'secret', LAB_PORT: '123', LAB_READY: 'true' }, 'LAB_')
  assert.deepEqual(config, { PORT: 123, READY: true, PROFILE: 'local' })
  assert.equal(Object.isFrozen(config), true)
  const defaults = parseConfig(schema, { SKYMP_PORT: '1' })
  assert.equal(defaults.READY, false)
})

test('missing and unknown settings fail, values stay out of diagnostics', () => {
  assert.throws(() => parseConfig(schema, Object.create({ SKYMP_PORT: '123' })), /Missing SKYMP_PORT/)
  assert.throws(() => parseConfig(schema, { SKYMP_PORT: '1', SKYMP_PORRT: '1' }), /Unrecognized/)
  assert.throws(() => parseConfig(schema, { SKYMP_PORT: 'hidden' }), err =>
    err.message.includes('PORT') && !err.message.includes('hidden'))
})

test('rejects partial and ambiguous conversions', () => {
  for (const value of ['0', '65536', '1.1', '1e3', '01', ' 42', '2x', '', 2]) {
    assert.throws(() => parseConfig(schema, { SKYMP_PORT: value }), /PORT/)
  }
  for (const extra of [{ SKYMP_READY: '1' }, { SKYMP_PROFILE: 'prod' }]) {
    assert.throws(() => parseConfig(schema, { SKYMP_PORT: '2', ...extra }), TypeError)
  }
  assert.throws(() => parseConfig({ X: { type: 'string' } }, { SKYMP_X: ' ' }), TypeError)
})

test('rejects invalid defaults even when explicitly overridden', () => {
  for (const X of [{ type: 'integer', min: 9, max: 2 }, { type: 'integer', default: '2' },
    { type: 'enum', values: ['2'], default: 'x' }, { type: 'string', deffault: '' },
    { type: 'enum', values: [] }]) {
    assert.throws(() => parseConfig({ X }, { SKYMP_X: '2' }), /schema/)
  }
})
