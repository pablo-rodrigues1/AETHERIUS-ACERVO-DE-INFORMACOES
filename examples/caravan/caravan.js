// SPDX-License-Identifier: MIT
import { createStable, transition } from '../../packages/skymp-mounts/index.js'
import { timeline } from '../../packages/skymp-test-kit/index.js'

// One trusted host and two simulated scene workers. Distances are local to a region.
const posts = new Map([['bay', 30], ['ridge', 200]])
function post(region) {
  if (!posts.has(region)) throw new TypeError('unknown region')
  return posts.get(region)
}

function key(item) {
  return [item.region, item.slot, item.generation].join('/')
}

export function createCaravan({ leaseMs = 2000 } = {}) {
  const bus = timeline()
  const actors = new Map()
  let stable = createStable({ slot: 'willow', owner: 'mira', leaseMs })
  const log = []

  // Explicit send lets a test lose either side of a scene request independently.
  function send(effect, delays = [0], replies = [0], outcome = 'ready') {
    post(effect.region)
    if (!['remove', 'spawn'].includes(effect.type) ||
        !['ready', 'rejected', 'unavailable'].includes(outcome)) throw new TypeError('unknown delivery')
    return bus.send({ effect, replies, outcome }, delays)
  }
  function dispatch(event) {
    if (Object.hasOwn(event,'region')) post(event.region)
    const result = transition(stable, bus.now, event)
    stable = result.state
    log.push({ at: bus.now, event: event.type, result: result.result, generation: stable.generation })
    return result.effects
  }
  function materialize(item) {
    const id = key(item)
    if (!actors.has(id)) actors.set(id, {id, region: item.region, x: post(item.region)})
  }

  // In this lab each millisecond is one scheduling step. Drain same-time messages
  // until quiescent, including a remove emitted by a late acknowledgement.
  function drain() {
    for (let rows = bus.advance(0); rows.length; rows = bus.advance(0)) {
      for (const { body } of rows) {
        if (body.ack) {
          for (const effect of dispatch(body.ack)) send(effect)
          continue
        }
        const {effect, replies, outcome} = body
        const {slot, region, generation} = effect
        if (effect.type === 'remove') actors.delete(key(effect))
        else {
          if (outcome === 'ready') materialize(effect)
          bus.send({ack:{type:'ack', slot, region, generation, outcome}}, replies)
        }
      }
    }
  }

  function advance(ms) {
    if (!Number.isSafeInteger(ms) || ms < 0 || ms > 10000) throw new RangeError('invalid lab step')
    drain()
    for (let i = 0; i < ms; i++) {
      const rows = bus.advance(1)
      // The host processes expiry before replies that have the same timestamp.
      if (stable.until !== null && stable.until <= bus.now) {
        for (const effect of dispatch({type:'tick'})) send(effect)
      }
      for (const {body} of rows) bus.send(body)
      drain()
    }
  }

  // Offline inventory of both workers. A real host fetches each worker's view
  // separately, distinguishes unavailability from absence and applies a fence.
  function reconcile() {
    const desired = stable.status === 'stabled' ? null : key(stable)
    for (const id of actors.keys()) if (id !== desired) actors.delete(id)
    if (stable.status === 'active') materialize(stable)
    if (stable.status === 'pending') {
      for (const effect of dispatch({type:'retry'})) send(effect)
      drain()
    }
  }

  function visible(region, x) {
    post(region)
    if (!Number.isFinite(x)) throw new RangeError('invalid observer coordinate')
    if (stable.status !== 'active' || stable.region !== region) return []
    const current = actors.get(key(stable))
    if (!current || Math.abs(current.x - x) > 20) return []
    return [{ id:current.id, x:current.x, kind:'pack-animal' }]
  }

  return Object.freeze({
    dispatch, send, advance, visible, reconcile,
    get stable() { return stable },
    get residents() { return [...actors.keys()].sort() },
    get log() { return structuredClone(log) }
  })
}
