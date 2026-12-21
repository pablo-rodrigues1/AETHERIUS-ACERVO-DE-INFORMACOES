import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { timeline } from '../packages/skymp-test-kit/index.js'
import { openSnapshots } from '../packages/skymp-persistence/index.js'
import { openWorkshop, craft } from '../examples/workshop/workshop.js'
import { countItem } from '../packages/skymp-inventory/index.js'
import { balanceOf } from '../packages/skymp-economy/index.js'

test('lost reply, delayed duplicate and restart only consume one fee', t => {
  const dir = mkdtempSync(join(tmpdir(),'workshop-'))
  t.after(()=>rmSync(dir, {force:true,recursive:true}))
  const messages = timeline()
  messages.send({id:'q1',recipe:'paper-kite',revision:0,count:1},[50,5])
  for (const {body} of messages.advance(50)) {
    const store = openSnapshots(dir)
    const row = store.read('actor')
    const before = row?.data ?? openWorkshop()
    const after = craft(before,body)
    if (after !== before) assert.ok(store.write('actor',row?.version ?? 0,after).ok)
  }
  const {version,data} = openSnapshots(dir).read('actor')
  assert.equal(version,1)
  assert.equal(countItem(data.inventory,'kite'),1)
  assert.equal(balanceOf(data.ledger,'visitor'),7)
  assert.equal(data.xp,8)
})
