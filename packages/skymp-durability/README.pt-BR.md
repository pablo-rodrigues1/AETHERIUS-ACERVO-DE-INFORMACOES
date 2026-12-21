# Ferramentas por instância e reparos

[English](README.md) · [Tipos](index.d.ts) · [Testes](index.test.js) · [MIT](LICENSE)

Acompanhe uma ferramenta específica durante uso, reparo parcial e transferência. O servidor guarda o registro oficial. Rode `node --test` nesta pasta com Node 22.14+. Execute o exemplo aqui como módulo ES.

```js
import {createTool, wear, repairCost, repair, transferTool} from './index.js'

const rake = createTool('rake-9', 'mara', 12)
const used = wear(rake, 'mara', 0, 5)
console.log(repairCost(used, 2, 3)) // 6
const patched = repair(used, 'mara', 1, 2)
const gift = transferTool(patched, 'mara', 2, 'lee')
console.log(gift.condition, gift.owner, gift.revision) // 9 lee 3
```

| Chamada | Resultado |
|---|---|
| `createTool(serial, owner, maximum)` | Registro imutável em condição máxima e revisão zero |
| `wear(tool, owner, revision, units)` | Desconta a quantidade exata solicitada, podendo chegar a zero |
| `repairCost(tool, units, rate)` | Calcula o orçamento para uma quantidade positiva de reparo em unidades monetárias inteiras |
| `repair(tool, owner, revision, units)` | Restaura a quantidade exata se houver espaço |
| `transferTool(tool, owner, revision, recipient)` | Preserva o número de série e a condição ao trocar o dono |

Use identificadores ASCII minúsculos de 1 a 48 caracteres. Comece com uma letra ou dígito. Depois, aceite letras, dígitos, hífens e sublinhados. Os números devem ser inteiros seguros. O máximo e as quantidades devem ser positivos. O preço unitário pode ser zero. A cotação rejeita quantidades excessivas e multiplicações que extrapolam o intervalo seguro. Cada mudança aceita produz um registro com a revisão seguinte. O original continua válido como histórico.

## Persistência

Garanta a unicidade do número de série no armazenamento. Identifique o dono pela sessão, carregue o registro atual e atualize sob condição de coincidirem série, dono e revisão. Uma função pura executada sobre um registro antigo não consegue descobrir uma alteração posterior. A divergência em relação ao registro atual gera `NOT_OWNER` ou `STALE_REVISION`. Recuse o trabalho em `INSUFFICIENT_CONDITION` e apresente uma nova cotação após `EXCESS_REPAIR`. O cálculo do preço não remunera o ferreiro nem reserva saldo. Confirme pagamento, nova condição e recibo do pedido na mesma transação. A [pedreira](../../examples/quarry/README.pt-BR.md) demonstra a coordenação em memória.
