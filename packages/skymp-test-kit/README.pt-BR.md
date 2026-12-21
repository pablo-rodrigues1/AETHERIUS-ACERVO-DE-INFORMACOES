# Testes de entrega com relógio controlado

[English](README.md) · [API](index.d.ts) · [MIT](LICENSE)

Reproduza mensagens atrasadas, perdidas ou repetidas no mesmo relógio lógico. Não há conexão de rede, temporizadores ou espera real. Rode `node --test` nesta pasta com Node 22.14+ ou salve o exemplo como `try.mjs` aqui e rode `node try.mjs`.

```js
import { timeline } from './index.js'

const q = timeline({ start: 100, capacity: 8 })
q.send({ rev: 1 }, [40, 45])
q.send({ rev: 2 }, [5])
q.send({ rev: 3 }, [])
const [timeout] = q.send({ rev: 4 }, [90])
q.cancel(timeout)
console.log(q.advance(10).map(m => m.body.rev)) // [2]
console.log(q.advance(35).map(m => m.body.rev)) // [1, 1]
console.log(q.now, q.pending)                   // 145 0
```

`timeline({start:0, capacity:1024})` cria uma fila isolada. A capacidade é um número positivo de entregas pendentes. Use inteiros seguros não negativos em milissegundos. `send(body, delays=[0])` clona a mensagem por entrega com [structuredClone](https://nodejs.org/api/globals.html#structuredclonevalue-options), agenda as cópias a partir de `now` e devolve seus identificadores. Uma lista vazia descarta a mensagem. Prefira JSON simples. Falha ao clonar, estouro de capacidade ou atraso inválido preservam a fila.

`cancel(id)` indica se removeu uma cópia pendente. `advance(ms)` avança o relógio e retira todos os registros `{id, at, body}` vencidos em ordem de horário, com desempate pela ordem de inserção. Use `advance(0)` para entregas já vencidas. Os identificadores distinguem **entregas**. Mantenha a identificação do pedido no corpo para reconhecer duplicatas. O simulador não estima perdas, tempo real nem escalonamento de threads. Cada inserção ordena a fila, então limite seu tamanho. O [teste de reinício](../../tests/replay.test.js) verifica que uma cópia atrasada não cobra a taxa duas vezes.
