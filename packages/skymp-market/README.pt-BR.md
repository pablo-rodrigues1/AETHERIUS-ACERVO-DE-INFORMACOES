# Mercado de consignação em SQLite

[English](README.md) · MIT · Node 22.14+ · [Tipos](index.d.ts) · [Testes](market.test.js)

A tinta anunciada continua no inventário do vendedor. A coluna calculada `reserved` mostra quanto ficou comprometido. Uma venda transfere unidades e créditos na mesma transação. Cancelar libera apenas as unidades restantes.

## Primeira compra

Execute o trecho como módulo ES a partir da raiz do repositório. Para persistir, troque `:memory:` pelo caminho local de um banco novo e exclusivo do laboratório. Na próxima abertura, passe só o caminho. A API síncrona usa `node:sqlite`.

```js
import { openMarket } from './packages/skymp-market/index.js'
const m = openMarket(':memory:', [
  { actor: 'ara', credits: 0, capacity: 3, goods: [{ sku: 'ink', qty: 3 }] },
  { actor: 'lia', credits: 9, capacity: 2, goods: [] }
])
try {
  const lot = m.execute('ara', { kind: 'list', request: 'fog', sku: 'ink', qty: 3, unit: 4 })
  const order = { kind: 'buy', request: 'hull', listing: lot.listing, revision: 1, qty: 2 }
  console.log(m.execute('lia', order).total)    // 8
  console.log(m.execute('lia', order).replay)   // true
  m.execute('ara', { kind: 'cancel', request: 'end', listing: lot.listing, revision: 2 })
  console.log(m.read('ara').goods)              // [{ sku: 'ink', qty: 1, reserved: 0 }]
} finally {
  m.close()
}
```

## Adaptar ao seu mundo

- O servidor identifica o ator e escolhe o arquivo. Passe dados JSON simples a `execute`. Identificadores têm até 48 caracteres, começam com letra minúscula e aceitam letras minúsculas ASCII, dígitos, hífen e sublinhado.
- `listings()` expõe os lotes abertos. A compra inclui revisão e quantidade, o preço vem do lote. Limite de 10 mil unidades por lote e 100 mil créditos por unidade. Capacidade conta unidades de todos os produtos.
- `STALE` pede nova leitura e confirmação. Se a resposta se perder, repita o pedido original. Um sucesso anterior devolve o recibo histórico com `replay: true`. Usar sua chave para outra operação produz `REQUEST_CONFLICT`. Falhas não reservam a chave.
- `pending(50)` devolve até 50 eventos, com limite configurável de 1 a 200. Chame `acknowledge(id)` após o consumidor confirmar o armazenamento. Exponha esses métodos só ao processo de entrega.

Rode `node --test packages/skymp-market/market.test.js` na raiz. O pacote trabalha com um único arquivo local, contas iniciais fixas e sem expiração de recibos. Mantenha I/O síncrona fora do ciclo de atualização do jogo. Não há ligação automática com inventários externos.
