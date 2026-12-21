# Selling the last unit and recovering the sales board

[Português](market.pt-BR.md) · [Persistence](README.md) · [Local market](../packages/skymp-market/README.md) · [Ink Harbor](../examples/harbor/README.md)

Two players open a stall showing one ink jar. One buys it. The display commits the sale to its own store and the process exits before notifying the market. There are three problems to solve. Choose one buyer, recognize a previously paid request and deliver a notification the board may have seen already.

```sh
node examples/harbor/demo.js
node --test packages/skymp-market/market.test.js examples/harbor/harbor.test.js examples/harbor/race.test.js
```

## 1. Assign ownership of each value

The [market](../packages/skymp-market/index.js) stores wallets, goods, listings, receipts and an outbound queue in one SQLite file. The [board](../examples/harbor/projection.js) receives committed results. When it falls behind, purchase decisions still consult the market's lot. A historical receipt can mention two units left long after the stall has sold out.

Before connecting an in-game inventory, decide which service owns the units. A script giving someone an item and then calling `execute` could duplicate the item after an interruption. The example keeps everything of value in one local transaction. An external inventory needs a reservation, confirmation and reconciliation protocol with durable identifiers on both sides.

| Dara and Ivo | Dara's jars | Reserved | Available to Dara | Ivo's jars | Dara and Ivo's credits |
| --- | ---: | ---: | ---: | ---: | --- |
| Start | 5 | 0 | 5 | 0 | 0 and 30 |
| List 5 at 4 each | 5 | 5 | 0 | 0 | 0 and 30 |
| Purchase 3 | 2 | 2 | 0 | 3 | 12 and 18 |
| Retry purchase | 2 | 2 | 0 | 3 | 12 and 18 |
| If Dara cancels the rest | 2 | 0 | 2 | 3 | 12 and 18 |

Total credits stay at 30. Total goods stay at 5. Adding reservations to stock would count the same units twice.

## 2. Keep three identifiers separate

1. **Request**. The pair `(actor, request)` identifies one intention. Resolve the actor from the session. Normalize fields before comparing the payload with a receipt. Preserve the key and content across connection loss until the outcome is known.
2. **Lot revision**. Start with `BEGIN IMMEDIATE`. Look for a receipt before checking the revision. For a new purchase, verify the revision, seller, capacity and stored price. Move value, advance the revision and record both receipt and event before committing.
3. **Event**. The display inserts an identifier into `consumed` and changes `totals` in the same local transaction. It acknowledges only after commit. If the event repeats, insertion changes no rows and the consumer acknowledges without adding the revenue again.

Event IDs are local to one source file. The lab retains all rows. Never pair a newly created market with a previous board. For multiple worlds, include a stable source identity alongside the event ID in each delivery key. Before pruning receipts, establish a retry window and a way to reject requests from before that window.

## 3. Reproduce contention and interruption

In [race.test.js](../examples/harbor/race.test.js), each [buyer](../examples/harbor/buyer.js) owns a connection on a worker thread. Both report reading revision 1 before the start signal. Exactly one sale should complete. The other writer might encounter a busy database or a stale revision. Once both stop, retrying the losing command must return `STALE` and preserve that buyer's five credits.

A second test exits a child process with code 37 between committing the display and acknowledging the notification. The parent reopens the files and sees a duplicate delivery, revenue of 4 and one unit transferred. This exercises process termination. Physical storage failure calls for separate testing.

| Failure | Evidence | Decision |
| --- | --- | --- |
| Queue insertion aborts | No debit, transfer or receipt | Fix the write and retry the same command |
| Database busy | Write lock unavailable or commit failed | Bound retries, delay outside the game loop and consult the receipt |
| Stale revision | Listing changed since viewing | Refresh and ask the buyer to confirm a new intention |
| Board applies revision 3 before 2 | Stock at revision 3, revenue from both | Add every new event and update stock only from the highest revision |
| Board unavailable | Pending count grows | Resume small batches and watch the oldest outstanding ID |

## 4. Investigate on a consistent copy

Open a read-only copy of the market file. The demo removes temporary files on exit. For practice, use the [package example](../packages/skymp-market/README.md) with your own local path, close it and open a separate connection to a copy. The first two queries and the foreign key check should yield zero rows. The third measures delivery lag in events.

```sql
SELECT g.actor, g.sku, g.qty, coalesce(sum(l.remaining),0) AS reserved
FROM goods AS g LEFT JOIN lots AS l
  ON l.seller=g.actor AND l.sku=g.sku AND l.state='open'
GROUP BY g.actor,g.sku,g.qty
HAVING reserved > g.qty;

SELECT r.actor, r.request
FROM receipts AS r LEFT JOIN outbox AS o USING(actor,request)
WHERE o.id IS NULL;

SELECT count(*) AS pending, min(id) AS oldest FROM outbox WHERE sent=0;
PRAGMA foreign_key_check;
```

The reservation query starts with existing goods. Also look for lots without a matching inventory row when importing an older database. Restore a consistent pair of files or rebuild the display from all retained events, including acknowledged ones. `pending()` alone cannot recreate history. Isolate synchronous work on a service process or thread, measure backlog under load and limit file access to the server.

## Implementation references

- [Node.js 22.14 · DatabaseSync](https://nodejs.org/download/release/v22.14.0/docs/api/sqlite.html)
- [SQLite · Transactions](https://www.sqlite.org/lang_transaction.html)
- [SQLite · Foreign keys](https://www.sqlite.org/foreignkeys.html)
- [AWS · Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
