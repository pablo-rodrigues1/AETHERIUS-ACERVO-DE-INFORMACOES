# skymp-crafting

[English](README.md) · MIT · ESM · Node.js ≥22.14

Compile receitas confiáveis na inicialização. Para cada pedido, derive custos e produtos do catálogo do servidor. O resultado é um plano sem efeitos colaterais. A aplicação decide se confirma a operação.

Rode `node --test` nesta pasta. Salve o exemplo como `try.mjs` ao lado de `index.js` e execute `node try.mjs`.

```js
import { compileBook, planCraft } from './index.js'

const book = compileBook([{
  id: 'fold', maxBatch: 4,
  take: [{ item: 'sheet', quantity: 2 }],
  give: [{ item: 'card', quantity: 1 }],
  fee: 3, xp: 5
}])
const plan = planCraft(book, 'fold', 2)
console.log(plan.take[0].quantity, plan.give[0].quantity, plan.fee, plan.xp) // 4 2 6 10
```

## API

`compileBook(recipes)` exige uma lista de receitas preenchida. O resultado expõe `ids` congelados para consulta. A tabela de busca pertence à instância do módulo. Depois de carregar um catálogo de um JSON, passe o conteúdo pelo compilador outra vez. Se a atualização falhar, mantenha o último catálogo válido.

| Campo | Validação |
| --- | --- |
| `id`, `item` | Chaves de 1 a 64 letras ASCII, dígitos ou `_.:-`. Devem começar com letra ou dígito e diferenciam maiúsculas de minúsculas. |
| `take`, `give` | Ambas preenchidas. Quantidades inteiras positivas seguras e uma linha por item em cada lista. |
| `fee`, `xp` | Inteiros seguros obrigatórios a partir de zero por unidade. Zero desativa a cobrança ou a concessão. |
| `maxBatch` | Inteiro positivo seguro. Todas as multiplicações nesse limite devem gerar valores seguros. |

`planCraft(book, recipeId, count = 1)` devolve `{ take, give, fee, xp }` congelado e multiplicado pelo tamanho do lote. A quantidade deve ser um inteiro positivo seguro dentro do limite da receita. Identificador inválido ou catálogo ausente geram `TypeError`. Receita desconhecida, duplicidade, números inválidos ou lote excessivo geram `RangeError`. O planejamento percorre os itens de uma receita independentemente do tamanho do lote.

## Integração

Valide o tamanho da solicitação, as permissões do personagem, a localização, o acesso à bancada e a revisão do catálogo. Trate o lote como troca simultânea. Exija todos os insumos antes de entregar qualquer produto, incluindo ferramentas devolvidas. Pule pagamentos e concessões de XP de valor zero. Grave os quatro efeitos e um recibo juntos. A biblioteca deixa para o integrador a verificação de materiais disponíveis e a detecção de ciclos lucrativos entre receitas. Teste o catálogo com as premissas da sua economia.

Na raiz do repositório, rode `node examples/workshop/demo.js` para conferir um exemplo funcional.
