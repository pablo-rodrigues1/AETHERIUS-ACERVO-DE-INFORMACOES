// This consumer owns a second, disposable SQLite file for the demo.
import { DatabaseSync } from 'node:sqlite'

export function openBoard(file) {
  const db = new DatabaseSync(file)
  try {
    db.exec(`CREATE TABLE IF NOT EXISTS consumed (event INTEGER PRIMARY KEY) STRICT;
      CREATE TABLE IF NOT EXISTS totals (listing TEXT PRIMARY KEY,
        revision INTEGER NOT NULL, remaining INTEGER NOT NULL, revenue INTEGER NOT NULL) STRICT;`)
    const seen=db.prepare('INSERT INTO consumed(event) VALUES(?) ON CONFLICT(event) DO NOTHING')
    const apply=db.prepare(`INSERT INTO totals VALUES(?,?,?,?) ON CONFLICT(listing) DO UPDATE SET
      revenue = totals.revenue + excluded.revenue,
      remaining = CASE WHEN excluded.revision > totals.revision THEN excluded.remaining ELSE totals.remaining END,
      revision = max(totals.revision,excluded.revision)`)
    return {
      accept(event) {
        // Internal events only, read from a single outbox. The UI never calls this function.
        db.exec('BEGIN IMMEDIATE')
        try {
          const fresh = seen.run(event.id).changes===1
          if (fresh) apply.run(event.listing,event.revision,event.remaining,event.total)
          db.exec('COMMIT')
          return fresh
        } catch(error) {
          try {db.exec('ROLLBACK')} catch { /* Preserve the original error. */ }
          throw error
        }
      },
      rows:()=>db.prepare('SELECT * FROM totals ORDER BY listing').all().map(row=>({...row})),
      close:()=>db.close()
    }
  } catch(error) { db.close(); throw error }
}

export function relay(market, board, limit=50) {
  const batch=market.pending(limit)
  let fresh=0
  for(const event of batch) {
    if(board.accept(event)) fresh++
    market.acknowledge(event.id)
  }
  return { fresh, repeated:batch.length-fresh }
}
