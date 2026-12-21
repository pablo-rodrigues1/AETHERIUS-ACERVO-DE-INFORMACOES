# Acesso temporário a uma moradia

[English](README.md) · [Tipos](index.d.ts) · [Testes](tenancy.test.js)

Decida separadamente se um visitante pode entrar na casa ou movimentar itens no depósito. O titular pode fazer as duas coisas. A chave vence no horário marcado mesmo que nenhum temporizador rode e nenhum comando novo chegue.

Use Node.js 22.14+ nesta pasta. Rode `node --test`. Para testar o código abaixo, salve em `trial.mjs` ao lado de `index.js` e execute `node trial.mjs`.

```js
import { createTenancy, updateTenancy, canUse } from './index.js'

const base = createTenancy('loft', 'lia')
const invited = updateTenancy(base, 'lia', 0, 100, {
  kind: 'grant', holder: 'kai', until: 300, store: false
})
console.log(canUse(invited, 'kai', 'visit', 299)) // true
console.log(canUse(invited, 'kai', 'store', 299)) // false
console.log(canUse(invited, 'kai', 'visit', 300)) // false
const transferred = updateTenancy(invited, 'lia', 1, 400, {
  kind: 'transfer', holder: 'ena'
})
console.log(transferred.keys.length) // 0
```

## Interface

| Chamada | Comportamento |
|---|---|
| `createTenancy(house, owner)` | Cria um registro imutável na revisão 0, tempo 0 e sem chaves para visitantes. |
| `updateTenancy(state, actor, expected, now, command)` | Confere o titular e a revisão atual. Retorna um registro imutável novo a cada gravação bem-sucedida. |
| `canUse(state, actor, action, now)` | Verifica `visit` ou `store` sobre o registro atual e a hora do servidor. Ações desconhecidas retornam falso. |

Identificadores têm de 1 a 40 letras ASCII minúsculas, dígitos ou hífens e começam por letra. Use milissegundos inteiros seguros, não negativos, com um relógio comum do servidor. Uma hora anterior à última gravação aceita gera `BAD_CLOCK`. A leitura não altera o estado, então o servidor também precisa impedir que o relógio recue entre consultas.

- `{kind:'grant', holder, until, store}` emite ou substitui uma chave. O vencimento deve estar no futuro. Use um booleano para depósito. Um novo convite só para visita retira a permissão anterior de depósito.
- `{kind:'revoke', holder}` remove uma chave vigente. Uma chave ausente ou vencida gera `NO_LIVE_KEY`. Entradas vencidas podem aparecer em `keys` até a próxima edição aceita. Decida o acesso com `canUse`.
- `{kind:'transfer', holder}` troca o titular e elimina todas as chaves, inclusive as vigentes. O antigo titular perde o acesso implícito.

O limite é de 64 visitantes com chave vigente. Uma revisão antiga gera `STALE_TENANCY`. Recarregue o estado atual e deixe o titular reavaliar a operação. Repetir automaticamente com a nova revisão pode restaurar uma permissão que ele pretendia revogar.

## Limites

A biblioteca roda em um processo. Mantenha uma única referência oficial por casa. Uma instância anterior continua válida como registro histórico. Uma cópia JSON simples não serve como objeto de estado. Reconstrua o estado com eventos confiáveis ou implemente armazenamento persistente com versão em um adaptador separado. O [exemplo do salão](../../examples/commons/README.pt-BR.md) demonstra reconstrução e revogação automática após mudar o quadro de associados.
