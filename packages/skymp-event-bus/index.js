function checkName(name) {
  if (typeof name !== 'string' || !name.trim()) throw new TypeError('Expected an event name')
}

export class EventBus {
  #topics = new Map()

  on(name, handler, { once = false, signal } = {}) {
    checkName(name)
    if (typeof handler !== 'function' || typeof once !== 'boolean') {
      throw new TypeError('Invalid subscription')
    }
    if (signal !== undefined && !(signal instanceof AbortSignal)) {
      throw new TypeError('Expected AbortSignal')
    }
    if (signal?.aborted) return () => false

    const group = this.#topics.get(name) ?? new Set()
    this.#topics.set(name, group)
    function off() {
      if (!group.delete(subscription)) return false
      signal?.removeEventListener('abort', off)
      if (!group.size) dropTopic()
      return true
    }
    const dropTopic = () => this.#topics.delete(name)
    const subscription = { handler, once, signal, off }
    group.add(subscription)
    signal?.addEventListener('abort', off, { once: true })
    return off
  }

  count(name) {
    checkName(name)
    return this.#topics.get(name)?.size ?? 0
  }

  async emit(name, payload) {
    checkName(name)
    const group = this.#topics.get(name)
    if (!group) return 0
    const errors = []
    let delivered = 0
    // Take a roster now but honor removals during another listener's await.
    for (const entry of [...group]) {
      if (!group.has(entry)) continue
      if (entry.signal?.aborted) {
        entry.off()
        continue
      }
      if (entry.once) entry.off()
      try {
        const handler = entry.handler
        await handler(payload)
        delivered++
      } catch (error) {
        errors.push(error)
      }
    }
    if (errors.length) throw new AggregateError(errors, 'One or more listeners failed')
    return delivered
  }
}
