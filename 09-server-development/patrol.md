# Checking a patrol without coordinates in the request

[Português](patrol.pt-BR.md) · [Server](README.md) · [Patrol template](../templates/skymp-patrol/README.md) · [Complete code](../templates/skymp-patrol/gamemode.js)

A guard must visit the pier, mill and tower while another player watches. How do we count the tower only after the mill and keep progress visible to the guard alone?

## Follow one observation

1. Static client code registers one `update` callback at a time. It waits for a character ID and calls `ctx.sendEvent()` without arguments. After the first send, it waits at least one second by the local clock. A clock moving backwards can interrupt sends. A frame budget bounds the experiment.
2. SkyMP prepends the sender's ID. The `_labPatrol` listener rejects extra arguments. It requires a living online `MpActor`. The form ID belongs to the game session. Resolve a stable character identity on the server for external persistence.
3. The actor's `labPatrol` property holds progress. Without prior state, the target is `points[0]`. After the first write, `step` is 1, the index of the second point. The last advance yields `finished`. Further samples return `complete` without writing.
4. Read `cellOrWorldDesc` and `pos` together from `locationalData`. Require an exact area match. Then `Math.hypot(dx, dy, dz)` gives the distance. A floor above the tower may match X and Y while remaining out of range.
5. `mp.set` updates character state. Owner code filters consecutive duplicate lines via `ctx.state`. The neighbor receives no property. The native listener returns a boolean. The diagnostic string stays in the function returned by `install`.

## Design testable checkpoints

In the first exercise the radius is 8. Checkpoints are `[0,0,0]`, `[80,0,0]` and `[80,60,24]`. Position `[0,0,8]` counts. Position `[0,0,8.01]` fails. Centers must be more than 16 units apart to prevent two advances without moving. This also excludes loops that reuse the starting checkpoint. For a return trip to the pier, place a separate finish point.

For a real route, walk a staging world and record the area and position observed by the host at each stop there. Select a short stretch within one area. Avoid interior transitions, stairs between floors and checkpoints crossed in less than one sampling interval. Tune the route for how long a player pauses at each stop. Keep player traces private.

## Verify in the right environment

```sh
node templates/skymp-patrol/demo.cjs
node --test templates/skymp-patrol/patrol.test.cjs
```

The [tests](../templates/skymp-patrol/patrol.test.cjs) execute both client snippets with simulated time and callbacks. For native verification follow the [setup guide](../08-getting-started/README.md), copy only the adapted entry and restart staging.

| Staging action | Owner | Observer and server |
| --- | --- | --- |
| Connect two characters | No new count outside the radius | Verify registration and loaded GameMode version |
| Pause at the first post | One 1/3 line | The neighbor outside the checkpoint sees no progress |
| Skip to the third then return to the second | Only the second produces 2/3 | Confirm exactly two writes so far |
| Reconnect and finish | Expected progress depends on retained host state | Record actual reload and save behavior |
| Stay at the end | The counter settles at 3/3 | Repeated samples trigger no extra writes |

## Diagnosis and extensions

- `conflict` preserves unknown data or a different route version. Changing coordinates under the same ID could silently reuse old progress. Design an explicit migration on a world copy.
- For `bad-location` inspect adapter values. `unavailable` includes failure during a write. Read state again before compensating.
- The client interval paces this demo. Enforce a server-side session budget before scaling. Host position may reflect client-synchronized motion. Position alone cannot prove a traveled path.
- For a reward, record a unique completion by character, version and round in transactional storage. Project the visible marker after commit. Study the [market receipts](../13-database/market.md) before moving value.

## Reference revision checkpoints

- [Server · requireTemp](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/index.ts)
- [Server · CustomEvent](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/gamemode_events/CustomEvent.cpp)
- [Server · LocationalDataBinding](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/LocationalDataBinding.cpp)
- [Server · CustomPropertyBinding](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/CustomPropertyBinding.cpp)
- [Client · gamemodeEventSourceService](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeEventSourceService.ts)
- [Client · gamemodeUpdateService](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts)
