# skymp-config · Configuração validada do ambiente

[English](README.md) · [Exemplo integrado](../../examples/operations/README.pt-BR.md)

Com Node.js 22.14+ e sem dependências, execute `node --test` nesta pasta. Salve o exemplo como `demo.mjs` ao lado de `index.js` e rode `node demo.mjs`.

```js
import { parseConfig } from './index.js'

const config = parseConfig({
  LIMIT: { type: 'integer', min: 1, max: 80 },
  READY: { type: 'boolean', default: false },
  REGION: { type: 'enum', values: ['north', 'south'] }
}, { GATE_LIMIT: '20', GATE_REGION: 'north' }, 'GATE_')
console.log(config.LIMIT, config.READY, config.REGION) // 20 false north
```

## Contrato de inicialização

`parseConfig(schema, source, prefix?)` lê um objeto como `process.env`. O resultado é congelado e traz nomes sem o prefixo. Uma chave sem valor padrão é obrigatória. `undefined` indica ausência. A entrada aceita apenas strings. Valores padrão já devem ter o tipo final e atender às restrições mesmo se houver substituição.

| Regra | Valores aceitos |
| --- | --- |
| `integer` | Inteiro decimal seguro, sinal negativo opcional, sem zeros de preenchimento. Limites inclusivos opcionais `min` e `max` |
| `boolean` | Exatamente `true` ou `false` |
| `enum` | Correspondência exata com uma opção da lista de textos `values` |
| `string` | Texto com algum caractere além de espaços. O valor original é preservado |

Declare nomes ASCII em maiúsculas com até 64 caracteres, iniciando com uma letra e seguindo com letras, dígitos ou sublinhados. O prefixo padrão é `SKYMP_` e o último caractere precisa ser um sublinhado. Uma chave desconhecida com esse prefixo exato gera erro. Os demais nomes são ignorados. Separe os serviços por prefixos diferentes.

## Implantação

Faça a leitura antes de abrir conexões. Um erro de digitação interrompe a inicialização sem imprimir o valor recebido. Para recarregar, valide toda a nova configuração antes de trocar a atual. Confira relações entre campos à parte, como o conflito entre duas portas. Evite imprimir segredos. A biblioteca não lê arquivos nem altera o ambiente.

## Uso em outro projeto

Na raiz do projeto consumidor, use `npm install /caminho/para/acervo/packages/skymp-config` e troque `./index.js` por `@aetherius-labs/skymp-config`. Os tipos estão em [index.d.ts](index.d.ts). O código deste pacote usa a licença [MIT](LICENSE).
