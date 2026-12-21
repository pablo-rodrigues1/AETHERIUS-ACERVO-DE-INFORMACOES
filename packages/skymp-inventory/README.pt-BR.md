# skymp-inventory

[English](README.md) · MIT · ESM · Node.js ≥22.14

Troque itens empilháveis em uma bolsa com capacidade fixa. A capacidade conta **unidades**. Dois rolos de papel ocupam duas unidades, mesmo que a interface desenhe um só ícone. O módulo funciona sem dependências ou conexão com o jogo.

Nesta pasta, rode `node --test`. Salve o exemplo como `try.mjs` ao lado de `index.js` e execute `node try.mjs`.

```js
import { createInventory, exchange, countItem } from './index.js'

const bag = createInventory(2, [{ item: 'paper', quantity: 2 }])
const next = exchange(bag, {
  take: [{ item: 'paper', quantity: 2 }],
  give: [{ item: 'envelope', quantity: 1 }]
})
console.log(countItem(next, 'envelope'), countItem(bag, 'paper')) // 1 2
```

## Contrato

| Função | Resultado |
| --- | --- |
| `createInventory(capacity, items = [])` | Estado imutável validado. Use o mesmo construtor ao carregar um salvamento. |
| `countItem(inventory, item)` | Quantidade para uma chave válida. Se ausente, devolve zero. |
| `exchange(inventory, { take, give })` | Novo estado ou exceção. Cada lista omitida equivale a uma lista vazia. |

As chaves têm de 1 a 64 letras ASCII, dígitos ou `_.:-`, começando por letra ou dígito. Maiúsculas e minúsculas são distintas. Capacidade e quantidades são inteiros positivos seguros em JavaScript. Cada lista admite uma linha por chave. Um mesmo item pode aparecer nos dois lados da troca.

A função valida a bolsa de origem, desconta **todos** os custos, credita os produtos e confere a capacidade final. Tentar consumir uma ferramenta ausente e devolvê-la no mesmo pedido gera `INSUFFICIENT_ITEMS`. Saldos zerados desaparecem. Uma chave inválida gera `TypeError`. Pilhas duplicadas, estouro aritmético, falta de material ou excesso de capacidade geram `RangeError`. Em caso de erro, preserve o estado anterior.

## Limites de integração

Defina os identificadores e as quantidades no servidor. Modele propriedades individuais, como durabilidade e encantamentos, em outra estrutura. A chave representa unidades intercambiáveis. Preserve cada item único separadamente. Grave o estado verificando a revisão do personagem antes de enviar mudanças ao cliente. Repetir a troca sobre uma versão mais nova pode cobrar duas vezes.

Cada operação percorre as listas de entrada. Em uma economia grande, separe os inventários por dono e recipiente. Na raiz do repositório, execute a integração dos quatro módulos com `node examples/workshop/demo.js`.
