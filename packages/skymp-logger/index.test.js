import test from 'node:test'
import assert from 'node:assert/strict'
import { createLogger } from './index.js'

test('selects scalar fields and keeps metadata separate', async () => {
  const lines = []
  const logger = createLogger({
    fields: ['level', 'ok', 'ms', 'cause', 'unused', 'description', 'nan', 'tag'],
    now: () => 42, sink: line => lines.push(line)
  })
  const details = Object.assign(Object.create({ unused: 'inherited' }), {
    level: 'other', ok: true, ms: 12, tag: 'one\ntwo', token: 'excluded',
    description: 'x'.repeat(257), cause: { secret: true }, nan: NaN
  })
  assert.equal(await logger.log('warn', 'zone.empty', details), true)
  assert.equal(lines.length, 1)
  assert.equal(lines[0].includes('\n'), false)
  assert.deepEqual(JSON.parse(lines[0]), {
    time: 42, level: 'warn', event: 'zone.empty',
    data: { level: 'other', ok: true, ms: 12, tag: 'one\ntwo' }
  })
})

test('default includes no details, configured getters are ignored', async () => {
  for (const fields of [undefined, ['value']]) {
    const logger = createLogger({ fields, sink: line => assert.deepEqual(JSON.parse(line).data, {}) })
    await logger.log('info', 'session.open', { password: 'excluded', get value() { assert.fail() } })
  }
})

test('filters before calling sink, reports failures to caller', async () => {
  const logger = createLogger({ sink: async () => { throw new Error('offline') } })
  assert.equal(await logger.log('debug', 'probe'), false)
  await assert.rejects(logger.log('info', 'probe'), /offline/)
})

test('invalid options, event and level are rejected', async () => {
  assert.throws(() => createLogger({ fields: ['broken name'] }), TypeError)
  assert.throws(() => createLogger({ minLevel: 'quiet' }), TypeError)
  const logger = createLogger({ sink: assert.fail })
  await assert.rejects(logger.log('info', 'event\nforged'), TypeError)
  await assert.rejects(logger.log('oops', 'event'), TypeError)
})
