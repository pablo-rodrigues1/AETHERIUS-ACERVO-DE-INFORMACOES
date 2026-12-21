// Salt Marsh Observatory. One authoritative encounter per instance, no wall clock or I/O.
const defaults = {
  roster: [],
  enemies: [
    { id: 'reed-moth', hp: 7, power: 1 },
    { id: 'brass-crane', hp: 10, power: 2 }
  ],
  playerHp: 18, strikeDamage: 4, swingMs: 500, enemyMs: 800,
  flareBonus: 2, flareMs: 1200, flareCooldownMs: 3000,
  durationMs: 30000, prize: 3
}

function identifier(value) {
  if (typeof value !== 'string' || !/^[a-z][a-z0-9-]{0,39}$/.test(value)) {
    throw new TypeError('Expected a lowercase identifier, up to 40 characters')
  }
  return value
}

function positive(n, key) {
  if (!Number.isSafeInteger(n) || n < 1 || n > 600000) throw new RangeError(key)
  return n
}

function group(entries, convert) {
  if (!Array.isArray(entries) || entries.length < 1 || entries.length > 8) {
    throw new RangeError('Use 1 to 8 entries')
  }
  const map = new Map()
  for (const entry of entries) {
    const unit = convert(entry)
    if (map.has(unit.id)) throw new Error('Duplicate identifier')
    map.set(unit.id, unit)
  }
  return map
}

export function createExpedition(options) {
  const runId = identifier(options?.runId)
  for (const key of Object.keys(options)) {
    if (key !== 'runId' && !Object.hasOwn(defaults, key)) throw new TypeError('Unknown setting')
  }
  const rules = { ...defaults, ...options }
  for (const key of Object.keys(defaults)) {
    if (typeof defaults[key] === 'number') positive(rules[key], key)
  }
  if (rules.durationMs > 3600 * rules.enemyMs) throw new RangeError('Too many enemy turns')
  if (rules.flareCooldownMs < rules.flareMs) throw new RangeError('Flare cooldown shorter than effect')
  const enemies = group(rules.enemies, unit => ({
    id: identifier(unit.id), hp: positive(unit.hp, 'hp'), power: positive(unit.power, 'power')
  }))
  const players = group(rules.roster, id => ({
    id: identifier(id), hp: rules.playerHp, session: 0, online: false,
    lastSeq: 0, readyAt: 0, flareReadyAt: 0, contributed: false, claimed: false
  }))

  let now = 0, nextEnemyAt = rules.enemyMs, status = 'active', flare = null

  function join(playerId) {
    const p = players.get(playerId)
    if (!p || status !== 'active' || p.session === Number.MAX_SAFE_INTEGER) {
      throw new Error('Cannot join this expedition')
    }
    // New transport session. Health, participation and cooldowns belong to the character.
    p.online = true
    p.lastSeq = 0
    return ++p.session
  }

  function leave(playerId, session) {
    const p = players.get(playerId)
    if (!p?.online || session !== p.session) return false
    p.online = false
    return true
  }

  function act(playerId, session, command) {
    if (status !== 'active') return 'closed'
    const p = players.get(playerId)
    if (!p?.online || p.session !== session) return 'stale-session'
    if (!p.hp) return 'down'
    if (!command || typeof command !== 'object' || Array.isArray(command)) return 'invalid'
    const { seq, kind, target } = command
    if (!Number.isSafeInteger(seq) || seq < 1) return 'invalid'
    if (seq <= p.lastSeq) return 'replay'
    if (seq !== p.lastSeq + 1) return 'gap'
    // Consume an in-order attempt even when gameplay refuses it. A delayed copy
    // must never become a valid action merely because the cooldown has ended.
    p.lastSeq = seq
    const keys = kind === 'strike' ? ['seq', 'kind', 'target'] : ['seq', 'kind']
    if (Object.keys(command).length !== keys.length || !keys.every(k => Object.hasOwn(command, k))) {
      return 'invalid'
    }
    if (now < p.readyAt) return 'cooldown'
    if (kind === 'flare') {
      if (flare || now < p.flareReadyAt) return 'cooldown'
      flare = { owner: playerId, until: now + rules.flareMs }
      p.flareReadyAt = now + rules.flareCooldownMs
    } else if (kind === 'strike') {
      const enemy = enemies.get(target)
      if (!enemy?.hp) return 'bad-target'
      enemy.hp = Math.max(0, enemy.hp - rules.strikeDamage - (flare ? rules.flareBonus : 0))
      p.contributed = true
      if (flare) players.get(flare.owner).contributed = true
      if (Array.from(enemies.values()).every(unit => !unit.hp)) status = 'won'
    } else {
      return 'invalid'
    }
    p.readyAt = now + rules.swingMs
    return 'applied'
  }

  function advance(ms) {
    if (!Number.isSafeInteger(ms) || ms < 0) throw new RangeError('Expected elapsed milliseconds')
    if (status !== 'active') return status
    const end = now + Math.min(ms, rules.durationMs - now)
    // A timeout wins ties. All roster members are in the room, even while offline.
    while (nextEnemyAt <= end && nextEnemyAt < rules.durationMs) {
      now = nextEnemyAt
      nextEnemyAt += rules.enemyMs
      let damage = 0
      for (const enemy of enemies.values()) if (enemy.hp) damage += enemy.power
      for (const p of players.values()) p.hp = Math.max(0, p.hp - damage)
      if (Array.from(players.values()).every(p => !p.hp)) {
        status = 'lost'
        break
      }
    }
    if (status === 'active') now = end
    if (flare && now >= flare.until) flare = null
    if (now >= rules.durationMs) status = 'expired'
    return status
  }

  function claim(playerId) {
    const p = players.get(playerId)
    if (status !== 'won' || !p?.contributed || p.claimed) return null
    p.claimed = true
    return Object.freeze({
      id: runId + '/' + playerId, item: 'glass-token', count: rules.prize
    })
  }

  function snapshot() {
    return structuredClone({
      runId, now, status, flare, players: [...players.values()], enemies: [...enemies.values()]
    })
  }
  return Object.freeze({ join, leave, act, advance, claim, snapshot })
}
