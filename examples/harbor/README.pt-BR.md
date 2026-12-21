# Porto das Tintas · a confirmação perdida

[English](README.md) · [Mercado](../../packages/skymp-market/README.pt-BR.md) · [Guia de persistência](../../13-database/market.pt-BR.md)

Dara anuncia cinco tintas a quatro créditos. Ivo compra três com seus 30 créditos. O painel registra a venda e perde a conexão antes de confirmar a entrega. A oficina quer saber se pode reenviar as duas mensagens.

```sh
node examples/harbor/demo.js
node --test examples/harbor/harbor.test.js
```

O [roteiro](demo.js) abre dois arquivos SQLite temporários, fecha as conexões no ponto de falha e reabre ambos. No final remove a pasta. O encerramento é controlado para que você possa depurar cada passo.

| Campo observado | Valor | Interpretação |
| --- | --- | --- |
| `replay` | true | A mesma compra recuperou o recibo |
| `credits` | 18 | Um único débito de 12 |
| `delivery.repeated` | 1 | O painel reconheceu o evento repetido |
| `board[0]` | revisão 2, saldo 2, receita 12 | A repetição conservou os totais |
| `pending` | 0 | O mercado recebeu a confirmação |

## Experimento

Em uma cópia do laboratório, substitua a linha `board.accept(market.pending()[0])` por um comentário. O painel cairá antes da primeira gravação. Espere `fresh: 1`, `repeated: 0` e os mesmos valores financeiros. Depois abra [projection.js](projection.js) e observe onde o marcador de entrega e a atualização do painel compartilham uma transação. O [teste de ordem invertida](harbor.test.js) mostra por que uma revisão menor ainda pode trazer receita inédita.
