// SPDX-License-Identifier: MIT
// Only these reviewed commands can run. Each lab gets a separate Node process.
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const programs = new Map([
  ['welcome', ['templates/skymp-server-starter/demo.cjs']],
  ['patrol', ['templates/skymp-patrol/demo.cjs']],
  ['workshop', ['examples/workshop/demo.js']],
  ['quarry', ['examples/quarry/demo.js']],
  ['harbor', ['examples/harbor/demo.js']],
  ['apothecary', ['examples/apothecary/demo.js']],
  ['expedition', ['examples/expedition/demo.js']],
  ['ruins', ['examples/ruins/demo.js']],
  ['commons', ['examples/commons/demo.js']],
  ['post-office', ['examples/post-office/demo.js']],
  ['caravan', ['examples/caravan/demo.js']],
  ['operations', ['examples/operations/index.js']],
  ['storage', ['examples/storage/demo.js']],
  ['hud', ['--test', 'examples/hud/hud.test.js']]
])
const requested=process.argv.slice(2)
if (requested.length===1 && requested[0]==='--list') {
  for (const [name,args] of programs) console.log(name, '→ node', ...args)
} else if (requested.some(key=>!programs.has(key))) {
  console.error('Unknown lab / Laboratório desconhecido. npm run labs -- --list')
  process.exitCode=2
} else {
  const env={...process.env}
  delete env.NODE_TEST_CONTEXT
  for (const name of requested.length ? new Set(requested) : programs.keys()) {
    console.log('\n['+name+']')
    const result=spawnSync(process.execPath,programs.get(name),{
      cwd:root, stdio:'inherit',timeout:30000,env
    })
    if (result.status!==0) {
      console.error(name, result.error?.message ?? result.signal ?? result.status)
      process.exitCode=1
      break
    }
  }
}
