import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { DatabaseSync } from 'node:sqlite';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { constants, copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { openLedger, verifySnapshot } from './ledger.js';

const cmd = { owner: 'room', request: 'one', delta: 7, expected: 0 };
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'ledger-test-'));
  const file = name => join(dir, name + '.sqlite');
  const handles = new Set();
  t.after(() => {
    for (const h of handles) h.close();
    rmSync(dir, { recursive: true, force: true });
  });
  return {
    file,
    ledger(name = 'live') {
      const h = openLedger(file(name));
      handles.add(h);
      return h;
    },
    sql(statement, name = 'live') {
      const db = new DatabaseSync(file(name));
      try { db.exec(statement); } finally { db.close(); }
    },
    close(h) { h.close(); handles.delete(h); },
  };
}

test('a retry after restart returns its historical receipt and keeps newer state', t => {
  const f = fixture(t);
  const a = f.ledger();
  assert.deepEqual(a.apply(cmd), { total: 7, revision: 1, replay: false });
  a.apply({ ...cmd, request: 'two', delta: -2, expected: 1 });
  f.close(a);
  const b = f.ledger();
  assert.deepEqual(b.apply(cmd), { total: 7, revision: 1, replay: true });
  assert.deepEqual(b.read(cmd.owner), { total: 5, revision: 2 });
});

test('request keys are scoped to owner and bound to original input', t => {
  const db = fixture(t).ledger();
  db.apply(cmd);
  for (const change of [{ delta: 8 }, { expected: 1 }]) {
    assert.throws(() => db.apply({ ...cmd, ...change }), /REQUEST_CONFLICT/);
  }
  assert.equal(db.apply({ ...cmd, owner: 'other' }).replay, false);
  assert.equal(db.read(cmd.owner).revision, 1);
});

test('validation and balance failures leave an empty counter', t => {
  const db = fixture(t).ledger();
  for (const delta of [0, -1001, 1001, Infinity, NaN, 0.5, '7']) {
    assert.throws(() => db.apply({ ...cmd, delta }), /INVALID_NUMBER/);
  }
  for (const owner of ['x\ny', '', 'b'.repeat(65), 7]) {
    assert.throws(() => db.apply({ ...cmd, owner }), /INVALID_KEY/);
  }
  assert.throws(() => db.apply({ ...cmd, delta: -1 }), /OUT_OF_RANGE/);
  assert.deepEqual(db.read(cmd.owner), { total: 0, revision: 0 });
});

test('a receipt failure rolls back the counter written earlier', t => {
  const f = fixture(t);
  const db = f.ledger();
  f.sql(`CREATE TRIGGER stop BEFORE INSERT ON receipts
    BEGIN SELECT RAISE(ABORT,'test interruption'); END;`);
  assert.throws(() => db.apply(cmd), /test interruption/);
  assert.equal(db.read(cmd.owner).total, 0);
  f.sql('DROP TRIGGER stop');
  assert.equal(db.apply(cmd).replay, false);
});

test('two writers cannot spend the same revision', t => {
  const f = fixture(t);
  const a = f.ledger();
  const b = f.ledger();
  a.apply(cmd);
  assert.throws(() => b.apply({ ...cmd, request: 'two' }), /STALE_REVISION/);
  assert.equal(b.read(cmd.owner).total, 7);
});

test('a contested write fails fast and can be retried after lock release', t => {
  const f = fixture(t);
  const a = f.ledger();
  const other = new DatabaseSync(f.file('live'));
  try {
    other.exec('BEGIN IMMEDIATE');
    assert.throws(() => a.apply(cmd), e => e.errcode === 5);
    other.exec('ROLLBACK');
  } finally { other.close(); }
  assert.equal(a.apply(cmd).replay, false);
});

test('restore a separate snapshot, retry the first request and keep both files independent', t => {
  const f = fixture(t);
  const a = f.ledger();
  a.apply(cmd);
  a.snapshot(f.file('saved'));
  a.apply({ ...cmd, request: 'two', delta: -1, expected: 1 });
  assert.throws(() => a.snapshot(f.file('saved')));
  copyFileSync(f.file('saved'), f.file('restored'), constants.COPYFILE_EXCL);
  assert.equal(verifySnapshot(f.file('restored')), 1);
  const b = f.ledger('restored');
  assert.equal(b.apply(cmd).replay, true);
  assert.equal(b.read(cmd.owner).total, 7);
  assert.equal(a.read(cmd.owner).total, 6);
});

test('verification rejects damaged files and a consistent schema with wrong totals', t => {
  const f = fixture(t);
  const a = f.ledger();
  a.apply(cmd);
  a.snapshot(f.file('saved'));
  f.sql('UPDATE counters SET total=6', 'saved');
  assert.throws(() => verifySnapshot(f.file('saved')), /HISTORY_MISMATCH/);
  writeFileSync(f.file('broken'), 'partial snapshot');
  assert.throws(() => verifySnapshot(f.file('broken')));
});

test('refuse foreign and future schemas', t => {
  const f = fixture(t);
  f.sql('CREATE TABLE other(x TEXT)');
  assert.throws(() => f.ledger(), /UNSUPPORTED_DATABASE/);
  f.sql('PRAGMA user_version=99', 'future');
  assert.throws(() => f.ledger('future'), /UNSUPPORTED_DATABASE/);
});
