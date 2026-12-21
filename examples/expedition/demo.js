import { createExpedition } from './index.js'
import { timeline } from '../../packages/skymp-test-kit/index.js'

const run = createExpedition({ runId: 'marsh-1', roster: ['mira', 'noa'] })
const clock = timeline()
const mira = run.join('mira')
const oldNoa = run.join('noa')
const hit = (seq, target) => ({ seq, kind: 'strike', target })
const moth = 'reed-moth'
const crane = 'brass-crane'

function advance(ms) {
  for (const { at, body } of clock.advance(ms)) {
    run.advance(at - run.snapshot().now)
    console.log(at, 'ms', 'delayed copy', run.act(...body))
  }
  run.advance(clock.now - run.snapshot().now)
}

console.log('mira', run.act('mira', mira, { seq: 1, kind: 'flare' }))
clock.send(['noa', oldNoa, hit(1, moth)], [0, 100, 900])
advance(0)
advance(240)
run.leave('noa', oldNoa)
advance(260)
console.log('mira', run.act('mira', mira, hit(2, moth)))
advance(320)
const noa = run.join('noa')
console.log('noa HP after returning', run.snapshot().players[1].hp)
advance(80)
console.log('noa', run.act('noa', noa, hit(1, crane)))
advance(100)
console.log('mira', run.act('mira', mira, hit(3, crane)))
console.log('outcome', run.snapshot().status)
console.log('receipts', run.claim('mira'), run.claim('noa'))
console.log('second claim', run.claim('noa'))
