# skymp-state-manager · Estado com controle de revisão

[English](README.md) · [Exemplo integrado](../../examples/operations/README.pt-BR.md)

Com Node.js 22.14+ e sem dependências, execute `node --test` nesta pasta. Salve o exemplo como `demo.mjs` ao lado de `index.js` e rode `node demo.mjs`.

```js
import { StateManager, ConflictError } from './index.js'

const store = new StateManager()
const first = store.write('room', 0, { seats: 3 })
const edit = store.read('room')
edit.value.seats--
store.write('room', edit.revision, edit.value)
try {
  store.remove('room', first)
} catch (error) {
  if (!(error instanceof ConflictError)) throw error
  console.log(error.actual, store.read('room').value.seats) // 2 2
}
```

## Uma gravação por revisão observada

Uma solicitação lê a sala, realiza trabalho assíncrono e envia a revisão lida junto com o novo valor. Se outra operação gravar nesse intervalo, a primeira revisão perde a validade. A conferência e a gravação final são síncronas na mesma instância.

| Operação | Resultado |
| --- | --- |
| `read(key)` | Cópia de `{ revision, value }` ou `undefined` se ausente |
| `write(key, expected, value)` | Nova revisão positiva. Use 0 para exigir ausência |
| `remove(key, expected)` | Verdadeiro ao remover. Ausência com revisão esperada 0 retorna falso |
| `size` | Quantidade de chaves ativas |

Uma divergência lança `ConflictError` com `expected` e `actual`. Leia de novo e reavalie a regra de negócio antes de tentar gravar. O contador avança para todas as chaves da instância. Uma chave recriada não aceita a revisão positiva anterior. Zero verifica apenas a ausência atual.

## Dados e limites

Chaves aceitam de 1 a 128 unidades UTF-16. Armazene valores JSON finitos, listas sem lacunas e objetos simples com propriedades de dados próprias, enumeráveis e de nome textual. A leitura e a gravação copiam os dados aninhados. O módulo rejeita acessores, ciclos, instâncias de classe, memória compartilhada, profundidade acima de 32 e mais de 10.000 valores. Referências repetidas viram cópias separadas. Limite o tamanho em bytes antes da gravação.

Remova a sessão na desconexão. Reiniciar o processo apaga os dados e reinicia a sequência. Não reutilize revisões entre instâncias nem aceite uma chave enviada pelo cliente como prova de posse. Operações entre várias contas e gravações duráveis pedem um banco transacional.

## Uso em outro projeto

Na raiz do projeto consumidor, use `npm install /caminho/para/acervo/packages/skymp-state-manager` e troque `./index.js` por `@aetherius-labs/skymp-state-manager`. Os tipos estão em [index.d.ts](index.d.ts). O código deste pacote usa a licença [MIT](LICENSE).
