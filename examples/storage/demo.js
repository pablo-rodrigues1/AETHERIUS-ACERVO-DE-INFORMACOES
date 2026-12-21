import { strict as assert } from 'node:assert';
import { copyFileSync, constants, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openLedger, verifySnapshot } from './ledger.js';

const dir = mkdtempSync(join(tmpdir(), 'ledger-drill-'));
const original = join(dir, 'live.sqlite');
const image = join(dir, 'backup.sqlite');
const recovery = join(dir, 'restored.sqlite');
const cmd = { owner: 'demo', request: 'a', delta: 7, expected: 0 };
try {
  const live = openLedger(original);
  try {
    live.apply(cmd);
    live.snapshot(image);
    assert.equal(live.apply({ ...cmd, request: 'b', delta: -2, expected: 1 }).total, 5);
  } finally {
    live.close();
  }
  copyFileSync(image, recovery, constants.COPYFILE_EXCL);
  assert.equal(verifySnapshot(recovery), 1);
  const restored = openLedger(recovery);
  try {
    const state = restored.read(cmd.owner);
    assert.deepEqual(state, { total: 7, revision: 1 });
    const retry = restored.apply(cmd);
    assert.equal(retry.replay, true);
    assert.deepEqual(restored.read(cmd.owner), state);
    console.log(JSON.stringify({ liveTotal: 5, restored: state, replay: retry.replay }));
  } finally {
    restored.close();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
