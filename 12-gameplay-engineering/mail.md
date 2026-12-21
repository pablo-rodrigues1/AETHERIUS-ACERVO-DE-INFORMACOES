# A courier system with private letters

[Português](mail.pt-BR.md) · [Reference package](../packages/skymp-mail/README.md) · [Counter lab](../examples/post-office/README.md) · [Gameplay](README.md)

A courier must know where to deposit a letter. An author needs proof that it reached the counter. A recipient should be able to refuse an unopened envelope. These are three different information needs. The exercise implements them with one authoritative record and three small projections.

## 1. Choose the boundary

The sample's dock accepts letters and handles returns. The hall receives deposits and serves recipients. Characters can work as couriers but cannot pick up a route involving themselves. Sending requires at least one independent courier in the directory. That test cannot establish whether anyone is currently online. An offline roster can leave a letter queued.

| Action | Before | After | Authority |
|---|---|---|---|
| `send` | New | `queued` | Author addressing a different known actor |
| `take` | `queued` | `carried` | An independent courier |
| `release` | `carried` | `queued` | Assigned courier, back at the dock |
| `deliver` | `carried` | `waiting` | Assigned courier at the hall |
| `return` | `carried` | `returned` | Assigned courier at the hall |
| `return` | `waiting` | `returned` | Recipient refusing an unopened envelope |
| `collect` | `waiting` | `received` | Recipient at the hall |
| `collect` | `returned` | `recovered` | Author at the dock |

The [package](../packages/skymp-mail/index.js) decides who can act and whether a transition is legal. The [counter adapter](../examples/post-office/counter.js) decides where that actor may act and whether the visit is still valid. Keep both checks when replacing the mock. In this model a refusal sends the letter back to the dock immediately. A return voyage needs a separate assignment and a new state.

## 2. Reproduce a refusal

Run the following as a module from the clone root with Node 22.14+. For example, put the contents into `refusal.mjs`, execute `node refusal.mjs` and remove that temporary file before running repository checks. Success is silent.

```js
import assert from 'node:assert/strict'
import { createCounter } from './examples/post-office/counter.js'

const open = createCounter()
const author = open('juno', 'dock')
const rider = open('spar', 'dock')
const reader = open('elva', 'hall')
const next = (visit, kind, {id, version}) =>
  visit.submit({ kind, request: kind + '-' + version, id, version })
const first = author.submit({
  kind: 'send', request: 'map', to: 'elva', signed: false,
  body: [[{ text: 'Map room at dawn.' }]]
})
const carried = next(rider, 'take', first)
const available = next(open('spar', 'hall'), 'deliver', carried)
assert.throws(() => reader.read(first.id), /DENIED/)
const refused = next(reader, 'return', available)
assert.deepEqual(reader.inbox(), [])
assert.equal(next(author, 'collect', refused).status, 'recovered')
assert.throws(() => reader.read(first.id), /DENIED/)
```

A successful return removes the item from the inbound list. Elva never receives the letter body. The author can read the original copy while the trip is in progress. Opening the author's history should therefore never be interpreted as proof of delivery.

## 3. Keep views small

| Consumer | Allowed fields | Keep server-side |
|---|---|---|
| Route board | Letter ID, revision, status, destination counter | Message, sender, signature, recipient and other couriers' assignments |
| Mailbox list | Letter ID, revision, status, inbox/outbox flag | Body and signature |
| Open letter | Letter ID, revision, status, normalized paragraphs and optional signature | Internal sender and courier IDs, request receipts |

The actor comes from a trusted session mapping. See [server events](../09-server-development/README.md) for the native boundary. A server adapter should verify the character, office, distance and current session before using a counter. A client supplies a requested operation. It must never select its own actor ID, courier privilege or counter. Send private responses only through a verified owner channel. Avoid putting letter bodies into replicated scene state or general event logs.

A signature is a display name captured when the order succeeds. An unsigned letter still has an internal author for ownership and returns. Do not use a display name to grant permissions. A destination station or the content may reveal identity indirectly in a small community. This sample demonstrates scoped access. It offers no confidentiality against an administrator with memory access.

## 4. Design a letter editor

Store paragraphs as arrays of spans. To bold part of a sentence, split the affected span into the prefix, selection and suffix. Discard empty fragments and merge adjacent spans with identical style before applying limits. Allow spaces inside a nonblank span. Count NFC-normalized code points when predicting the server limit. A displayed emoji can use multiple code points. A production editor should avoid cutting a visible character in half when splitting text.

Use the [renderer](../examples/post-office/counter.js) as a starting point. Build a paragraph per array and choose `strong` or `span` from a boolean. Insert the text through `textContent`. A player typing `<br>` should see those four characters. Only the editor's paragraph action creates a new paragraph. Reset the viewer on logout and when switching characters. The fake DOM test covers the structure. In the game verify focus, scrolling, keyboard layout, accents and readability separately.

## 5. Recover after a crash

The sample stores letters, directory data and request history in memory. Treat these next steps as a persistence exercise.

1. Use a durable unique identifier per letter. Keep custody, destination, status and revision in one row. Store text separately so a board lookup cannot select it accidentally.
2. Create a unique index over `(actor, request)`. Compare the complete normalized operation before returning an earlier receipt. Keep the receipt under the same access controls as the message because replay comparison may involve the body.
3. Change custody with a conditional update that matches ID, expected revision, eligible status and current carrier. Require exactly one affected row. Save the receipt and a notification event with the state transition in the same transaction.
4. Send notifications only after commit. On a busy database retain the same request ID. On a stale revision reload the route board. An old receipt can describe a deposit even after collection.
5. For abandoned routes add a server-owned lease deadline and a recovery worker. Requeue only if the same assignment remains overdue. Increment its version, clear the previous courier and reject a delayed deposit from the old trip. Test both orderings at the deadline.

Start with [the SQLite exercise](../examples/storage/README.md) for recovery tests. Use synthetic text and decide retention, moderation and erasure rules before collecting real correspondence. Bound queue length and request bytes at the host boundary. The sample performs linear scans of the in-memory archive and retains every successful request. For long-lived services index the board by destination and state, index each participant's mailbox, and paginate by a stable key.

## 6. Diagnose failures

| Symptom | Inspect first | Expected repair |
|---|---|---|
| Empty board | Is the viewer a participant or did another courier take it? | Request a fresh board as an independent courier. |
| `CLOSED` on arrival | Was the dock handle reused after entering the hall? | Resolve the new visit and discard the old handle. |
| `REUSED` on a second letter | Did the writer reuse an earlier submission ID? | Use a fresh ID for the new operation. Preserve IDs only for retries. |
| `STALE` during a claim | Did two riders see the same revision? | Refresh the board. Do not silently adopt the new revision. |
| Incorrectly visible text | Was the full record sent to observers? | Inspect the server projection and outbound recipient before changing CSS. |

**Acceptance exercise.** Run a two-courier race, refuse the winning delivery, then replay its deposit. Require a single returned envelope, a historical receipt for the retry, no new inbox row and no body in the courier trace.
