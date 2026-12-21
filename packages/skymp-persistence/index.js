import { readFileSync, writeFileSync, renameSync, mkdirSync, rmSync, openSync, closeSync, fsyncSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'

// Reject values that JSON would silently coerce or drop.
function plain(value, seen = new Set(), depth = 0) {
  if (depth > 64) throw new RangeError('snapshot exceeds 64 levels')
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return
  if (Number.isFinite(value) && !Object.is(value, -0)) return
  if (typeof value !== 'object' || seen.has(value)) throw new TypeError('expected finite JSON tree')
  seen.add(value)
  const array = Array.isArray(value)
  if (!array && ![Object.prototype, null].includes(Object.getPrototypeOf(value))) throw new TypeError('expected plain record')
  const keys = Reflect.ownKeys(value).filter(k => !array || k !== 'length')
  if (array && keys.length !== value.length) throw new TypeError('expected dense array')
  for (const [i,k] of keys.entries()) {
    const d = Object.getOwnPropertyDescriptor(value, k)
    if (typeof k !== 'string' || (array && k !== String(i)) || !d.enumerable || !('value' in d)) {
      throw new TypeError('unexpected property')
    }
    plain(d.value, seen, depth + 1)
  }
  seen.delete(value)
}

export function openSnapshots(directory, { maxBytes = 262144 } = {}) {
  if (typeof directory !== 'string' || !directory.trim()) throw new TypeError('directory required')
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1) throw new RangeError('invalid maxBytes')
  const root = resolve(directory)
  mkdirSync(root, { recursive: true, mode: 0o700 })
  function pathFor(key) {
    if (typeof key !== 'string' || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(key)) throw new TypeError('invalid key')
    return join(root, 'slot-' + key + '.json')
  }
  function read(key) {
    const path = pathFor(key)
    let buf
    try { buf = readFileSync(path) }
    catch (error) { if (error.code === 'ENOENT') return null; throw error }
    if (buf.length > maxBytes) throw new RangeError('snapshot too large')
    const row = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buf))
    if (row?.schema !== 1 || !Number.isSafeInteger(row.version) || row.version < 1 ||
        !Object.hasOwn(row, 'data')) throw new Error('invalid snapshot')
    plain(row.data)
    return row
  }
  function write(key, expected, data) {
    const path = pathFor(key)
    if (!Number.isSafeInteger(expected) || expected < 0 || expected >= Number.MAX_SAFE_INTEGER) {
      throw new RangeError('invalid version')
    }
    plain(data)
    const payload = JSON.stringify({ schema: 1, version: expected + 1, data })
    if (Buffer.byteLength(payload) > maxBytes) throw new RangeError('snapshot too large')
    const lock = path + '.lock'
    const tmp = path + '.' + randomUUID() + '.tmp'
    const guard = openSync(lock, 'wx', 0o600)
    try {
      const actual = read(key)?.version ?? 0
      if (actual !== expected) return { ok: false, actual }
      const fd = openSync(tmp, 'wx', 0o600)
      try {
        try { writeFileSync(fd, payload); fsyncSync(fd) } finally { closeSync(fd) }
        renameSync(tmp, path)
      } finally { rmSync(tmp, { force: true }) }
      return { ok: true, version: expected + 1 }
    } finally {
      try { closeSync(guard) } finally { rmSync(lock) }
    }
  }
  return Object.freeze({ read, write })
}
