# Building a SkyMP game mode

[Português brasileiro](README.pt-BR.md) · [Getting started](../08-getting-started/README.md) · [SkyMP 9fb39136](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

[Estuary patrol](patrol.md)

Start from a disposable world and the [working starter](../templates/skymp-server-starter/README.md). This chapter adds a separate exercise. It records which page of a fictional field guide a character last opened. The character can choose any page in a small catalog. The server decides the revision, the allowed values and who sees the result.

## What actually loads

At this revision the TypeScript host loads settings, generates the manifest, starts the resource service, creates a native server, runs its tick loop, initializes systems and attaches save storage before setting up the game mode. The game mode sees a global `mp`. The host's internal `systems` list and HTTP routes are separate integration points. Do not rely on every host method being exposed to your script.

The loader resolves `gamemodePath` from the process working directory and executes a **temporary copy** via CommonJS. A sibling `require('./catalog')` may succeed in a local test and fail in that temporary directory. Keep one standalone JS entry or bundle all local imports into one CommonJS file targeting the Node version of your server distribution. The Node version used for tests in this repository is independent.

1. Use a dedicated server directory. Record the working directory, the effective `gamemodePath` and the exact client/server builds.
2. Save the complete exercise below as `field-guide.js`. For a separate lab, set `"gamemodePath": "./field-guide.js"` in the existing settings. Keep all other required settings. Run `node --check field-guide.js`.
3. Start the server following its distribution instructions. Confirm the printed path and the registration message. Connect from a compatible client with its normal verification policy. If your build requires signed snippets, follow that deployment's trusted signing process before running this exercise.
4. On first use, expect `Field guide: maps / 1` in the player's console. On a repeat request the revision should remain stable. A second character should only see their own page. Start both from a clean client when testing visibility.

## Complete lab entry

```js
const pages = new Set(["maps", "plants", "weather"]);
const key = "labGuidePage";
mp.makeProperty(key, {
  isVisibleByOwner: true,
  isVisibleByNeighbors: false,
  updateNeighbor: "",
  updateOwner: `
    const p = ctx.value;
    if (!p || !ctx.state || ctx.state.labGuideSeen === p.rev) return;
    ctx.sp.printConsole("Field guide: " + p.page + " / " + p.rev);
    ctx.state.labGuideSeen = p.rev;
  `
});
mp.makeEventSource("_labGuideOpen", `
  ctx.sp.once("update", () => ctx.sendEvent("maps"));
`);
mp._labGuideOpen = (actor, ...args) => {
  if (args.length !== 1 || !pages.has(args[0])) return;
  const page = args[0];
  const old = mp.get(actor, key);
  if (old != null) {
    if (!pages.has(old.page) || !Number.isSafeInteger(old.rev) ||
        old.rev < 1 || old.rev === Number.MAX_SAFE_INTEGER) {
      console.warn("labGuidePage invalid or exhausted");
      return;
    }
    if (old.page === page) return;
  }
  mp.set(actor, key, { page, rev: (old?.rev ?? 0) + 1 });
};
console.log("field-guide v1 registered");
```

The page choice is deliberately harmless. This sample has no retry loop, rate limiting or atomic database transaction. Never use this pattern alone for purchases. The initial request is a one-shot probe. If it precedes actor assignment, it may be dropped. Confirm assignment and repeat with a clean reconnect.

## Read the boundary correctly

| Layer | Contract | Failure to handle |
|---|---|---|
| Event source | The client runs a static body and sends JSON arguments. Custom names start with `_`. | Parent-scope variables are unavailable. Never interpolate player data into code. |
| Callback | Native code obtains the actor from the connection and prepends its form ID. | The rest of the arguments are untrusted. Reject unexpected shapes and out-of-range values. |
| Custom property | `mp.makeProperty` sets visibility. `mp.get` reads and `mp.set` writes a JSON-compatible value. | An absent value can appear nullish. Treat malformed stored data as a migration issue. |
| Presentation | Owner and neighbor updates can execute repeatedly. | Namespace temporary state and guard duplicate rendering. Never grant items here. |

The short client reference describes `sendEvent` imprecisely. See the linked event-source implementation and the separate update context before moving code between them. `ctx.get` throws inside this event source. Use the server to read existing state.

Keep the native callback synchronous. The bridge handles an undefined return or a boolean. A promise from an async handler is not a supported decision. Queue any longer operation separately, recheck the active session and publish its result later.

## Test without a game

Save this second file as `check.cjs` next to the exercise in an isolated, empty directory. Run `node check.cjs`. The stub invokes the real example handler and tests the write decisions. It does not emulate networking or persistence.

```js
const assert = require("node:assert/strict");
const rows = new Map();
let writes = 0;
globalThis.mp = {
  makeProperty() {}, makeEventSource() {},
  get: (actor, key) => rows.get(actor + "/" + key),
  set(actor, key, value) {
    writes++;
    rows.set(actor + "/" + key, value);
  }
};
require("./field-guide.js");
for (const page of ["maps", "maps", {}, "unknown", "plants"]) {
  mp._labGuideOpen(17, page);
}
mp._labGuideOpen(18, "maps", 17);
assert.equal(writes, 2);
assert.deepEqual(mp.get(17, "labGuidePage"), { page: "plants", rev: 2 });
assert.equal(mp.get(18, "labGuidePage"), undefined);
console.log("ok");
```

## Lifecycle and production changes

- The host watches the game mode for changes. A changed file can clear registered definitions before a new registration finishes. Validate elsewhere and switch the completed artifact during a maintenance window. Log a build identifier at the end of registration and exercise an actual event after rollout. A running process alone is weak evidence.
- For a state migration, separate the data format version from its edit revision. Read old and new records in the first release. Convert a copy, count rejected records and check owners before enabling writes to the new format. Retain a restorable copy of the old world and matching build.
- For money or unique items, commit the change and request receipt together in one authoritative store. Publish a derived display property after commit. On restart regenerate that display from committed state. See [persistence](../13-database/README.md) and [networking](../11-networking/README.md).
- Keep JSON dumps, player identifiers and secrets out of public issue reports. Log a local correlation identifier, operation name, result code and duration. For a missing update check path, successful registration, peer verification, actor assignment and visibility in that order.

## Sources and verification points

- [Host · setupGamemode / requireTemp](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/index.ts)
- [Settings](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/settings.ts)
- [Server API](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_serverside_scripting_reference.md)
- [Property binding](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/CustomPropertyBinding.cpp)
- [ActionListener · OnCustomEvent](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/ActionListener.cpp#L740-L764)
- [CustomEvent](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/gamemode_events/CustomEvent.cpp)
- [Client · event source](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeEventSourceService.ts)
- [Client · owner and neighbor](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts)
- [ScampServerListener · OnMpApiEvent](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/ScampServerListener.cpp)
