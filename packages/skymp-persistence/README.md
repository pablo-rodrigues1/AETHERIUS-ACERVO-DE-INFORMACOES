# Versioned JSON snapshots

[Português](README.pt-BR.md) · [API](index.d.ts) · [MIT](LICENSE)

Use for small, infrequent local checkpoints, for instance editor state or test scenarios. From this package folder use Node 22.14+ and run `node --test`. Save the snippet in `try.mjs` here and run `node try.mjs`.

```js
import { openSnapshots } from './index.js'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const path = mkdtempSync(join(tmpdir(), 'lab-'))
try {
  const store = openSnapshots(path)
  console.log(store.write('gate', 0, { open: false })) // { ok: true, version: 1 }
  console.log(store.write('gate', 0, { open: true }))  // { ok: false, actual: 1 }
  console.log(store.read('gate').data.open)           // false
} finally {
  rmSync(path, { recursive: true, force: true })
}
```

## Contract

`openSnapshots(directory, { maxBytes: 262144 })` opens a **trusted, private local directory**. A key is 1–64 lower-case ASCII letters, digits, underscores or hyphens, starting with a letter or digit. Map server identities to keys on the server. `read(key)` returns `null` for an absent file and `{schema:1, version, data}` otherwise. Invalid UTF-8, malformed JSON or an unfamiliar schema cause an exception. Validate the game-specific data shape separately.

`write(key, expected, data)` expects version zero on creation. Pass a plain JSON tree up to 64 levels deep. Holes, cycles, accessors, non-finite numbers and negative zero fail. The byte cap covers the envelope. Backing files are read before size validation, so restrict directory access. The writer opens an exclusive per-key lock and checks the on-disk version. A mismatch returns the actual version. Reload the whole record and re-evaluate permissions and costs. Never retry with a newer version and the old calculation.

## Recovery and limits

Writes flush a sibling temporary file, then rename it over the current file. Cooperating writers must share the same local filesystem, directory and key. An `EEXIST` lock collision is a busy signal. After a crash, stop all writers, back up the directory and verify the final record before manually clearing a stale lock. A failure after rename can still mean the change took effect. Re-read before deciding. Parent directory sync, multi-key transactions, distributed locking and power-loss durability are outside the contract. File I/O blocks the event loop. For a ledger with receipts see [the SQLite drill](../../examples/storage/README.md) and [Node file system semantics](https://nodejs.org/api/fs.html).
