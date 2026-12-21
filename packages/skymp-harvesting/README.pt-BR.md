# Pontos de coleta com reservas por tempo

[English](README.md) · [Tipos](index.d.ts) · [Testes](index.test.js) · [MIT](LICENSE)

Reserve uma unidade antes de iniciar a animação de coleta. Um trabalhador inativo não retém o recurso indefinidamente. A biblioteca recebe o relógio inteiro do servidor e retorna estados imutáveis. Execute `node --test` nesta pasta com Node 22.14+. Rode o exemplo como módulo ES na mesma pasta.

```js
import {createNode, reserve, harvest, advanceNode} from './index.js'
const rules = {capacity: 5, slots: 2, quota: 2, cycleMs: 30000,
  workMs: 400, graceMs: 200, cooldownMs: 500}
const initial = createNode(rules)
const a = reserve(initial, 'lee', 100)
const b = reserve(a.node, 'mia', 100)
const next = harvest(b.node, 'lee', a.ticket.id, 500)
console.log(next.stock, next.tickets.length) // 4 1
console.log(advanceNode(next, 700).tickets.length) // 0
```

## Regras

Informe os sete campos com inteiros seguros positivos. A recarga aceita zero para desativá-la. Respeite `slots ≤ capacity`, `quota ≤ capacity` e `workMs < cycleMs`.

| Campo | Efeito |
|---|---|
| `capacity` | Estoque logo após a renovação |
| `slots` | Reservas simultâneas, uma por personagem |
| `quota` | Máximo de coletas concluídas por personagem no ciclo |
| `cycleMs` | Período fixo entre renovações a partir do início informado |
| `workMs` | Espera antes de liberar a retirada |
| `graceMs` | Janela de retirada após o trabalho, limitada ao fim do ciclo |
| `cooldownMs` | Espera após a coleta bem-sucedida, preservada na virada do ciclo |

## Chamadas

- `createNode(rules, start = 0)` determina o primeiro prazo. `advanceNode(node, now)` vence reservas e recargas, renova o estoque e zera as cotas na virada. Salta vários ciclos vazios de uma vez. Nunca passe um instante anterior.
- `reserve(node, actor, now)` retorna `{node, ticket}`. Há no máximo `stock - tickets.length` unidades livres. Os identificadores aceitam de 1 a 48 letras ASCII minúsculas, dígitos, hífens ou sublinhados, iniciando por letra ou dígito.
- `harvest(node, actor, ticketId, now)` consome uma única reserva, apenas quando `readyAt ≤ now < expiresAt`. `cancel(node, actor, ticketId, now)` a libera. Ambas devolvem um novo estado. Cada reserva aceita incrementa a sequência, ainda que seja cancelada depois.

Uma reserva desconhecida ou vencida gera `UNKNOWN_TICKET`. Uma tentativa de reservar duas vezes gera `ALREADY_RESERVED`. Um pedido muito perto da renovação gera `WINDOW_CLOSING`. Uma falha mantém intacto o estado original. Para preservar o vencimento mesmo se a ação falhar, avance o relógio separadamente.

## Limites

Indicado para pontos pequenos em um único processo. Cada transição percorre listas de reservas ativas, consumo no ciclo e recargas pendentes. Apenas estados emitidos pela mesma instância do módulo são aceitos. Mantenha uma única referência atual por ponto e serialize as escritas. Um estado antigo ainda pode gerar um resultado divergente. Para persistir o mundo, reproduza os comandos aceitos desde um marco confiável com a mesma origem temporal ou implemente as transições em uma transação. Vincule a reserva ao ponto e à sessão no adaptador. Consulte o [exercício da pedreira](../../12-gameplay-engineering/quarry.pt-BR.md).
