# Efeitos temporários com relógio lógico

[English](README.md) · [Tipos](index.d.ts) · [Testes](index.test.js) · [MIT](LICENSE)

Um efeito mais fraco pode voltar quando o mais forte acaba. Preserve cada fonte com o prazo original e selecione os efeitos em vigor a cada projeção. O servidor fornece o tempo em milissegundos inteiros. A biblioteca não inicia temporizadores.

Rode `node --test` com Node.js 22.14+ nesta pasta. Salve o exemplo em `try.mjs` aqui e execute `node try.mjs`.

```js
import { createEffects, applyEffect, advanceTo, dispel, selectEffects } from './index.js'

let state = createEffects([{group:'aura',slots:1}], 10)
state = applyEffect(state, {id:'mist',source:'lake',group:'aura',priority:2,durationMs:500})
state = applyEffect(state, {id:'star',source:'tower',group:'aura',priority:7,durationMs:100})
console.log(selectEffects(state).active[0].id) // star
state = advanceTo(state,110)
console.log(selectEffects(state).active[0].id) // mist
console.log(dispel(state,{source:'lake',group:'aura'}).rows.length) // 0
```

## API

| Chamada | Contrato |
|---|---|
| `createEffects(limits, now = 0)` | De 1 a 64 grupos únicos, cada um com 1 a 128 vagas inteiras. Devolve um estado imutável com `now`, `limits` e `rows`. |
| `applyEffect(state, grant)` | Informe identificador exclusivo, origem, grupo, prioridade e duração positiva em milissegundos. O vencimento é `now + durationMs`. Renovar a mesma identidade mantém o prazo mais distante. |
| `advanceTo(state, timeMs)` | Use tempo lógico absoluto sem retrocesso. Remove as linhas cujo `until` é menor ou igual ao instante indicado. |
| `dispel(state, filter)` | Remove efeitos ativos e suprimidos que atendem a **todos** os campos informados entre `id`, `source` e `group`. Um filtro vazio é inválido. |
| `selectEffects(state)` | Devolve listas de efeitos ativos e suprimidos. Preenche as vagas da maior para a menor prioridade e desempata por ID crescente. |

Os nomes seguem `^[a-z][a-z0-9-]{0,47}$`. A prioridade é um inteiro de −32768 a 32767. Os tempos são inteiros seguros não negativos. Um estado aceita até 128 efeitos, contando os suprimidos. A resolução ordena uma lista, portanto considere custo de O(n log n) por chamada. Cada operação valida os dados anteriores. As transições devolvem novos estados serializáveis em JSON.

## Limites de integração

- Os efeitos suprimidos continuam envelhecendo. Para acumular duas instâncias em um grupo com duas vagas, conceda IDs diferentes. Mudar a fonte, o grupo ou a prioridade de um ID ainda vigente gera conflito.
- Recarregue o estado no instante lógico original e avance depois da validação. Uma linha já expirada na hora em que foi salva indica estado inválido.
- A segunda concessão em um momento posterior pode estender o prazo. Identifique pedidos repetidos no servidor antes da concessão, especialmente após reconexão.
- O servidor controla fontes permitidas, durações e conteúdo. Confira os IDs salvos com a revisão correta do catálogo. A validação estrutural não autentica os dados.
- Consulte o [exercício integrado](../../12-gameplay-engineering/effects.pt-BR.md) e o [laboratório executável](../../examples/apothecary/README.pt-BR.md).
