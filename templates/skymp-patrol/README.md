# Estuary patrol · training GameMode

[Português](README.pt-BR.md) · MIT · [Standalone entry](gamemode.js) · [Contract](gamemode.d.ts) · [Tests](patrol.test.cjs)

Teach a watch officer to visit three checkpoints in order. Characters see their own route progress in the console. The area and coordinates are fictional. The offline demo uses Node.js 22.14+ and a simulated host.

```sh
node templates/skymp-patrol/demo.cjs
node --test templates/skymp-patrol/patrol.test.cjs
```

In the [walkthrough](demo.cjs) the guard starts in the wrong area, reaches the first point, skips the second and disconnects. On return they complete the route. Expect `outside, advanced, outside, inactive, advanced, finished, complete`. Final progress should read `step: 3`.

## Design a different round

Save this as `trial.cjs` next to `demo.cjs` and run `node trial.cjs`.

```js
const { host } = require('./demo.cjs')
const { install } = require('./gamemode.js')
const mp = host()
const visit = install(mp, {
  id: 'courtyard-1', cell: 'lab:yard', radius: 5,
  points: [[0, 0, 0], [20, 10, 0]]
})
mp.move(11, [3, 4, 0], 'lab:yard')
console.log(visit(11))  // advanced
mp.move(11, [20, 10, 6], 'lab:yard')
console.log(visit(11))  // outside
mp.move(11, [20, 10, 2], 'lab:yard')
console.log(visit(11))  // finished
```

A route takes 2 to 32 triples of finite coordinates, one area descriptor and a positive radius. Keep every pair of centers more than two radii apart. Use up to 32 lowercase ASCII letters, digits and hyphens for the route ID, starting with a letter. Change the ID version whenever the route changes.

## Lab server

In a copy of `gamemode.js` replace `example` with data from a disposable world and point `gamemodePath` to this single entry. Loading with `globalThis.mp` registers the route automatically. Keep your client's script verification policy. Reserve `labPatrol` and `_labPatrol`. The exercise stops after 60 requests or 3,600 client updates, whichever comes first. Reconnect for another observation window.

Only the host writes progress. The property holds `{route, step, total}`. The template grants no rewards, has no hostile traffic limiter and cannot establish movement legitimacy. Verify integration with a real client and observer in an isolated environment.
