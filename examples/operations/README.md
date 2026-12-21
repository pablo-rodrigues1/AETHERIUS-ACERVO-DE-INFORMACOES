# Local admission gate

[Português brasileiro](README.pt-BR.md) · [Architecture and recovery](../../20-architecture/operations.md)

Two operators try to pause admission to an example region. This offline program combines five packages and exposes the difference between an accepted write and a delivered notification. It has no game, database or network dependency.

Run from the repository root with Node.js 22.14+.

```sh
node examples/operations/index.js
node --test examples/operations/integration.test.js
```

The default gate starts closed. The CLI toggles it once and exits. The first line records a successful change. The second contains the command receipt and a fresh read.

```json
{"receipt":{"revision":2,"delivered":true},"current":{"revision":2,"value":{"open":true}}}
```

Set `GATE_OPEN=true` in the process environment to start open. `GATE_LABEL` accepts `local` or `staging`. Unknown names starting with `GATE_` stop startup.

## Follow a command

1. [Configuration](../../packages/skymp-config/README.md) converts the environment before the gate exists.
2. [Permissions](../../packages/skymp-permissions/README.md) checks server-resolved roles. The operator can update the gate. A restricted role blocks that update even for an operator.
3. [State](../../packages/skymp-state-manager/README.md) rejects outdated edits before emitting anything.
4. [Events](../../packages/skymp-event-bus/README.md) delivers a frozen change to two local listeners.
5. [Logging](../../packages/skymp-logger/README.md) accepts only the region label, state and revision. The second listener can refresh a view even if the log sink fails.

## Reproduce a partial failure

Run this ESM snippet from the repository root with `node --input-type=module` on standard input.

```js
import { createGate } from './examples/operations/index.js'

const gate = createGate({ sink: () => { throw new Error('offline') } })
const { revision } = gate.read()
const result = await gate.set(['operator'], { expected: revision, open: true })
console.log(result.delivered, result.failures, gate.read().value.open) // false 1 true
```

The active flag has already changed. Reconcile the missing notification using the revision. A real service must derive roles from the authenticated connection, check the gate on admission, and persist policy changes across restarts. This example only models the control command.
