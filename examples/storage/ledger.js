// Standalone synthetic example. No game runtime or production paths.
import { DatabaseSync } from 'node:sqlite';
import { resolve } from 'node:path';

const APP = 0x41454c42; // AELB
const version = db => db.prepare('PRAGMA user_version').get().user_version;
const appId = db => db.prepare('PRAGMA application_id').get().application_id;
function checkSchema(db) {
  if (version(db) !== 1 || appId(db) !== APP) throw new Error('UNSUPPORTED_DATABASE');
}

function transaction(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const out = fn();
    db.exec('COMMIT');
    return out;
  } catch (error) {
    // Some SQLite errors already roll back the transaction.
    try { db.exec('ROLLBACK'); } catch { /* Preserve the original failure. */ }
    throw error;
  }
}

function initialize(db) {
  transaction(db, () => {
    if (version(db) === 0 && appId(db) === 0 &&
        !db.prepare('SELECT 1 FROM sqlite_schema LIMIT 1').get()) {
      db.exec(`
        CREATE TABLE counters (
          owner TEXT PRIMARY KEY,
          total INTEGER NOT NULL CHECK (total BETWEEN 0 AND 1000000),
          revision INTEGER NOT NULL CHECK (revision BETWEEN 0 AND 9007199254740991)
        ) STRICT;
        CREATE TABLE receipts (
          owner TEXT REFERENCES counters(owner) NOT NULL,
          request TEXT NOT NULL,
          delta INTEGER NOT NULL CHECK (delta BETWEEN -1000 AND 1000 AND delta <> 0),
          revision INTEGER NOT NULL CHECK (revision >= 1),
          total INTEGER NOT NULL CHECK (total BETWEEN 0 AND 1000000),
          PRIMARY KEY (owner, request),
          UNIQUE (owner, revision)
        ) STRICT;
        PRAGMA application_id = ${APP};
        PRAGMA user_version = 1;
      `);
    }
    checkSchema(db);
  });
}

function validKey(value) {
  if (typeof value !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(value)) {
    throw new TypeError('INVALID_KEY');
  }
}

// Paths are trusted operator inputs. Supply a distinct directory for each run.
export function openLedger(path) {
  const db = new DatabaseSync(resolve(path), { enableForeignKeyConstraints: true });
  try {
    db.exec('PRAGMA busy_timeout=0; PRAGMA synchronous=FULL');
    initialize(db);
    const current = db.prepare('SELECT total, revision FROM counters WHERE owner=?');
    const prior = db.prepare('SELECT delta, total, revision FROM receipts WHERE owner=? AND request=?');
    const update = db.prepare(`INSERT INTO counters(owner, total, revision)
      VALUES (?, ?, ?) ON CONFLICT(owner) DO UPDATE SET
      total=excluded.total, revision=excluded.revision`);
    const record = db.prepare('INSERT INTO receipts(owner, request, delta, total, revision) VALUES (?, ?, ?, ?, ?)');
    function read(owner) {
      validKey(owner);
      return { ...(current.get(owner) ?? { total: 0, revision: 0 }) };
    }
    return {
      read,
      apply({ owner, request, delta, expected }) {
        validKey(owner);
        validKey(request);
        if (!Number.isSafeInteger(delta) || delta === 0 || Math.abs(delta) > 1000 ||
            !Number.isSafeInteger(expected) || expected < 0) throw new RangeError('INVALID_NUMBER');
        return transaction(db, () => {
          const old = prior.get(owner, request);
          if (old) {
            if (old.delta !== delta || old.revision - 1 !== expected) throw new Error('REQUEST_CONFLICT');
            return { total: old.total, revision: old.revision, replay: true };
          }
          const state = read(owner);
          if (state.revision !== expected) throw new Error('STALE_REVISION');
          const total = state.total + delta;
          const revision = state.revision + 1;
          if (total < 0 || total > 1000000 || !Number.isSafeInteger(revision)) {
            throw new RangeError('OUT_OF_RANGE');
          }
          update.run(owner, total, revision);
          record.run(owner, request, delta, total, revision);
          return { total, revision, replay: false };
        });
      },
      snapshot(file) {
        const absolute = resolve(file);
        db.prepare('VACUUM INTO ?').run(absolute);
        verifySnapshot(absolute);
      },
      close: () => db.close(),
    };
  } catch (error) {
    db.close();
    throw error;
  }
}

// Only call on a closed, isolated copy produced by this example.
export function verifySnapshot(file) {
  const db = new DatabaseSync(resolve(file), { readOnly: true });
  try {
    checkSchema(db);
    const checks = db.prepare('PRAGMA integrity_check').all();
    if (checks.length !== 1 || checks[0].integrity_check !== 'ok' ||
        db.prepare('PRAGMA foreign_key_check').get()) throw new Error('INTEGRITY_FAILED');
    const mismatch = db.prepare(`
      WITH history AS (
        SELECT owner, revision, total,
               row_number() OVER w AS position,
               sum(delta) OVER w AS running
        FROM receipts WINDOW w AS (PARTITION BY owner ORDER BY revision)
      )
      SELECT 1 FROM history WHERE position <> revision OR total <> running
      UNION ALL
      SELECT 1 FROM counters c WHERE NOT EXISTS (
        SELECT 1 FROM receipts r WHERE r.owner=c.owner AND r.revision=c.revision AND r.total=c.total
      ) OR c.revision <> (SELECT max(revision) FROM receipts r WHERE r.owner=c.owner)
      LIMIT 1
    `).get();
    if (mismatch) throw new Error('HISTORY_MISMATCH');
    return db.prepare('SELECT count(*) AS count FROM receipts').get().count;
  } finally {
    db.close();
  }
}
