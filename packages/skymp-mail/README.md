# Roleplay mail

[Português](README.pt-BR.md) · [Types](index.d.ts) · [Local lab](../../examples/post-office/README.md) · [Design guide](../../12-gameplay-engineering/mail.md)

A single server process holds a letter and issues small, role-specific views. A courier chooses a destination counter and never receives the body of a letter in their custody. The author retains a copy. The recipient can open a letter only after collecting it.

## Try the full round trip

Use Node.js 22.14+ in this directory. Run `node --test` or save the following as `try.mjs` and run `node try.mjs`. No dependencies are required.

```js
import { createPostOffice } from './index.js'

const office = createPostOffice([
  { id: 'ada', name: 'Ada', station: 'hill' },
  { id: 'eli', name: 'Eli', station: 'pier' },
  { id: 'ren', name: 'Ren', station: 'hill', courier: true }
])
const letter = office.dispatch('ada', {
  kind: 'send', request: 'dawn', to: 'eli', signed: true,
  body: [[{ text: 'Meet at ' }, { text: 'sunrise.', bold: true }]]
})
const send = (actor, kind, { id, version }) =>
  office.dispatch(actor, { kind, request: kind + '-' + version, id, version })
const trip = send('ren', 'take', letter)
const waiting = send('ren', 'deliver', trip)
const received = send('eli', 'collect', waiting)
console.log(received.version, office.read('eli', received.id).signature) // 4 Ada
```

## Contract

`createPostOffice(directory)` copies an array of trusted character profiles. Each profile has a unique `id`, display `name` of up to 48 normalized code points, `station` and optional boolean `courier`. Identifiers, station codes and request IDs match `^[a-z][a-z0-9-]{0,47}$`. Derive actor IDs from the authenticated host session. Accept only decoded JSON commands.

| Method | Return and boundary |
|---|---|
| `dispatch(actorId, command)` | Detached receipt with `id`, integer `version` and `status`. Only a successful new action advances a letter's revision. |
| `routes(actorId)` | Couriers see eligible and personally claimed routes with destination `station`. Neither participant can transport their own letter. |
| `mailbox(actorId)` | Receipt plus `box`, either `out` for the author's history or `in` for the recipient's waiting and received letters. |
| `read(actorId, id)` | Receipt, detached `body` and `signature`. A signed name comes from the author profile at dispatch. Unsigned mail returns `null` as the signature. |
| `normalizeBody(body)` | Validate and copy paragraphs of spans. Omitted `bold` becomes false. Keep text literal at render time. |

Each successful request is cached by actor and request ID for the life of this office. An identical normalized retry returns the original receipt even after later transitions. Reload the route board or mailbox for current state. A changed command on a successful request ID fails with `REUSED`. Failed commands leave no receipt. The same string is valid for a different actor.

## Form and policy

- `send` takes `request`, `to`, `signed` and `body`. Other operations take `request`, `id` and `version`. Always include `kind`. See [the transition table](../../12-gameplay-engineering/mail.md).
- Use 1–8 paragraphs of 1–12 spans. Each span has `text` and optional boolean `bold`. Up to 180 NFC-normalized Unicode code points per span and 720 in total. Inputs also have a pre-normalization size cap of 360 UTF-16 units per span. Control characters, line separators and empty spans fail validation. Both display names and spans reject Unicode `Bidi_Control` characters. Ordinary right-to-left text is allowed. Use a new paragraph for a line break.
- `INVALID` signals malformed data. `DESTINATION` covers self-addressing and unknown recipients. `NO_ROUTE` means the roster has no independent courier. `DENIED` means no access. `STALE` identifies an old revision, `STATE` an invalid transition and `EXHAUSTED` a revision at its safe integer limit.

The host must enforce counter access, session expiry, request size and rate limits. No network, game data, storage adapter, automated carrier timeout or encryption is included. Both maps and successful request copies grow with use. This is a bounded-session exercise. Do not store real correspondence here.
