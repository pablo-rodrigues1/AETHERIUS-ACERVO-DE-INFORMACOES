# Ink Harbor · the missing acknowledgement

[Português](README.pt-BR.md) · [Market](../../packages/skymp-market/README.md) · [Persistence guide](../../13-database/market.md)

Dara lists five ink jars for four credits each. Ivo spends twelve of his thirty credits on three jars. The board records the sale and loses the connection before acknowledging it. Can the workshop resend both messages?

```sh
node examples/harbor/demo.js
node --test examples/harbor/harbor.test.js
```

The [script](demo.js) opens two temporary SQLite files, closes both connections at the failure point, reopens them and removes the directory at the end. The controlled shutdown lets you step through each boundary.

| Observation | Value | Meaning |
| --- | --- | --- |
| `replay` | true | The purchase returned the original receipt |
| `credits` | 18 | Only one debit of 12 |
| `delivery.repeated` | 1 | The display recognized a duplicate |
| `board[0]` | revision 2, stock 2, revenue 12 | Repeating delivery preserved the totals |
| `pending` | 0 | The market received the acknowledgement |

## Experiment

In a copy of the lab, comment out `board.accept(market.pending()[0])`. Now the board goes down before the first write. Expect `fresh: 1`, `repeated: 0` and unchanged financial figures. In [projection.js](projection.js), find the transaction shared by the delivery marker and the display update. The [out-of-order test](harbor.test.js) explains how an older revision can still carry new revenue.
