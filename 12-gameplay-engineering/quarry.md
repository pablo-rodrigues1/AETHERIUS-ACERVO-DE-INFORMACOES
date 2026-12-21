# How to share a quarry without selling the same pigment twice

[Português](quarry.pt-BR.md) · [Gameplay engineering](README.md) · [Run the lab](../examples/quarry/README.md)

A worker starts a gathering animation. Before it ends, another worker claims the final resource, the first worker disconnects, and the network redelivers a stale request. Decide when each participant acquires a claim, what happens on abandonment, and which operation actually pays out. This exercise builds one synthetic answer using four independent libraries.

## 1. Specify the promise

A [node](../packages/skymp-harvesting/README.md) issues a ticket for one unit. Limit active tickets to the smaller of remaining stock and available positions at the quarry. A ticket blocks competing reservations until its owner cancels, completes or misses the deadline. The worker supplies no authoritative timestamps. The server chooses when the work began and the latest time it will accept a completion.

| Time in ms | Server decision | Stock | Tickets | Free units |
|---|---|---:|---:|---:|
| 0 | Ria and Sol reserve | 7 | 2 | 5 |
| 120 | Uma finds no free work position | 7 | 2 | 5 |
| 400 | Sol cancels | 7 | 1 | 6 |
| 400 | Uma takes the released position | 7 | 2 | 5 |
| 1200 | Ria collects a pigment | 6 | 1 | 5 |
| 2200 | Uma's unused ticket expires if the clock advances | 6 | 0 | 6 |

The free unit count stays at five as Ria collects. Her reservation previously removed that unit from circulation. Subtracting it from circulation again would hide a unit. The [executable demo](../examples/quarry/demo.js) stops before the final row.

The default quarry resets every 60,000 ms. Each worker may complete three units per cycle. A reservation needs 1,200 ms of work and leaves up to 600 ms for collection. A successful collection starts 900 ms of personal cooldown. A worker reserving at 58,799 ms has only one millisecond in which to collect before reset. At 58,800 ms, the node refuses a new reservation. For a high-latency host, require enough remaining time for the entire grace period before granting a ticket. This would change the admission policy and needs its own boundary tests.

## 2. Couple equipment to the transfer

Track the [tool](../packages/skymp-durability/README.md) by serial, owner and revision. Confirm collection against the latest ticket and tool revision. Compute tentative stock, condition and [inventory](../packages/skymp-inventory/README.md) changes. Publish the three changes together only after checking capacity. If the bag is full, the worker can sell something and retry before expiration. Waiting for a sale does not extend the ticket.

A tool has three condition points here. A paid repair restores an exact positive amount. Prices are fixed on the host. A [ledger](../packages/skymp-economy/README.md) moves four credits from the studio to the worker per pigment sold and two credits from the worker to the smith per condition point restored. Buying and repairing one unit leaves two credits with the worker. The sum of all balances stays at 32. Even across multiple resource cycles, the studio can buy only eight units without new funding. Replenishing stock alone cannot ensure continued trade.

## 3. Reproduce an early attempt, failed payment and late reply

Run the following ES module from the repository root with Node 22.14+. It finishes silently on success. Compare the balance and bag in the original receipt with the latest view.

```js
import assert from 'node:assert/strict'
import { openQuarry } from './examples/quarry/index.js'

const {dispatch, view} = openQuarry()
const ticket = dispatch('ria','a',0,{kind:'reserve'}).after.ticket
const order = {kind:'collect', ticket:ticket.id, revision:0}
assert.throws(() => dispatch('ria','b',1199,order), /NOT_READY/)
const collected = dispatch('ria','b',1200,order)
assert.throws(() => dispatch('ria','c',1201,{kind:'repair',units:1,revision:1}),
  /INSUFFICIENT_BALANCE/)
assert.equal(view('ria').tool.condition,2)
dispatch('ria','d',1202,{kind:'sell',units:1})
dispatch('ria','e',1203,{kind:'repair',units:1,revision:1})
assert.equal(dispatch('ria','b',1204,order), collected)
assert.equal(collected.after.pigment,1)
assert.equal(view('ria').pigment,0)
assert.equal(view('ria').balance,2)
```

Taking a payment after repairing would grant a free repair on insufficient funds if state were mutable. Here the temporary tool is discarded on payment failure. The clock still advances. A later replay of the old collection returns the earlier snapshot. Replaying that snapshot as the current HUD would show an item that has already been sold.

## 4. Move the rule to a host

The [lab coordinator](../examples/quarry/index.js) accepts a trusted actor and clock. For a real adapter, derive the character from the authenticated session. Map a known scene object to a stable node ID and validate distance, region, profession and active tool before granting a ticket. Repeat the relevant checks on completion. Do not mint item credit from a client animation callback.

For a durable implementation, model these records in storage. The in-memory node uses identity checks and cannot be reconstructed by casting parsed JSON.

| Record | Key and invariant |
|---|---|
| Resource cycle | Node ID and cycle number. Remaining stock never falls below active reservations. |
| Reservation | Node ID, cycle and ticket ID. A worker holds at most one active ticket per node. |
| Worker usage | Character, node and cycle. A separate per-character deadline survives resets. |
| Tool | Unique serial and owner, checked against the observed revision. |
| Movement | Stable movement ID and matching positive debit and credit. |
| Receipt | Unique character and request ID plus normalized command and historical result. |

Begin a transaction. Check for an existing receipt, lock the node and affected accounts in a fixed order, expire reservations using the authoritative clock, then re-evaluate the command. Write the stock, tool, items or transfer and receipt within the same transaction. In a concurrent duplicate race, a uniqueness failure should roll back every tentative change before reading the winning receipt. Deliver UI updates after commit. If the engine owns the actual inventory, stage a durable delivery with its own ID and reconcile uncertain results. See the [SQLite drill](../examples/storage/README.md).

## 5. Debug and extend

- **Free stock, unavailable node.** Compare the number of occupied positions with the number of free units. Display both to players. Count abandoned reservations separately.
- **A returning player collects twice.** Check whether requests are scoped to a transient session instead of a persistent character. Persist receipts longer than the retry horizon. A fresh node also needs a distinct generation so ancient tickets cannot match a reused sequence.
- **The shop stops buying.** Inspect the studio balance and capacity. Test a finite demand curve by allowing the studio to resell pigment. Account for the source of its income.
- **Practice challenge.** Introduce a region transfer during an active gathering animation. Deliver the cancellation after the player has already renewed in a second region. Verify that the old event cannot release the new ticket. Extend the [integration tests](../examples/quarry/quarry.test.js) before adding a live adapter.
