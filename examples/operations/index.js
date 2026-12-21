import { pathToFileURL } from 'node:url'
import { parseConfig } from '../../packages/skymp-config/index.js'
import { EventBus } from '../../packages/skymp-event-bus/index.js'
import { createLogger } from '../../packages/skymp-logger/index.js'
import { compilePolicy } from '../../packages/skymp-permissions/index.js'
import { StateManager } from '../../packages/skymp-state-manager/index.js'

export function createGate({ env = {}, sink, now, notify = () => {} } = {}) {
  const config = parseConfig({
    OPEN: { type: 'boolean', default: false },
    LABEL: { type: 'enum', values: ['local', 'staging'], default: 'local' }
  }, env, 'GATE_')
  const policy = compilePolicy({
    observer: {},
    operator: { allow: ['gate.set'] },
    restricted: { deny: ['gate.set'] }
  })
  const log = createLogger({ fields: ['open', 'revision', 'label'], sink, now })
  const events = new EventBus()
  events.on('gate.changed', change => log.log('info', 'gate.changed', change))
  events.on('gate.changed', notify)

  const store = new StateManager()
  store.write('gate', 0, { open: config.OPEN })
  const read = () => store.read('gate')

  return {
    read,
    // Supply roles from a separate server-side session, never from the request.
    async set(trustedRoles, { expected, open }) {
      if (!policy.can(trustedRoles, 'gate.set')) throw new Error('Forbidden')
      if (typeof open !== 'boolean') throw new TypeError('Expected a boolean')
      const revision = store.write('gate', expected, { open })
      const change = Object.freeze({ revision, open, label: config.LABEL })
      try {
        await events.emit('gate.changed', change)
        return { revision, delivered: true }
      } catch (error) {
        // Delivery failure does not undo the committed change.
        if (!(error instanceof AggregateError)) throw error
        return { revision, delivered: false, failures: error.errors.length }
      }
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const gate = createGate({ env: process.env })
  const initial = gate.read()
  const receipt = await gate.set(['operator'], {
    expected: initial.revision, open: !initial.value.open
  })
  console.log(JSON.stringify({ receipt, current: gate.read() }))
}
