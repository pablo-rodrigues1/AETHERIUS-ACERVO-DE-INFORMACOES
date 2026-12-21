import { openQuarry } from './index.js'

const lab = openQuarry()
const order = { kind: 'reserve' }
const first = lab.dispatch('ria','start',0,order)
const second = lab.dispatch('sol','start',0,order)
try {
  lab.dispatch('uma','start',120,order)
} catch (error) {
  if (error.message !== 'NO_FREE_SLOT') throw error
  console.log('uma', error.message)
}
lab.dispatch('sol','stop',400,{kind:'cancel',ticket:second.after.ticket.id})
lab.dispatch('uma','start',400,order)
const take = {kind:'collect',ticket:first.after.ticket.id,revision:0}
const receipt = lab.dispatch('ria','finish',1200,take)
lab.dispatch('ria','trade',1220,{kind:'sell',units:1})
lab.dispatch('ria','fix',1240,{kind:'repair',revision:1,units:1})
const replay = lab.dispatch('ria','finish',1260,take)
const current = lab.view('ria')
console.log(JSON.stringify({
  sameReceipt: receipt === replay,
  stock: current.stock, reserved: current.occupied,
  studioUnits: lab.audit().studioUnits, credits: current.balance,
  condition: current.tool.condition, revision: current.tool.revision
}))
