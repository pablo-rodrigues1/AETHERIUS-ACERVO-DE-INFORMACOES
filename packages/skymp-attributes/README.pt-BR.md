# Atributos com memória de cálculo

[English](README.md) · [Tipos](index.d.ts) · [Testes](index.test.js) · [MIT](LICENSE)

Quando dois jogadores comparam os atributos na tela, a análise precisa explicar como o valor base, o equipamento e os efeitos temporários produziram o resultado. A função devolve todos os termos usados no cálculo. Guarde os dados permanentes separadamente e refaça o cálculo quando trocar um equipamento ou expirar um efeito.

Use Node.js 22.14+ na pasta do pacote. Execute `node --test`. Salve o exemplo em `try.mjs` aqui e rode `node try.mjs`.

```js
import { evaluateAttribute } from './index.js'

const report = evaluateAttribute({base:80,min:0,max:120}, [
  {id:'oak',flat:20,bps:1500},
  {id:'bee',bps:1000}
])
console.log(report.adjusted, report.raw, report.value, report.cappedBy)
// 100 125 120 max
```

## Um cálculo

`evaluateAttribute(bounds, modifiers = [])` recebe um único atributo e até 256 termos nomeados. Use inteiros seguros. O `id` de cada modificador deve ser único, com 1 a 48 letras minúsculas ASCII, números ou hífens, começando por uma letra. Pelo menos um dos campos `flat` ou `bps` deve ser diferente de zero. Um ponto-base vale 0,01 ponto percentual.

| Etapa | Campos do relatório | Exemplo |
|---|---|---|
| Entrada permanente | `base`, `min`, `max` | 80, 0, 120 |
| Termos ordenados por ID | `terms` | bee e depois oak |
| Soma dos termos | `flat`, `bps` | +20, +2500 |
| Adição dos pontos | `adjusted` | 80 + 20 = 100 |
| Uma aplicação da taxa e arredondamento | `raw` | 100 × 12500 / 10000 = 125 |
| Aplicação dos limites | `value`, `cappedBy` | 120, max |

As taxas se somam. Os termos de +15% e +10% totalizam +25%. A multiplicação intermediária usa inteiros de precisão arbitrária. Empates de arredondamento se afastam do zero, então −1,5 vira −2. O relatório é imutável e compatível com JSON. Se o valor arredondado coincide com o limite, `cappedBy` vale `null`. O campo só identifica um limite quando o resultado teve de ser corrigido.

## Política de falhas

Limites invertidos, campos desconhecidos, IDs repetidos, taxa total inferior a −10000 pontos-base e totais fora da faixa segura geram exceções. O teto não esconde estouros numéricos. A base permanente pode ficar fora dos limites e será ajustada após os modificadores. Escolha uma unidade por atributo, valide o catálogo ao iniciar e converta valores decimais antes de chamar a função. Mantenha a memória de cálculo no servidor se houver fontes ocultas.

O [exercício de efeitos temporários](../../12-gameplay-engineering/effects.pt-BR.md) mostra como selecionar os termos em vigor. O [laboratório de alquimia](../../examples/apothecary/README.pt-BR.md) percorre o cálculo inteiro com dados fictícios.
