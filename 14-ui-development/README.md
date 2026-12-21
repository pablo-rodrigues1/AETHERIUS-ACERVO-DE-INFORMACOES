# 14 • A browser HUD for Skyrim Platform

[Português](README.pt-BR.md) · [Run Ridgeline locally](../examples/hud/README.md) · [Bridge API](../packages/skymp-ui-bridge/README.md)

Start with one passive indicator. It should survive duplicate delivery, reopening a menu and replacing the page. Then decide whether it needs keyboard focus. This chapter uses an original five-stop route and a local snapshot protocol. It requires no production game records.

## Establish the runtime boundary

The upstream references below share revision `9fb39136d1d75cd9415d7e903f64279e205185d9`. Check the declarations shipped with the exact client build before integration.

| Layer | Verified interface | Responsibility in this design |
| --- | --- | --- |
| [Skyrim Platform browser](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/skyrim_platform/browser.md) | Default `Data/Platform/UI/index.html`, `window.skyrimPlatform.sendMessage` | Draw the view and report readiness. |
| [Plugin declarations](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/src/platform_se/codegen/convert-files/Definitions.txt) | `browserMessage` exposes an array of unknown arguments. `browser.executeJavaScript` takes source text. | Narrow the input. Send a fixed event whose detail contains a quoted string. |
| [SkyMP browser service](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/browserService.ts) | Manages focus, menu visibility and a `front-loaded` notification. | Keep the host lifecycle intact. Coordinate with its UI owner. |
| Your server adapter | Project-specific | Decide the actual checkpoint using the authenticated session. Project only display fields. |

In a standalone test profile, check the default page path first. In a shared modpack, inspect the winning file in the mod manager. Add a component to that page's source or coordinate an extension point with its owner. Replacing the file can break other overlays. The upstream browser guide warns against local `loadUrl` calls under Mod Organizer 2. Use its virtual file system and default page instead.

## Build a narrow integration

These two fragments illustrate an adapter. They require separate builds for the browser and the plugin. Import the local bridge into each build, adjusting paths for your source tree. Bundle browser imports into a local script if module loading is restricted by the embedded runtime. Keep generated bundles in an isolated development profile. Never package licensed game files with this example.

**Browser entry.** Provide a span with id `stop` in your page. Run after the element exists and the native binding is available. Install the listener once, before sending readiness.

```js
import { createChannel, EVENT_NAME } from './bridge/index.js';

const stops = ['Camp', 'Ford', 'Mill', 'Arch', 'Summit'];
const incoming = createChannel('ridge.view', n => Number.isInteger(n) && n >= 0 && n < stops.length);
const target = document.getElementById('stop');
function update(event) {
  const result = incoming.receive(event.detail);
  if (result.ok) target.textContent = stops[result.data];
}
window.addEventListener(EVENT_NAME, update);
window.skyrimPlatform.sendMessage('ridge.ready', 1);
// During component disposal, call window.removeEventListener(EVENT_NAME, update).
```

**Plugin entry.** Register before the page signals readiness. This simulation owns a single local value. Wire the exported function to a trusted state subscription when adapting it.

```js
import { on, browser } from 'skyrimPlatform';
import { createChannel, browserScript } from './bridge/index.js';

const isStop = n => Number.isInteger(n) && n >= 0 && n < 5;
const outgoing = createChannel('ridge.view', isStop);
let current = 0;
let sequence = 0;
let ready = false;

function publish() {
  if (!ready) return;
  const message = outgoing.encode(++sequence, current);
  browser.executeJavaScript(browserScript(message));
}
on('browserMessage', event => {
  const args = event.arguments;
  if (args.length !== 2 || args[0] !== 'ridge.ready' || args[1] !== 1) return;
  ready = true;
  publish();
});
export function onConfirmedStop(value) {
  if (!isStop(value) || value === current) return;
  current = value;
  publish();
}
```

The readiness tag belongs to this example. It is independent of the host's `front-loaded` notification. For a production adapter, bound readiness retries, rate-limit replies and detach handlers on reload. If a page starts before the plugin, retry with a finite deadline and stop at the first accepted snapshot. On disconnect hide stale values, isolate old events, dispose the old receiver and recreate both sides for the next session. If only the page reloads, continue the producer's counter and send the current full snapshot.

## Keep control and presentation separate

- Keep passive overlays unfocused. In an interactive menu acquire focus through the host, release it on cancel, disconnect and every close path, and restore the previous owner. Hiding a page and releasing focus are separate operations.
- Treat all UI actions as requests. A valid frame says nothing about permission or ownership. Server mutations need independent authorization, range checks, duplicate protection and durable outcomes. Display a pending state until confirmation.
- Use text nodes for data. Do not concatenate labels, chat or player names into script source. Restrict resources to trusted local assets. Review [MDN script policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src) before testing a content policy against the exact CEF build.
- Coalesce repeated values. For frequent updates, retain only the most recent accepted view and draw in one animation callback. Measure received frames, drops by reason and actual DOM writes during the same scenario. Keep private payloads out of diagnostic logs.

## Verification in an isolated client

| Check | Expected evidence | First place to inspect on failure |
| --- | --- | --- |
| Local lab | Replay and malformed data leave sequence at 1. The next update reaches 2. | Module paths, envelope shape and guard. |
| Initial load | The page reports readiness once and shows Camp. | Winning UI file, binding availability, listener order, bundled target. |
| Change and reload | Calling `onConfirmedStop(2)` shows Mill. Reloading displays Mill again. | Latest snapshot and the two sequence lifetimes. |
| Pause and return | Open inventory and close it. Host visibility returns and movement keys work. | Menu handling and focus owner. |
| Reconnect | No marker from the former character flashes on screen. | Session teardown, buffered events and stale view model. |
| Scale and language | Readable labels at the target resolutions, including long translations. | Safe margins, font fallback, UI scale and contrast. |

The supplied tests cover JS logic and simulated controls. Native rendering, focus, plugin packaging, mod order and multiplayer transport remain client-specific integration checks.
