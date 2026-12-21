# Pedreira de vidro · laboratório de alquimia local

[English](README.md) · [Implementação](index.js) · [Exercício de projeto](../../12-gameplay-engineering/effects.pt-BR.md)

Um explorador atravessa uma pedreira sob uma névoa sobrenatural de vidro. Prepare duas lentes, observe a mais forte substituir a primeira por um período e remova somente a névoa. O ciclo combina [receitas](../../packages/skymp-crafting/README.pt-BR.md), [inventário](../../packages/skymp-inventory/README.pt-BR.md), [vagas de efeitos](../../packages/skymp-effects/README.pt-BR.md) e [cálculo de atributos](../../packages/skymp-attributes/README.pt-BR.md). Os testes também usam a [fila de mensagens](../../packages/skymp-test-kit/README.pt-BR.md).

Execute na raiz do repositório com Node.js 22.14+. O exercício dispensa jogo e rede.

```sh
node examples/apothecary/demo.js
node --test examples/apothecary/lab.test.js
```

| Relógio em ms | Operação | Fontes ativas | Visão |
|---|---|---|---|
| 0 | Entrar na pedreira | fog | 45 |
| 0 | Preparar e beber amber | amber + fog | 54 |
| 1000 | Preparar e beber prism | prism + fog | 63 |
| 3000 | Vencimento de prism | amber + fog | 54 |
| 3000 | Preparar e beber rinse | amber | 72 |
| 8000 | Vencimento de amber | nenhuma | 60 |

## Reproduza uma duplicata atrasada

Na pasta do exemplo, salve o trecho em `trial.mjs` e rode `node trial.mjs`. O processo termina sem saída se as verificações passarem.

```js
import assert from 'node:assert/strict'
import { openLab, issue, tick, inspect, ownerView } from './index.js'

const start = openLab()
const brewed = issue(start, {seq:1,kind:'brew',item:'amber'})
const drink = {seq:2,kind:'drink',item:'amber'}
const dosed = issue(brewed,drink)
const before = tick(dosed,7999)
assert.equal(inspect(before).sight.adjusted,72)
assert.equal(ownerView(before).sight,54)
const expired = tick(before,8000)
assert.equal(issue(expired,drink),expired)
assert.equal(ownerView(expired).sight,45)
```

## Comandos e confiança

`openLab()` cria um ator com cinco juncos, cinco gotas de orvalho e um floco. Uma dose de amber custa dois juncos e uma gota. Prism custa um junco e um floco. Rinse custa duas gotas. `issue` aceita exatamente três campos de um objeto recebido em JSON. O próximo número de sequência deve ser o último aceito acrescido de um, começando em 1. As únicas operações são `brew` e `drink`. Repetir o último comando aceito devolve o estado atual, mesmo depois de avançar o relógio. Reutilizar o número com outro comando ou enviar um número antigo gera erro. Comandos recusados preservam a sequência.

`tick` recebe o instante absoluto do servidor. `inspect` inclui fontes ocultas e memória de cálculo. `ownerView` devolve apenas sequência, instante, IDs ativos e visão. Nunca use esses campos para deduzir a identidade do ator. O exemplo pressupõe chamadas serializadas por ator e catálogo confiável em memória. Para uso real, vincule a sessão, persista a mochila, defina uma política para os recibos após reinício e teste a apresentação visual dentro do jogo.
