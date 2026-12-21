# skymp-permissions · Papéis no servidor

[English](README.md) · [Exemplo integrado](../../examples/operations/README.pt-BR.md)

Com Node.js 22.14+ e sem dependências, execute `node --test` nesta pasta. Salve o exemplo como `demo.mjs` ao lado de `index.js` e rode `node demo.mjs`.

```js
import { compilePolicy } from './index.js'

const policy = compilePolicy({
  reader: { allow: ['report.view'] },
  editor: { inherits: ['reader'], allow: ['report.resolve'] },
  suspended: { deny: ['report.resolve'] }
})
console.log(policy.can(['editor'], 'report.view')) // true
console.log(policy.can(['editor', 'suspended'], 'report.resolve')) // false
```

## Decisões

`compilePolicy(rules)` aceita até 128 papéis nomeados. Cada papel pode ter três listas. `inherits` indica papéis dos quais herdar permissões. `allow` e `deny` contêm identificadores exatos de ações. Nomes começam com uma letra ASCII minúscula e aceitam letras minúsculas, dígitos, ponto, sublinhado ou hífen, até 64 caracteres. Curingas não são aceitos.

O compilador resolve toda a herança em conjuntos. Pais inexistentes, ciclos, listas inválidas e campos desconhecidos provocam erro de compilação. Compile uma proposta de configuração confiável antes de substituir a política em uso. Mudanças nas listas originais não afetam a política compilada.

`policy.can(roles, action)` retorna um booleano. Uma ação inválida, um papel desconhecido ou qualquer proibição correspondente retorna falso. Caso contrário, ao menos uma permissão direta ou herdada precisa coincidir. Um papel filho não consegue remover uma proibição herdada.

## Integração no servidor

Obtenha os papéis da sessão autenticada a cada operação sensível. Fixe o nome da ação na função que a executa. Confira separadamente a posse do objeto, a região e o estado atual do recurso antes de gravar. Atualize as sessões após revogações. Mantenha a versão da política e o motivo da recusa nos registros operacionais e retorne um erro genérico ao cliente.

## Uso em outro projeto

Na raiz do projeto consumidor, use `npm install /caminho/para/acervo/packages/skymp-permissions` e troque `./index.js` por `@aetherius-labs/skymp-permissions`. Os tipos estão em [index.d.ts](index.d.ts). O código deste pacote usa a licença [MIT](LICENSE).
