# skymp-logger · Registro estruturado de eventos

[English](README.md) · [Exemplo integrado](../../examples/operations/README.pt-BR.md)

Com Node.js 22.14+ e sem dependências, execute `node --test` nesta pasta. Salve o exemplo como `demo.mjs` ao lado de `index.js` e rode `node demo.mjs`.

```js
import { createLogger } from './index.js'

const lines = []
const logger = createLogger({
  fields: ['durationMs', 'ok'],
  now: () => 42,
  sink: line => lines.push(line)
})
await logger.log('info', 'save.complete', { durationMs: 7, ok: true, player: 'omitted' })
console.log(JSON.parse(lines[0]).data) // { durationMs: 7, ok: true }
```

## Contrato de registro

`createLogger({ fields, minLevel, now, sink })` aceita opções facultativas. `await logger.log(level, event, details)` passa uma string JSON com `time`, `level`, `event` e `data` ao destino. Por padrão, cada chamada imprime uma linha. Para gravar em arquivo, acrescente a quebra de linha no destino. O relógio usa `Date.now` em milissegundos.

Os níveis crescem na ordem `debug`, `info`, `warn` e `error`. O mínimo padrão é `info`. Entradas filtradas retornam falso. Gravações bem-sucedidas retornam verdadeiro. Níveis inválidos, eventos inválidos que passam pelo filtro e falhas do destino rejeitam a promessa.

## Seleção de campos

A lista começa vazia. Escolha até 32 nomes. Eventos e nomes de campos começam com uma letra ASCII e aceitam letras, dígitos, ponto, sublinhado ou hífen, até 64 caracteres. Só entram propriedades próprias de dados escalares enumeráveis. Strings com mais de 256 unidades UTF-16, acessores, objetos e números não finitos são omitidos.

Use nomes de evento constantes e medidas numéricas. Um campo permitido ainda pode conter texto sensível. Evite conversas, identificadores de conta, credenciais ou corpos de requisição. Aplique regras de retenção no destino. Aguarde cada gravação para manter a ordem na tarefa. Decida como tratar ou repetir uma gravação se o destino estiver indisponível.

## Uso em outro projeto

Na raiz do projeto consumidor, use `npm install /caminho/para/acervo/packages/skymp-logger` e troque `./index.js` por `@aetherius-labs/skymp-logger`. Os tipos estão em [index.d.ts](index.d.ts). O código deste pacote usa a licença [MIT](LICENSE).
