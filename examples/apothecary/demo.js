import { openLab, tick, issue, inspect } from './index.js'

let state = openLab()
function log() {
  const {now,seq,active,suppressed,sight} = inspect(state)
  console.log(JSON.stringify({now,seq,active,suppressed,sight:sight.value}))
}
function use(item) {
  for (const kind of ['brew','drink']) state = issue(state,{kind,item,seq:state.seq+1})
  log()
}
log()
use('amber')
state = tick(state,1000)
use('prism')
state = tick(state,3000)
log()
use('rinse')
state = tick(state,8000)
log()
