# Ruínas da Estufa · três salas, baús pessoais e economia reproduzível

[English](README.md) · [Guia de projeto](../../12-gameplay-engineering/ruins.pt-BR.md) · [Cenário](index.js)

Jardim, sótão e forno têm orçamentos de encontro separados. Cada participante possui uma recompensa lacrada por sala. Rode este laboratório local com Node.js 22.14+ na raiz do repositório. Ele dispensa arquivos do jogo e conexão de rede.

```sh
node examples/ruins/demo.js
node examples/ruins/simulate.js 24000 73
node --test examples/ruins/ruins.test.js packages/skymp-encounters/encounters.test.js packages/skymp-loot/loot.test.js
```

A [demonstração](demo.js) usa um trajeto fixo com semente 73. Ivy recebe `fragment`, `mirror` e `fragment`, totalizando 13 unidades de giz e dois prismas. Um segundo resgate retorna o mesmo recibo. Para mudar os inimigos, edite a lista de tipos e os perfis das salas em [index.js](index.js). O [planejador](../../packages/skymp-encounters/README.pt-BR.md) valida o grupo e o [compilador de recompensas](../../packages/skymp-loot/README.pt-BR.md) valida os conjuntos.

## Experimente com a mochila cheia

Rode o código como módulo ES na raiz. O sorteador de teste sempre escolhe o último bilhete desta tabela, que corresponde ao maior conjunto de itens.

```js
import assert from 'node:assert/strict'
import { openRuins } from './examples/ruins/index.js'

const run = openRuins({
  runId: 'orchard',
  roster: [{ actor: 'mia', bag: { capacity: 11, items: [{ item: 'leaf', quantity: 1 }] } }],
  pick: upper => upper - 1
})
assert.throws(() => run.claim('mia', 'garden'), /LOCKED/)
run.markCleared('garden')
assert.throws(() => run.claim('mia', 'garden'), /CAPACITY_EXCEEDED/)
run.discard('mia', [{ item: 'leaf', quantity: 1 }])
const receipt = run.claim('mia', 'garden')
assert.equal(receipt.outcome, 'mirror')
assert.equal(run.claim('mia', 'garden'), receipt)
assert.equal(run.bag('mia').items.length, 2)
```

## Responsabilidades do servidor

- `openRuins({runId, roster, pick})` recebe uma lista confiável de 1 a 8 membros com estados locais de [inventário](../../packages/skymp-inventory/README.pt-BR.md). Use identificadores únicos de expedição e de ator que sigam `^[a-z][a-z0-9-]{0,39}$`. Repetir um identificador em outra instância não recupera a anterior.
- A capacidade total de cada mochila deve comportar a maior recompensa individual. Aqui `mirror` contém 9 unidades de giz e 2 prismas, o que exige capacidade mínima de 11 unidades. Se alguma mochila for menor, a incursão falha com `BAG_TOO_SMALL` antes do primeiro sorteio. Uma mochila de capacidade suficiente pode entrar cheia. Libere espaço antes do resgate.
- `markCleared(roomId)` é um sinal reservado ao controlador para concluir a próxima sala. Todos os participantes iniciais ficam elegíveis. O servidor real decide as regras de participação e o combate nativo.
- `claim(actor, roomId)` consulta a lista e concede os itens uma única vez por ator e sala. O servidor identifica o ator pela sessão autenticada e valida sua localização. O bioma identifica a sala neste exemplo de três ambientes. Use uma chave própria por instância de sala se os biomas se repetirem.
- `bag(actor)` mostra um estado imutável. `discard(actor, stacks)` remove itens daquele personagem para liberar espaço. Restrinja as duas chamadas à sessão correspondente.

O [simulador](simulate.js) aceita de 1 a 1.000.000 de ensaios e uma semente entre 1 e 2.147.483.646, em notação decimal. Ele imprime a distribuição de giz por incursão completa por jogador. `mass / denominator` é a probabilidade teórica. `observed / trials` é a frequência observada. O sorteador com semente permite repetir o ensaio. Em produção, o servidor deve sortear de forma privada e persistir cada escolha e resgate.
