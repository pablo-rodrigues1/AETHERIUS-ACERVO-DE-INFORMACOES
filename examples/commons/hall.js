// SPDX-License-Identifier: MIT
import { createGuild, updateGuild, roleOf } from '../../packages/skymp-guilds/index.js'
import { createTenancy, updateTenancy, canUse } from '../../packages/skymp-tenancy/index.js'

const halls = new WeakSet()
function seal(guild, tenancy, revision, now) {
  if (guild.leader !== tenancy.owner) throw new Error('CUSTODIAN_MISMATCH')
  const hall = Object.freeze({ guild, tenancy, revision, now })
  halls.add(hall)
  return hall
}

export function openHall({ guild, house, founder, fund }) {
  return seal(createGuild(guild, founder, fund), createTenancy(house, founder), 0, 0)
}

function guard(hall, now) {
  if (!halls.has(hall)) throw new TypeError('BAD_HALL')
  if (!Number.isSafeInteger(now) || now < hall.now) throw new RangeError('BAD_CLOCK')
}

export function allowed(hall, actor, action, now) {
  guard(hall, now)
  // A key and current membership are both necessary.
  return roleOf(hall.guild, actor) !== null && canUse(hall.tenancy, actor, action, now)
}

// actor and now are resolved by the host. The client sees a single hall revision.
export function dispatch(hall, actor, now, expected, command) {
  guard(hall, now)
  if (expected !== hall.revision) throw new Error('STALE_HALL')
  if (expected === Number.MAX_SAFE_INTEGER) throw new RangeError('REVISION_LIMIT')
  if (!command || typeof command !== 'object' || Array.isArray(command)) throw new TypeError('BAD_COMMAND')
  let { guild, tenancy } = hall
  const { kind } = command
  if (kind === 'transfer') throw new Error('USE_HANDOVER')
  if (kind === 'grant' || kind === 'revoke') {
    if (!roleOf(guild, command.holder)) throw new Error('MEMBERS_ONLY')
    tenancy = updateTenancy(tenancy, actor, tenancy.revision, now, command)
  } else {
    guild = updateGuild(guild, actor, guild.revision, command)
    if (kind === 'handover') {
      tenancy = updateTenancy(tenancy, actor, tenancy.revision, now, {
        kind: 'transfer', holder: guild.leader
      })
    }
    if (kind === 'dismiss' && canUse(tenancy, command.target, 'visit', now)) {
      tenancy = updateTenancy(tenancy, actor, tenancy.revision, now, {
        kind: 'revoke', holder: command.target
      })
    }
  }
  return seal(guild, tenancy, expected + 1, now)
}

export function replay(seed, entries) {
  return entries.reduce((hall, entry) =>
    dispatch(hall, entry.actor, entry.now, entry.expected, entry.command), openHall(seed))
}
