# Controle local de entrada

[English](README.md) · [Arquitetura e recuperação](../../20-architecture/operations.pt-BR.md)

Dois operadores tentam pausar a entrada em uma região fictícia. O programa local combina cinco pacotes e mostra a diferença entre uma gravação aceita e uma notificação entregue. Não exige jogo, banco ou conexão de rede.

Rode na raiz do repositório com Node.js 22.14+.

```sh
node examples/operations/index.js
node --test examples/operations/integration.test.js
```

Por padrão, a entrada começa fechada. O programa inverte a opção uma vez e termina. A primeira linha registra a mudança. A segunda contém o recibo do comando e uma nova leitura.

```json
{"receipt":{"revision":2,"delivered":true},"current":{"revision":2,"value":{"open":true}}}
```

Defina `GATE_OPEN=true` no ambiente do processo para iniciar com a entrada aberta. `GATE_LABEL` aceita `local` ou `staging`. Nomes desconhecidos com o prefixo `GATE_` interrompem a inicialização.

## Acompanhe um comando

1. A [configuração](../../packages/skymp-config/README.pt-BR.md) converte os valores do ambiente antes de criar o controle.
2. As [permissões](../../packages/skymp-permissions/README.pt-BR.md) verificam papéis definidos pelo servidor. Um operador pode alterar a entrada. A restrição bloqueia a mudança mesmo para operadores.
3. O [gerenciador de estado](../../packages/skymp-state-manager/README.pt-BR.md) rejeita edições desatualizadas antes de emitir eventos.
4. O [barramento de eventos](../../packages/skymp-event-bus/README.pt-BR.md) entrega um registro congelado a dois assinantes locais.
5. O [registro de eventos](../../packages/skymp-logger/README.pt-BR.md) aceita apenas a região, o estado e a revisão. O segundo assinante consegue atualizar uma tela mesmo se a gravação do log falhar.

## Reproduza uma falha parcial

Execute este trecho ESM na raiz do repositório com `node --input-type=module` pela entrada padrão.

```js
import { createGate } from './examples/operations/index.js'

const gate = createGate({ sink: () => { throw new Error('offline') } })
const { revision } = gate.read()
const result = await gate.set(['operator'], { expected: revision, open: true })
console.log(result.delivered, result.failures, gate.read().value.open) // false 1 true
```

A entrada já mudou. Use a revisão para reconciliar a entrega pendente. Um serviço real deve obter os papéis da conexão autenticada, consultar a regra ao admitir jogadores e persistir as mudanças entre reinicializações. O exemplo cobre apenas o comando administrativo.
