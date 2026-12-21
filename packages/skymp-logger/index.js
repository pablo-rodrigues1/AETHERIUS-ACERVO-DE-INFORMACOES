const isName = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(value)
const levels = ['debug', 'info', 'warn', 'error']

function rank(level) {
  const index = levels.indexOf(level)
  if (index < 0) throw new TypeError('Invalid log level')
  return index
}

export function createLogger({
  fields = [], minLevel = 'info', now = Date.now, sink = line => console.log(line)
} = {}) {
  if (!Array.isArray(fields) || fields.length > 32 || typeof now !== 'function' ||
      typeof sink !== 'function') throw new TypeError('Invalid logger options')
  const threshold = rank(minLevel)
  const keys = new Set(fields)
  for (const name of keys) {
    if (!isName(name)) throw new TypeError('Invalid log field')
  }

  return Object.freeze({
    async log(level, event, details = {}) {
      if (rank(level) < threshold) return false
      if (!isName(event)) throw new TypeError('Invalid event name')
      if (details === null || typeof details !== 'object') throw new TypeError('Invalid details')
      const data = Object.create(null)
      for (const key of keys) {
        const property = Object.getOwnPropertyDescriptor(details, key)
        if (!property?.enumerable || !Object.hasOwn(property, 'value')) continue
        const value = property.value
        if (value === null || typeof value === 'boolean' || Number.isFinite(value) ||
            (typeof value === 'string' && value.length <= 256)) data[key] = value
      }
      const time = now()
      if (!Number.isSafeInteger(time)) throw new TypeError('Clock must return milliseconds')
      await sink(JSON.stringify({ time, level, event, data }))
      return true
    }
  })
}
