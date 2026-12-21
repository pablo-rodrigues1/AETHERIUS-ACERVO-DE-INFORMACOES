'use strict'
const {install} = require('./gamemode.js')

function host() {
  const rows = new Map()
  const mp = {
    writes: 0,
    makeProperty(key, policy) { mp.policy = policy },
    makeEventSource(key, code) { mp.code = code },
    get(actor, key) { return rows.get(actor)?.[key] },
    set(actor, key, value) { rows.get(actor)[key] = value; mp.writes++ },
    move(actor, pos, cell='lab:estuary') {
      rows.set(actor, {
        ...rows.get(actor), type:'MpActor', isOnline:true, isDead:false,
        locationalData:{cellOrWorldDesc:cell,pos}
      })
    }
  }
  return mp
}
module.exports = { host }

if (require.main === module) {
  const mp = host()
  const sample = install(mp)
  function visit(pos,cell) {
    mp.move(7,pos,cell)
    return sample(7)
  }
  const results = [visit([0,0,0],'lab:other'), visit([0,0,0]), visit([80,60,24])]
  mp.set(7,'isOnline',false)
  results.push(sample(7),visit([80,0,0]),visit([80,60,24]),sample(7))
  console.log(JSON.stringify({results,progress:mp.get(7,'labPatrol')}))
}
