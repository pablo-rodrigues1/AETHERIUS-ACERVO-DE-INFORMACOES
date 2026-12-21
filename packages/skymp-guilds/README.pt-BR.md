# Associações, sucessão e decisões de repasse

[English](README.md) · [Tipos](index.d.ts) · [Testes](guilds.test.js)

Uma pequena associação distribui um orçamento comunitário fixo. Dois dirigentes distintos precisam concordar com um repasse para uma terceira pessoa associada. O exemplo registra compromissos em unidades internas. Nenhuma moeda externa ou item de inventário é movimentado.

Use Node.js 22.14+ e `node --test` nesta pasta. Para testar o código abaixo, salve como `trial.mjs` aqui e execute `node trial.mjs`.

```js
import { createGuild, updateGuild, roleOf } from './index.js'

let state = createGuild('readers', 'ara', 80)
const step = (actor, cmd) => {
  state = updateGuild(state, actor, state.revision, cmd)
}
step('ara', { kind: 'admit', target: 'noa' })
step('ara', { kind: 'admit', target: 'mei' })
step('ara', { kind: 'appoint', target: 'noa', role: 'steward' })
step('noa', { kind: 'propose', target: 'mei', amount: 11 })
const proposal = state.pending.proposal
step('ara', { kind: 'authorize', proposal })
console.log(roleOf(state, 'noa'), state.fund, state.awards.length) // steward 69 1
```

## Chamadas públicas

`createGuild(guild, founder, fund = 0)` começa na revisão zero com um líder e orçamento inteiro seguro não negativo. `roleOf(state, actor)` retorna `leader`, `steward`, `member` ou `null`. O identificador começa por uma letra ASCII minúscula, seguida de até 39 letras minúsculas, dígitos ou hífens.

`updateGuild(state, actor, expected, command)` retorna um novo estado imutável ou lança uma exceção antes de publicar uma mudança. Informe a revisão que a pessoa realmente viu. O exemplo curto acima tem um único escritor. Uma revisão antiga gera `STALE_GUILD`.

| Campos do comando | Autoridade e resultado |
|---|---|
| `admit`, `target` | O líder registra um novo membro. A associação comporta até 128 pessoas. |
| `appoint`, `target`, `role` | O líder promove um membro a administrador ou rebaixa um administrador a membro. |
| `dismiss`, `target` | O líder remove outra pessoa do quadro. Os repasses anteriores continuam registrados. |
| `handover`, `target` | A liderança passa a um administrador atual. O antigo líder vira membro. |
| `propose`, `target`, `amount` | Um dirigente propõe um valor inteiro seguro positivo dentro do saldo para outro membro. Só pode haver uma proposta aberta. |
| `authorize`, `proposal` | Outro dirigente, que também precisa ser diferente do beneficiário, confirma a proposta indicada. |
| `cancel`, `proposal` | Líder ou administrador pode encerrar uma proposta pendente sem gastar. |

Informe o nome do comando em `kind`. Cada mudança no quadro ou nos cargos cancela propostas pendentes. A repetição de uma aprovação não confirma uma proposta posterior, pois o número da proposta é sua revisão de criação. Um grupo com menos de três pessoas não consegue concluir um repasse. Se houver apenas dois dirigentes e um deles for o beneficiário, o líder pode nomear um terceiro dirigente. A nomeação cancela a proposta original. Reapresente a proposta e peça ao terceiro dirigente que confirme o novo identificador.

A regra contábil é `saldo + soma dos repasses = orçamento inicial`. Cada confirmação copia a lista de repasses. Use um livro de registros com índices próprios em um serviço de longa duração. Preserve os registros internos e obtenha a identidade pela sessão confiável. A biblioteca aceita objetos criados por ela no processo atual. Veja a [reconstrução do salão](../../examples/commons/README.pt-BR.md) após um reinício.
