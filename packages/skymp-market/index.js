// SPDX-License-Identifier: MIT
import { DatabaseSync } from 'node:sqlite'

const APP = 0x4d4b5431
const MAX = 1_000_000_000
const ID = /^[a-z][a-z0-9_-]{0,47}$/
function key(s) {
  if (typeof s !== 'string' || !ID.test(s)) throw new TypeError('BAD_ID')
  return s
}
function units(n, min = 1, max = MAX) {
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new RangeError('BAD_AMOUNT')
  return n
}
function fields(obj, names) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) ||
      Object.keys(obj).length !== names.length || !names.every(k => Object.hasOwn(obj, k))) {
    throw new TypeError('BAD_SHAPE')
  }
}
function normalize(input) {
  if (input?.kind === 'list') {
    fields(input, ['kind', 'request', 'sku', 'qty', 'unit'])
    return { kind:'list', request:key(input.request), sku:key(input.sku),
      qty:units(input.qty,1,10000), unit:units(input.unit,1,100000) }
  }
  const buy = input?.kind === 'buy'
  if (!buy && input?.kind !== 'cancel') throw new TypeError('BAD_ACTION')
  fields(input, ['kind','request','listing','revision', ...(buy ? ['qty'] : [])])
  if (typeof input.listing !== 'string' || input.listing.split('/').length !== 2) throw new TypeError('BAD_LISTING')
  input.listing.split('/').forEach(key)
  return { kind:input.kind, request:key(input.request), listing:input.listing,
    revision:units(input.revision,1,10001), ...(buy ? {qty:units(input.qty,1,10000)} : {}) }
}

