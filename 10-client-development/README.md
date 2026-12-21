# Skyrim Platform client engineering

[Português brasileiro](README.pt-BR.md) · [Getting started](../08-getting-started/README.md) · [SkyMP 9fb39136](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

Build a diagnostic plugin that can distinguish a working JavaScript runtime from a loaded game, then inspect a replicated value. The lab targets the upstream TypeScript example. It requires a separate test profile, matching Skyrim runtime, SKSE and Skyrim Platform (SP). Confirm the exact binaries against their release notes. The repository revision only identifies inspected source.

## Pick the execution context

| Context | Entry point | Suitable work |
|---|---|---|
| Standalone SP plugin | A JS bundle under `Data/Platform/Plugins` | Local inputs, diagnostics, rendering, subscriptions |
| SkyMP event source | Static string in `mp.makeEventSource` evaluated with `ctx` | Report a modest, validated intent via `ctx.sendEvent` |
| Property update | `updateOwner` or `updateNeighbor` registered by the server | Project `ctx.value` to the local view |
| UI document | HTML/JS in the embedded browser | Draw a view and pass restricted JSON messages to the plugin |

A standalone plugin does not acquire a game-mode `ctx` by importing SP. The browser's `window.skyrimPlatform.sendMessage` raises a local `browserMessage`. Any action affecting shared state still needs an explicit, validated path to the server.

## Lab 1 · Diagnose startup

1. Obtain the [upstream example tree](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/tools/plugin-example) at this revision and work on an independent copy. Enter its directory. Keep the lockfile, `tsconfig.json` and Webpack configuration together.
2. Review the dependency list. The sample pins `@skyrim-platform/skyrim-platform` to `2.9.0` and maps `skyrimPlatform` to it for the compiler. Webpack treats SP as a runtime external. Installing types alone cannot load the actual game extension.
3. Replace `src/index.ts` with the following probe. It records no player names and changes no game objects.

```ts
import { Game, once, printConsole } from "skyrimPlatform";

once("tick", () => printConsole("lab/runtime: ready"));
once("update", () => {
  const player = Game.getPlayer();
  if (!player) return;
  printConsole("lab/world: " + player.getFormID().toString(16));
});
```

4. In the example directory, leave `DEPLOY_PLUGIN` and `ZIP_PLUGIN` unset. Run `npm ci` and `npm run webpack`. With the original project name, expect `build/example-skyrim-platform-plugin.js`. If your profile uses a different SP version, check the matching declarations before shipping.
5. Install only that bundle into a dedicated profile's virtual `Data/Platform/Plugins`. Avoid two copies with the same filename. Launch through the matching SKSE loader. Look for the first marker in the console at the menu, the second after starting a game or loading a disposable save. The ID is local to this run.
6. For a negative check, remove the test plugin from that profile, restart, and verify both markers disappear. Restore it once. Repeated messages in the same run suggest duplicate deployment or a reload.

## Lab 2 · Inspect a replicated value

Use the [server lab](../09-server-development/README.md). Its `updateOwner` snippet runs on the client. Replace only the body of that string in your test copy with the code below. Use the normal signing and deployment pipeline for your build. Reconnect with a clean profile.

```js
const value = ctx.value;
if (!ctx.state || !value || typeof value.page !== "string") return;
const signature = JSON.stringify([value.page, value.rev]);
if (ctx.state.labLastGuide === signature) return;
ctx.sp.printConsole("lab/owner: " + signature);
ctx.state.labLastGuide = signature;
```

The marker should appear once for each observed change. Opening the menu and changing the frame rate should not multiply messages. A neighbor has a different context, and the lab property is hidden from neighbors. A missing update cannot by itself distinguish a hidden value from a missing assignment. Check server state, client verification logs and the current actor model separately.

## Object lifetime and event ownership

- `tick` is available before a loaded world. Use it for diagnostics that need no game methods. Access Papyrus-backed objects in a supported event such as `update`. A frame callback is unrelated to the server's transaction rate.
- Prefer `once` for setup. For ongoing work, store the handle returned by `on` and call `unsubscribe(handle)` when that feature closes. Cancel pending work on disconnect or save load. A callback from an older session must not paint over the current one.
- Pass primitives across asynchronous boundaries. Resolve a captured local ID again with `Game.getFormEx` and cast, e.g. `Actor.from(form)`. A missing or incompatible object can produce `null`. After a world change check the session and identity again even if the ID resolves.
- Dynamic IDs and IDs above the signed 32-bit range require care. Avoid bitwise conversions for storage. Use the supplied context conversions for a synchronized reference. A zero mapping means the operation must wait or be abandoned.
- For browser integration, separate focus from visibility. Release input on close, disconnect and failed initialization. See [UI development](../14-ui-development/README.md).

## Failure isolation

| Observation | First check | Evidence to collect |
|---|---|---|
| Build errors after a dependency refresh | Restore the matching declarations, lockfile and import alias. | Compiler version and first diagnostic |
| No first marker | Check runtime/SKSE pairing, SP loading and winning bundle in the virtual filesystem. | Profile, binary versions and bundle digest |
| Only first marker | Verify a world actually loaded and the callback completed. | Local exception and event name |
| Local probe works, owner update missing | Compare client/server builds and snippet verification status. | Build IDs and sanitized rejection reason |
| Stutter with many actors | Move constant parsing outside frame work and update only changed views. | Frame-time distribution with matching actor counts |

## Sources and verification points

- [Skyrim Platform](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/README.md)
- [TypeScript](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/tools/plugin-example/tsconfig.json)
- [Dependencies](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/tools/plugin-example/package.json)
- [Webpack](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/tools/plugin-example/webpack.config.js)
- [Events](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/skyrim_platform/new_events.md)
- [Papyrus](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/skyrim_platform/papyrus.md)
- [Browser](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/skyrim_platform/browser.md)
- [Game mode context](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/messages_gamemode/gamemodeApiCtx.ts)
- [Update service](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts)
- [Server JS verification](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/serverJsVerificationService.ts)
- [SKSE](https://skse.silverlock.org/)
