# Planejamento de encontros com orçamento por sala

[English](README.md) · [Tipos](index.d.ts) · [Laboratório das ruínas](../../examples/ruins/README.pt-BR.md) · [MIT](LICENSE)

Monte um grupo de inimigos dentro do limite de pontos e vagas de uma sala. Rode `node --test` nesta pasta com Node.js 22.14+. Experimente o código abaixo como módulo ES neste diretório.

```js
import assert from 'node:assert/strict'
import { planEncounter } from './index.js'

const roster = [
  { id: 'tortoise', cost: 6, limit: 1, biomes: ['pond'] },
  { id: 'heron', cost: 5, limit: 2, biomes: ['pond', 'pier'] }
]
const plan = planEncounter(roster, { biome: 'pond', budget: 10, slots: 2 })
assert.deepEqual(plan.members, [{ id: 'heron', cost: 5, quantity: 2 }])
assert.equal(plan.left, 0)
assert.equal(plan.count, 2)
```

Escolher a tartaruga mais cara primeiro gasta seis pontos e deixa quatro ociosos. Duas garças usam o orçamento inteiro. `planEncounter` maximiza o gasto e depois minimiza a quantidade de atores. Se o empate persistir, mantém a primeira solução encontrada ao percorrer os tipos pela ordem crescente do identificador, gastos anteriores em ordem decrescente e quantidades crescentes. Reordenar o catálogo preserva o resultado.

## Limites de entrada e saída

| Entrada | Limite |
|---|---|
| Catálogo | 1 a 32 tipos com identificadores únicos |
| `id` e `biome` | Uma letra ASCII minúscula seguida de até 39 letras minúsculas, dígitos ou hífens |
| `cost` / `limit` | 1 a 1.024 pontos por ator e 1 a 12 atores do tipo |
| `biomes` | 1 a 32 habitats distintos por tipo |
| Sala | `budget` inteiro de 0 a 1.024 e `slots` de 0 a 12 |

Todas as contagens de pontos e atores são inteiras. O módulo valida cada linha, inclusive tipos indisponíveis para aquela sala. A saída é um registro imutável com `biome`, `spent`, `left`, `count` e `members` agrupados por `id` com `cost` unitário e `quantity`. Uma entrada válida sem combinação possível devolve um plano vazio. Defina a política do servidor para essa sala antes de liberar recompensas.

## Complexidade e limites

Para cada tipo, percorra os totais de gasto anterior em ordem decrescente. Manter apenas o grupo mais curto por total é seguro enquanto os limites futuros dependerem somente das vagas e dos pontos restantes. O algoritmo examina até `tipos × (orçamento + 1) × vagas` extensões. Cada alteração aceita copia até `vagas` entradas agrupadas. Use na preparação do conteúdo ou criação da instância. Reaproveite os planos por versão de catálogo e perfil de sala. Chefes obrigatórios, bônus entre pares, rotas e pontos de criação exigem lógica adicional. Consulte o [guia de salas e entrega](../../12-gameplay-engineering/ruins.pt-BR.md).