// One local file, one schema. Accounts are seeded only when the database is empty.
export function openMarket(file, seed) {
  if (typeof file !== 'string' || !file.trim()) throw new TypeError('BAD_PATH')
  if (seed !== undefined && (!Array.isArray(seed) || seed.length === 0)) throw new TypeError('BAD_SEED')
  const db = new DatabaseSync(file,{enableForeignKeyConstraints:true})
  function atomic(fn) {
    db.exec('BEGIN IMMEDIATE')
    try {
      const result = fn()
      db.exec('COMMIT')
      return result
    } catch (error) {
      try { db.exec('ROLLBACK') } catch { /* SQLite may already have rolled back. */ }
      throw error
    }
  }
  const one = (sql,...args) => db.prepare(sql).get(...args)
  const many = (sql,...args) => db.prepare(sql).all(...args).map(row => ({...row}))
  const exec = (sql,...args) => db.prepare(sql).run(...args)
  try {
    db.exec('PRAGMA busy_timeout=0; PRAGMA synchronous=FULL;')
    atomic(() => {
      const app = one('PRAGMA application_id').application_id
      const version = one('PRAGMA user_version').user_version
      if (app === APP && version === 1) {
        if (seed !== undefined) throw new Error('ALREADY_SEEDED')
        return
      }
      if (app || version || one('SELECT 1 FROM sqlite_schema LIMIT 1')) throw new Error('FOREIGN_DATABASE')
      if (!seed) throw new Error('MISSING_SEED')
      db.exec(`
        CREATE TABLE wallets (
          actor TEXT PRIMARY KEY,
          credits INTEGER NOT NULL CHECK(credits BETWEEN 0 AND 1000000000),
          capacity INTEGER NOT NULL CHECK(capacity BETWEEN 1 AND 1000000)
        ) STRICT;
        CREATE TABLE goods (
          actor TEXT REFERENCES wallets NOT NULL, sku TEXT NOT NULL,
          qty INTEGER NOT NULL CHECK(qty BETWEEN 0 AND 1000000), PRIMARY KEY(actor,sku)
        ) STRICT;
        CREATE TABLE lots (
          id TEXT PRIMARY KEY, seller TEXT REFERENCES wallets NOT NULL, sku TEXT NOT NULL,
          unit INTEGER NOT NULL CHECK(unit BETWEEN 1 AND 100000),
          remaining INTEGER NOT NULL CHECK(remaining BETWEEN 0 AND 10000),
          revision INTEGER NOT NULL CHECK(revision BETWEEN 1 AND 10001),
          state TEXT NOT NULL CHECK(state IN ('open','sold','cancelled')),
          CHECK((state = 'open' AND remaining > 0) OR (state <> 'open' AND remaining = 0))
        ) STRICT;
        CREATE INDEX by_seller ON lots(seller,sku) WHERE state = 'open';
        CREATE TABLE receipts (
          actor TEXT REFERENCES wallets NOT NULL, request TEXT NOT NULL,
          command TEXT NOT NULL, result TEXT NOT NULL, PRIMARY KEY(actor,request)
        ) STRICT;
        CREATE TABLE outbox (
          id INTEGER PRIMARY KEY,
          actor TEXT NOT NULL, request TEXT NOT NULL, sent INTEGER NOT NULL DEFAULT 0 CHECK(sent IN (0,1)),
          UNIQUE(actor,request), FOREIGN KEY(actor,request) REFERENCES receipts(actor,request)
        ) STRICT;
        CREATE INDEX outstanding ON outbox(id) WHERE sent = 0;
        PRAGMA application_id = ${APP};
        PRAGMA user_version = 1;
      `)
      for (const user of seed) {
        fields(user,['actor','credits','capacity','goods'])
        const {actor,credits,capacity,goods} = user
        if (!Array.isArray(goods)) throw new TypeError('BAD_GOODS')
        exec('INSERT INTO wallets VALUES(?,?,?)',key(actor),units(credits,0),units(capacity,1,1000000))
        let total = 0
        for (const row of goods) {
          fields(row,['sku','qty'])
          total += units(row.qty,1,capacity)
          if (total > capacity) throw new Error('FULL')
          exec('INSERT INTO goods VALUES(?,?,?)',actor,key(row.sku),row.qty)
        }
      }
    })
  } catch (e) { db.close(); throw e }

  function account(actor) {
    const wallet = one('SELECT * FROM wallets WHERE actor=?',key(actor))
    if (!wallet) throw new Error('UNKNOWN_ACTOR')
    return wallet
  }
  function read(actor) {
    // A single statement keeps both credits and reserved quantities on one snapshot.
    const rows = many(`SELECT w.*,g.sku,g.qty, COALESCE((
        SELECT sum(remaining) FROM lots WHERE seller=w.actor AND sku=g.sku AND state='open'
      ),0) AS reserved FROM wallets w LEFT JOIN goods g ON g.actor=w.actor
      WHERE w.actor=? ORDER BY g.sku`,key(actor))
    if (!rows.length) throw new Error('UNKNOWN_ACTOR')
    const { credits, capacity } = rows[0]
    return {actor,credits,capacity,goods:rows.filter(g=>g.qty>0).map(({sku,qty,reserved})=>({sku,qty,reserved}))}
  }
  function settle(actor, cmd) {
    const wallet = account(actor)
    if (cmd.kind === 'list') {
      const stack = read(actor).goods.find(g=>g.sku===cmd.sku)
      if (!stack || stack.qty-stack.reserved<cmd.qty) throw new Error('STOCK')
      const listing = actor+'/'+cmd.request
      exec("INSERT INTO lots VALUES(?,?,?,?,?,1,'open')",listing,actor,cmd.sku,cmd.unit,cmd.qty)
      return { listing, revision:1, remaining:cmd.qty, state:'open', total:0 }
    }
    const lot = one('SELECT * FROM lots WHERE id=?',cmd.listing)
    if (!lot) throw new Error('NOT_FOUND')
    if (lot.revision !== cmd.revision) throw new Error('STALE')
    if (lot.state !== 'open') throw new Error('CLOSED')
    let total = 0, remaining = 0, state = 'cancelled'
    if (cmd.kind === 'cancel') {
      if (actor !== lot.seller) throw new Error('NOT_SELLER')
    } else {
      if (actor === lot.seller) throw new Error('SELF_BUY')
      if (cmd.qty > lot.remaining) throw new Error('STOCK')
      total = lot.unit * cmd.qty
      if (wallet.credits < total) throw new Error('FUNDS')
      if (account(lot.seller).credits > MAX - total) throw new Error('BALANCE_LIMIT')
      const used = one('SELECT coalesce(sum(qty),0) AS used FROM goods WHERE actor=?',actor).used
      if (wallet.capacity-used < cmd.qty) throw new Error('FULL')
      exec('UPDATE wallets SET credits=credits-? WHERE actor=?',total,actor)
      exec('UPDATE wallets SET credits=credits+? WHERE actor=?',total,lot.seller)
      const moved = exec('UPDATE goods SET qty=qty-? WHERE actor=? AND sku=? AND qty>=?',
        cmd.qty,lot.seller,lot.sku,cmd.qty)
      if (moved.changes !== 1) throw new Error('INCONSISTENT_STOCK')
      exec(`INSERT INTO goods VALUES(?,?,?) ON CONFLICT(actor,sku)
          DO UPDATE SET qty=goods.qty+excluded.qty`,actor,lot.sku,cmd.qty)
      remaining = lot.remaining-cmd.qty
      state = remaining ? 'open' : 'sold'
    }
    exec('UPDATE lots SET state=?,remaining=?,revision=revision+1 WHERE id=?',state,remaining,lot.id)
    return {listing:lot.id, revision:lot.revision+1, remaining, state, total}
  }
  function execute(actor,input) {
    key(actor)
    const cmd = normalize(input)
    const payload = JSON.stringify(cmd)
    return atomic(() => {
      const old = one('SELECT * FROM receipts WHERE actor=? AND request=?',actor,cmd.request)
      if (old) {
        if (old.command !== payload) throw new Error('REQUEST_CONFLICT')
        return {...JSON.parse(old.result), replay:true}
      }
      const result = settle(actor,cmd)
      exec('INSERT INTO receipts VALUES(?,?,?,?)',actor,cmd.request,payload,JSON.stringify(result))
      exec('INSERT INTO outbox(actor,request) VALUES(?,?)',actor,cmd.request)
      return {...result,replay:false}
    })
  }
  function pending(limit=50) {
    return many(`SELECT o.id,r.result FROM outbox o JOIN receipts r USING(actor,request)
      WHERE o.sent=0 ORDER BY o.id LIMIT ?`,units(limit,1,200)).map(row=>({id:row.id,...JSON.parse(row.result)}))
  }
  return Object.freeze({
    read, execute, pending,
    listings: () => many("SELECT id,sku,unit,remaining,revision FROM lots WHERE state='open' ORDER BY id"),
    acknowledge: id => exec('UPDATE outbox SET sent=1 WHERE id=? AND sent=0',units(id,1,Number.MAX_SAFE_INTEGER)).changes === 1,
    close: () => db.close()
  })
}
