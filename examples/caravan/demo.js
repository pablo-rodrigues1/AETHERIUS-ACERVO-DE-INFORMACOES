import { createCaravan } from './caravan.js'

const lab = createCaravan()
lab.dispatch({type:'connect',actor:'mira',region:'bay'})
const [first] = lab.dispatch({type:'summon',session:1,generation:0})
lab.send(first, [0, 80], [0]) // acknowledgement now and another spawn in the old scene later
lab.advance(0)
console.log('Bay at start', lab.visible('bay', 30))

const [remove, next] = lab.dispatch({type:'travel',session:1,generation:1,region:'ridge'})
lab.send(remove, [])          // the old worker misses removal
lab.send(next, [2], [])       // the new worker spawns but its reply gets lost
lab.advance(10)
console.log('While pending', lab.residents, lab.visible('ridge', 200))
const [retry] = lab.dispatch({type:'retry'})
lab.send(retry, [0], [1, 2]) // duplicate acknowledgement
lab.advance(3)
lab.reconcile()
console.log('After inventory', lab.residents)
lab.advance(67)
console.log('After late spawn', lab.residents, lab.log.at(-1))
console.log('Near', lab.visible('ridge', 220), 'far', lab.visible('ridge', 221))
lab.advance(1920)
console.log('At expiry', lab.stable.status, lab.residents)
