// SPDX-License-Identifier: MIT
import { evaluateAttribute } from '../../packages/skymp-attributes/index.js'
import { createEffects, selectEffects, applyEffect, dispel, advanceTo } from '../../packages/skymp-effects/index.js'
import { compileBook, planCraft } from '../../packages/skymp-crafting/index.js'
import { createInventory, exchange } from '../../packages/skymp-inventory/index.js'

const unit = (item,quantity=1) => ({item,quantity})
const recipes = compileBook([
  {id:'amber',take:[unit('reed',2),unit('dew')],give:[unit('amber')],fee:0,xp:0,maxBatch:1},
  {id:'prism',take:[unit('reed'),unit('flake')],give:[unit('prism')],fee:0,xp:0,maxBatch:1},
  {id:'rinse',take:[unit('dew',2)],give:[unit('rinse')],fee:0,xp:0,maxBatch:1}
])
const catalog = new Map([
  ['amber',{grant:{id:'amber',source:'brew',group:'lens',priority:1,durationMs:8000},flat:12}],
  ['prism',{grant:{id:'prism',source:'brew',group:'lens',priority:3,durationMs:2000},flat:24}],
  ['fog',{grant:{id:'fog',source:'quarry',group:'haze',priority:1,durationMs:15000},bps:-2500}]
])
const bounds = {base:60,min:0,max:90}

// A trusted world event placed one actor in a foggy quarry before the session.
export function openLab() {
  const blank = createEffects([{group:'lens',slots:1},{group:'haze',slots:1}])
  return Object.freeze({
    seq:0, last:null, effects:applyEffect(blank,catalog.get('fog').grant),
    bag:createInventory(15,[unit('reed',5),unit('dew',5),unit('flake')])
  })
}

// Advance from the server's clock independently of client commands.
export function tick(state, now) {
  return Object.freeze({...state,effects:advanceTo(state.effects,now)})
}

export function issue(state, command) {
  if (!command || typeof command !== 'object' || Array.isArray(command) ||
      Object.keys(command).sort().join(',') !== 'item,kind,seq' ||
      !['kind','item','seq'].every(k=>Object.hasOwn(command,k))) throw new TypeError('BAD_REQUEST')
  const {kind,item,seq} = command
  if (!Number.isSafeInteger(seq) || seq < 1 ||
      !['brew','drink'].includes(kind) || !recipes.ids.includes(item)) throw new TypeError('BAD_REQUEST')
  if (seq === state.seq) {
    if (kind !== state.last.kind || item !== state.last.item) throw new Error('REQUEST_CONFLICT')
    return state
  }
  if (seq !== state.seq + 1) throw new Error('EXPECTED_NEXT_SEQUENCE')
  let {bag,effects} = state
  if (kind === 'brew') {
    bag = exchange(bag,planCraft(recipes,item))
  } else {
    if (item === 'rinse') {
      const clean = dispel(effects,{group:'haze',source:'quarry'})
      if (clean.rows.length === effects.rows.length) throw new Error('NO_MATCHING_HAZE')
      effects = clean
    } else {
      effects = applyEffect(effects,catalog.get(item).grant)
    }
    // No mutation has been committed if the debit fails.
    bag = exchange(bag,{take:[unit(item)]})
  }
  return Object.freeze({bag,effects,seq,last:Object.freeze({kind,item})})
}

export function inspect(state) {
  const {active,suppressed} = selectEffects(state.effects)
  const terms = active.map(({id})=>{
    const { grant, ...modifier } = catalog.get(id)
    return {id,...modifier}
  })
  return {
    seq:state.seq, now:state.effects.now,
    active:active.map(r=>r.id), suppressed:suppressed.map(r=>r.id),
    sight:evaluateAttribute(bounds,terms)
  }
}

// Only the owner should receive this minimal projection.
export function ownerView(state) {
  const {seq,now,active,sight} = inspect(state)
  return {seq,now,active,sight:sight.value}
}
