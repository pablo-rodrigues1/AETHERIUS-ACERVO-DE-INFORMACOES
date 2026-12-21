// Deterministic message queue for local tests. No network or system clock.
function safe(n) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('expected unsigned safe integer')
  return n
}
export function timeline({ start = 0, capacity = 1024 } = {}) {
  let now = safe(start), seq = 0
  if (safe(capacity) === 0) throw new RangeError('zero capacity')
  let queue = []
  function send(body, delays = [0]) {
    if (!Array.isArray(delays) || delays.length + queue.length > capacity) throw new RangeError('queue capacity')
    const rows = Array.from(delays, (delay,i) => ({
      at: safe(now + safe(delay)), id: safe(seq + i + 1), body: structuredClone(body)
    }))
    queue = queue.concat(rows)
    seq += rows.length
    queue.sort((a,b) => a.at - b.at || a.id - b.id)
    return rows.map(row => row.id)
  }
  function advance(ms) {
    now = safe(now + safe(ms))
    const n = queue.findIndex(row => row.at > now)
    return queue.splice(0, n === -1 ? queue.length : n)
  }
  function cancel(id) {
    safe(id)
    const index = queue.findIndex(row => row.id === id)
    if (index < 0) return false
    queue.splice(index, 1)
    return true
  }
  return Object.freeze({ send, advance, cancel, get now(){return now}, get pending(){return queue.length} })
}
