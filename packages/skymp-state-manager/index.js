function checkKey(key) {
  if (typeof key !== 'string' || key.length < 1 || key.length > 128) {
    throw new TypeError('Expected a key with 1–128 characters')
  }
}

// Copy only plain data. A shared buffer, getter or class instance would break
// the snapshot contract. Cycles stop at the depth limit.
function copy(value, depth = 0, budget = { remaining: 10_000 }) {
  if (depth > 32 || --budget.remaining < 0) throw new RangeError('Snapshot too large')
  if (value === null || Number.isFinite(value) || typeof value === 'string' ||
      typeof value === 'boolean') return value
  const invalid = () => { throw new TypeError('Expected plain JSON data') }
  if (typeof value !== 'object') invalid()
  const array = Array.isArray(value)
  if (!array && Object.getPrototypeOf(value) !== Object.prototype &&
      Object.getPrototypeOf(value) !== null) invalid()
  const result = array ? [] : {}
  const names = Reflect.ownKeys(value)
  if (array && names.length !== value.length + 1) invalid()
  for (const name of names) {
    if (array && name === 'length') continue
    const descriptor = Object.getOwnPropertyDescriptor(value, name)
    if (typeof name !== 'string' || !descriptor?.enumerable ||
        !Object.hasOwn(descriptor, 'value') || (array && name !== String(result.length))) invalid()
    Object.defineProperty(result, name, {
      writable: true, enumerable: true, configurable: true,
      value: copy(descriptor.value, depth + 1, budget)
    })
  }
  return result
}

export class ConflictError extends Error {
  constructor(expected, actual) {
    super('Stale revision')
    this.name = 'ConflictError'
    this.expected = expected
    this.actual = actual
  }
}

export class StateManager {
  #records = new Map()
  #clock = 0

  get size() { return this.#records.size }

  read(key) {
    checkKey(key)
    const entry = this.#records.get(key)
    return entry ? { revision: entry.revision, value: copy(entry.value) } : undefined
  }

  #check(key, expected) {
    checkKey(key)
    if (!Number.isSafeInteger(expected) || expected < 0) {
      throw new TypeError('Invalid expected revision')
    }
    const actual = this.#records.get(key)?.revision ?? 0
    if (actual !== expected) throw new ConflictError(expected, actual)
  }

  write(key, expected, value) {
    this.#check(key, expected)
    const snapshot = copy(value)
    // Check again immediately before committing, even if a caller provided a Proxy.
    this.#check(key, expected)
    if (this.#clock === Number.MAX_SAFE_INTEGER) throw new RangeError('Revision exhausted')
    const revision = ++this.#clock
    this.#records.set(key, { revision, value: snapshot })
    return revision
  }

  remove(key, expected) {
    this.#check(key, expected)
    return this.#records.delete(key)
  }
}
