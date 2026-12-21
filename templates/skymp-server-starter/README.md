# SkyMP starter · owner-only notice

[Português](README.pt-BR.md) · [Native setup](../../08-getting-started/README.md) · [Types](gamemode.d.ts)

Use this small GameMode to follow one round trip from an online player to a server-owned property and back. It ships no assets, accounts, credentials or Aetherius rules. It has **no npm dependencies**. The local harness requires Node.js 22.14+.

```sh
cd templates/skymp-server-starter
node --test
node demo.cjs
```

Expected outcomes are `written`, `unchanged` and `rejected`, in order. The demo invokes the server handler directly. The [tests](starter.test.cjs) also run the two fixed client callbacks with a mock host and simulated frames. Neither is a native or in-game test.

## Loading and customizing

For a **fresh, isolated** SkyMP lab, copy [gamemode.js](gamemode.js) alone as the script and set `gamemodePath` to `gamemode.js`. The [loader](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/index.ts) copies the entry point into a temporary directory, injects `globalThis.mp` and requires the copy. Relative imports in that script would resolve beside the temporary copy. Do not replace a live GameMode or load this file twice. When `globalThis.mp` exists, importing this file registers the handlers automatically.

To customize, edit the call **inside** the final conditional of the copied entry point.

```js
install(globalThis.mp, { revision: 2, message: 'Workshop opens on Saturday.' });
```

In a standalone test with no global host, `require('./gamemode.js').install(host, options)` registers the callbacks and returns a synchronous diagnostic function. The [type declarations](gamemode.d.ts) describe only the required subset. The message remains data. Neither the message nor player input becomes callback source.

| Setting | Accepted value | Purpose |
|---|---|---|
| `revision` | Integer 1–999999 | Visible label. A rollback can set an earlier label. |
| `message` | Nonblank single line, ≤150 UTF-16 code units | Server-owned text printed in the player's console. |
| `labWelcome` | Reserved property name | Stores the current formatted text per actor. |
| `_labWelcome` | Reserved event, no payload | Requests the server's current notice. |

## Delivery and failure semantics

1. The [event source](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeEventSourceService.ts) waits up to 300 update callbacks for a nonzero local-to-server player reference. When ready it sends no arguments. After timeout, reconnect once the profile is loaded.
2. [SkyMP prepends the sender reference](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/gamemode_events/CustomEvent.cpp). The handler rejects extra values and invalid nonzero uint32 IDs. The [actor type](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/TypeBinding.cpp) and [online flag](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/IsOnlineBinding.cpp) come from the host.
3. An exact text match skips the write. Changed text replaces a prior lab notice. Unknown property formats are preserved. The [property binding](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/CustomPropertyBinding.cpp) applies owner and neighbor flags. No neighbor callback runs.
4. Repeated [owner frames](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts) use `ctx.state.labLastNotice` to suppress consecutive duplicates. Reconnecting may show saved text before refresh. This is neither a read receipt nor exactly-once delivery.

| Diagnostic function | Native callback | Meaning |
|---|---|---|
| `written` / `unchanged` | `true` | Host accepted the write or the same text already exists. |
| `rejected` / `inactive` | `false` | Invalid request or actor unavailable for delivery. |
| `conflict` / `unavailable` | `false` | Unexpected stored value or native operation threw. Check state before retrying. |

The [native listener](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/ScampServerListener.cpp) consumes a boolean or undefined. The diagnostic strings stay in the testable domain handler. No acknowledgement or reward travels back through the return value.

## Before opening the game

Run `node preflight.cjs /path/to/lab-server` from this directory. It checks the exact [lab profile](server-settings.lab.json) plus eight nonempty files without launching a process. Success exits 0. Failure exits 1 and names mismatches. The check does not authenticate assets, validate binaries, measure reachability or certify an arbitrary server config. Keep offline identities restricted to an isolated local lab. Follow the native guide for manual verification and rollback.
