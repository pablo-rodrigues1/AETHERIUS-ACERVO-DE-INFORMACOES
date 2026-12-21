# Sorteio de conjuntos de recompensas por peso

[English](README.md) · [Tipos](index.d.ts) · [Laboratório das ruínas](../../examples/ruins/README.pt-BR.md) · [MIT](LICENSE)

Sorteie um conjunto imutável por chamada e calcule quantidades esperadas sem rodar uma simulação. O módulo funciona sem dependências externas. Execute `node --test` nesta pasta com Node.js 22.14+. Teste o código abaixo como módulo ES neste diretório.

```js
import assert from 'node:assert/strict'
import { compileLoot, drawLoot, describeLoot } from './index.js'

const table = compileLoot([
  { id: 'empty', weight: 2, give: [] },
  { id: 'pair', weight: 3, give: [{ item: 'pearl', quantity: 2 }] }
])
assert.deepEqual(describeLoot(table), [{ item: 'pearl', chance: 3 / 5, mean: 6 / 5 }])
assert.equal(drawLoot(table, () => 1).id, 'empty')
assert.equal(drawLoot(table, upper => upper - 1).id, 'pair')
```

## Contrato

| Chamada | Resultado |
|---|---|
| `compileLoot(rows)` | Tabela imutável com `entries` e total de `tickets`. Copia os dados e calcula os limites superiores exclusivos uma vez. |
| `drawLoot(table, pick)` | Chama o sorteador uma vez com o total. A busca binária devolve o resultado correspondente àquele bilhete inteiro. |
| `describeLoot(table)` | Registros imutáveis na ordem da primeira aparição. `chance` é a probabilidade de receber qualquer quantidade daquele item. `mean` considera também os resultados vazios. |

Cada tabela admite de 1 a 256 resultados. Uma linha exige `id` único, `weight` inteiro de 1 a 1.000.000 e `give` com até 32 pilhas distintas. Uma pilha contém `item` e `quantity` inteira de 1 a 1.000.000. As chaves começam com letra ASCII ou dígito e admitem letras, dígitos, sublinhado, ponto, dois-pontos e hífen até 64 caracteres. Uma lista vazia também ocupa bilhetes. Resultados diferentes podem conceder o mesmo item.

## Integração

O sorteador recebe `upperExclusive` e devolve um inteiro de zero até `upperExclusive - 1`. Na tabela acima, os bilhetes 0 e 1 ficam vazios e os bilhetes 2 a 4 concedem duas pérolas. Com bilhetes equiprováveis, cada resultado recebe sua fração do peso total. O servidor deve fornecer seu próprio sorteador confiável. Nunca aceite o bilhete de uma mensagem do jogador. As funções acima testam os limites dos intervalos.

Mantenha a tabela compilada dentro do processo. Serializar em JSON perde o índice interno. Salve as linhas originais com versão e recompile ao carregar. Tabela malformada, referência forjada ou bilhete fora da faixa geram exceção antes da entrega. Guarde a escolha por chave de resgate antes de verificar a capacidade para preservar o prêmio ao reconectar. Consulte o [guia de entrega](../../12-gameplay-engineering/ruins.pt-BR.md).
