# Synchronization, lost responses and reconnects

[Português brasileiro](README.pt-BR.md) · [Getting started](../08-getting-started/README.md) · [SkyMP 9fb39136](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

[Mounts across regions](leases.md)

Use this guide with two isolated clients, A and B, and a disposable server. **Observed** behavior below refers to the pinned SkyMP source. **Design** sections are application patterns you can implement independently. They add no packet types to the engine.

## Observed · map each path first

| Path | Sender and receiver | Consequence |
|---|---|---|
| Simulation | The default game port is UDP 7777. `sendInputsService` samples the player and hosted targets. | At this pin its movement gate checks elapsed time greater than 130 ms per target and requests unreliable delivery. This is neither a guaranteed rate nor a global tick budget. |
| Movement display | The server's `OnUpdateMovement` handles samples. The client applies estimates via `movementApply`. | A moving view may be ahead of a received sample. Check cell or world transitions when diagnosing abrupt movement. |
| Game mode intent | A client event source serializes each JSON argument and requests reliable delivery. Native dispatch derives the actor from the connection. | Transport reliability does not make a business operation exactly once. |
| Property projection | The game mode selects owner and neighbor visibility. Client functions can run once per frame. | A callback count measures rendering opportunities. Use an explicit revision to count changes. |
| UI resources | At the default game port the host selects TCP 3000. Otherwise the code selects game port + 1. | The pinned `ui.ts` uses `http.createServer` despite the HTTPS label in the ports guide. Check the actual release and any TLS terminator. |

Reserve a valid adjacent port when changing the game port. Keep development services and diagnostic endpoints private. Do not expose every HTTP route just to serve one UI. Verify access from an isolated test profile. A loaded UI says nothing about UDP simulation health. During diagnosis, check which process owns the listeners on the **server**. Adjust the filters for your settings.

```sh
# Linux
ss -lunp 'sport = :7777'
ss -ltnp 'sport = :3000'
```

```powershell
Get-NetUDPEndpoint -LocalPort 7777
Get-NetTCPConnection -LocalPort 3000 -State Listen
```

## Design · classify messages by consequence

A dropped cosmetic marker can be replaced by the next snapshot. A lost response to a chest transfer can make the player submit twice. Keep independent state machines for these cases.

1. For a transfer, the client records a random request ID and sends the protocol version, request ID, target, quantity and expected revision. Do not accept a source actor, price or final balance from the UI.
2. Derive the account and character from the authenticated session. Validate a bounded schema. Resolve the target, ownership, distance and world on the server. Track the session generation while waiting for I/O.
3. Scope a unique receipt key to the stable character, operation and request ID. Store a normalized payload with the receipt. Check that receipt **before** rejecting an old expected revision. Identical retries return the previous result. Reuse with different contents fails.
4. For a first attempt, lock affected records in deterministic order, validate versions and apply all inventory deltas and the receipt in one transaction. If another worker wins the same key, roll back and read its receipt after commit. A pair of `mp.set` calls cannot supply that database guarantee.
5. Publish the resulting revision to the active session only. If the response is lost, retry using the same key within the retention window. After that window, reconcile against authoritative history before initiating a new transfer. An unresolved request stays pending when the UI closes.

For a disconnect after commit, rebuild a complete current view for the new session. Discard delayed replies belonging to the old session. If the client never learned the result, query the receipt by its original identity. Do not key durable receipts by the transient connection ID.

## Design · deterministic display exercise

Save as `replay.cjs` and run `node replay.cjs`. This is a standalone display filter for **complete snapshots**, with a trusted session established out of band. Applying deltas across a revision gap would lose information. With deltas, request a fresh snapshot first.

```js
const assert = require("node:assert/strict");
const session = "current";
let last = -1;
const rendered = [];
function receive(s) {
  if (!s || s.session !== session || !Number.isSafeInteger(s.rev) ||
      s.rev <= last || !Number.isFinite(s.x)) return;
  last = s.rev;
  rendered.push(s.x);
}
receive({ session, rev: 0, x: 4 });
receive({ session, rev: 2, x: 9 });
receive({ session, rev: 1, x: 6 });
receive({ session, rev: 2, x: 9 });
receive({ session: "expired", rev: 10, x: 77 });
receive({ session, rev: 3, x: NaN });
receive({ session, rev: 3, x: 12 });
assert.deepEqual(rendered, [4, 9, 12]);
console.log(rendered);
```

Within one cell, buffer timestamped samples and render slightly behind the latest server time. With two samples bracketing render time, interpolate each position component using `a + (b - a) * t`, where `t` is elapsed time divided by the strictly positive interval, clamped to [0, 1]. Skip duplicate timestamps. Limit extrapolation during loss and clear old samples at a teleport, cell transition or host change. Never use the interpolated position to approve a transaction.

## Two-client acceptance run

| Experiment | Expected evidence |
|---|---|
| A changes a private page in the [server exercise](../09-server-development/README.md). B stands nearby. | Only A sees A's page. B still sees B's own value. |
| A leaves the cell, B remains, then A returns. | A rebuilds current state without replaying the transaction. No continuous path joins different worlds. |
| The application harness drops a response immediately after commit. | A retry with the original ID returns the previous result. Inventory changes once. |
| B submits a conflicting edit using the old revision. | The server rejects the edit and returns a current view, without partial writes. |
| Simulate a hosted NPC changing owner during an update. | The old view stops driving the NPC. No duplicate action is granted. Log the hosting transition separately from AI decisions. |

Record build, profile, actor count, sample age, median and 95th percentile round-trip time, stale messages, duplicate receipts and reconciliation count. Measure elapsed time on one monotonic clock. Subtracting unrelated client and server wall clocks yields misleading latency estimates.

## Sources and verification points

- [Ports](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_server_ports_usage.md)
- [Resource service](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/ui.ts)
- [Input service](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/sendInputsService.ts#L90-L136)
- [Movement display](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/sync/movementApply.ts)
- [Native dispatch](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/ActionListener.cpp)
- [Reliable event source](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeEventSourceService.ts)
- [Property updates](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts)
