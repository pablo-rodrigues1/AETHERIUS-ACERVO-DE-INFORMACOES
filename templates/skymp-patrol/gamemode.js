// SPDX-License-Identifier: MIT
'use strict'

// Fictional area for the offline exercise. Replace it on a disposable server.
const example = {
  id: 'estuary-1', cell: 'lab:estuary', radius: 8,
  points: [[0,0,0], [80,0,0], [80,60,24]]
}

// The client asks for a server-side observation. No positions or stage numbers travel up.
const observe = `
  let frames = 0, sent = 0, last;
  const tick = () => {
    const time = Date.now();
    if ((last === undefined || time - last >= 1000) && ctx.getMyFormIdInServerFormat()) {
      ctx.sendEvent();
      last = time;
      sent++;
    }
    if (++frames < 3600 && sent < 60) ctx.sp.once("update", tick);
  };
  ctx.sp.once("update", tick);
`
const display = `
  const v = ctx.value;
  if (v && ctx.state && typeof v.route === "string" && /^[a-z][a-z0-9-]{0,31}$/.test(v.route) &&
      Number.isInteger(v.step) && Number.isInteger(v.total) &&
      v.step >= 1 && v.step <= v.total && v.total <= 32) {
    const line = "[patrol] " + v.route + " " + v.step + "/" + v.total;
    if (ctx.state.lastPatrol !== line) {
      ctx.sp.printConsole(line);
      ctx.state.lastPatrol = line;
    }
  }
`

function vector(v) {
  return Array.isArray(v) && v.length === 3 && [0,1,2].every(i => Number.isFinite(v[i]))
}
function distance(a,b) {
  return Math.hypot(a[0]-b[0], a[1]-b[1], a[2]-b[2])
}
function compile(route) {
  const { id, cell, radius, points } = route
  if (typeof id !== 'string' || !/^[a-z][a-z0-9-]{0,31}$/.test(id) ||
      typeof cell !== 'string' || !cell.trim() || !Number.isFinite(radius) || radius <= 0 ||
      !Array.isArray(points) || points.length < 2 || points.length > 32) throw new RangeError('route')
  const copy = []
  for (const point of points) {
    if (!vector(point)) throw new TypeError('point')
    if (copy.some(p => distance(p,point) <= 2*radius)) throw new RangeError('overlap')
    copy.push([...point])
  }
  return { id, cell, radius, points:copy }
}
function install(mp, route=example) {
  for (const method of ['get','set','makeProperty','makeEventSource']) {
    if (typeof mp?.[method] !== 'function') throw new TypeError('Missing mp.'+method)
  }
  const { id, cell, radius, points } = compile(route)
  const total = points.length
  const key = 'labPatrol'
  mp.makeProperty(key, {
    isVisibleByOwner:true, isVisibleByNeighbors:false,
    updateOwner:display, updateNeighbor:''
  })

  function sample(actor, ...args) {
    if (!Number.isInteger(actor) || actor < 1 || actor > 0xffffffff || args.length) return 'rejected'
    try {
      if (mp.get(actor,'type') !== 'MpActor' || mp.get(actor,'isOnline') !== true ||
          mp.get(actor,'isDead') !== false) return 'inactive'
      const old = mp.get(actor,key)
      if (old != null && (old.route !== id || old.total !== total ||
          !Number.isInteger(old.step) || old.step < 1 || old.step > total ||
          Object.keys(old).length !== 3)) return 'conflict'
      const step = old?.step ?? 0
      if (step === total) return 'complete'
      const loc = mp.get(actor,'locationalData')
      if (typeof loc?.cellOrWorldDesc !== 'string' || !vector(loc.pos)) return 'bad-location'
      if (loc.cellOrWorldDesc !== cell || distance(loc.pos,points[step]) > radius) return 'outside'
      mp.set(actor,key,{route:id, step:step+1, total})
      return step+1 === total ? 'finished' : 'advanced'
    } catch {
      // A host write might have taken effect. A later observation reads it back first.
      return 'unavailable'
    }
  }
  mp._labPatrol = (actor,...payload) => ['advanced','finished','complete'].includes(sample(actor,...payload))
  mp.makeEventSource('_labPatrol', observe)
  return sample
}

module.exports = { install }
if (globalThis.mp) {
  install(globalThis.mp)
  console.log('[lab] labPatrol registered')
}
