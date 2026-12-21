# skymp-event-bus · Eventos locais ordenados

[English](README.md) · [Exemplo integrado](../../examples/operations/README.pt-BR.md)

Com Node.js 22.14+ e sem dependências, execute `node --test` nesta pasta. Salve o exemplo como `demo.mjs` ao lado de `index.js` e rode `node demo.mjs`.

```js
import { EventBus } from './index.js'

const bus = new EventBus()
const session = new AbortController()
bus.on('area.enter', ({ zone }) => console.log(zone), { signal: session.signal })
bus.on('area.enter', async () => console.log('welcome'), { once: true })

console.log(await bus.emit('area.enter', { zone: 'harbor' })) // 2
session.abort()
console.log(bus.count('area.enter')) // 0
```

## Contrato

Use o barramento para reações locais após uma mudança de estado. No exemplo, uma assinatura acompanha a conexão. Guarde o controlador no servidor e cancele-o ao desconectar.

- `on(name, handler, { once?, signal? })` registra uma assinatura independente e retorna `off()`. A função retorna verdadeiro apenas na primeira remoção efetiva. Um sinal já cancelado impede o registro.
- `count(name)` informa quantas assinaturas existem. O nome precisa ser uma string com algum caractere além de espaços.
- `await emit(name, payload)` percorre uma cópia da lista na ordem de inscrição. Cada função termina antes da próxima. Remoções valem imediatamente e novas assinaturas só participam da próxima emissão. Com `once`, a remoção ocorre antes da chamada, inclusive em emissões recursivas.
- O número retornado conta entregas bem-sucedidas. Em caso de erro síncrono ou assíncrono, as demais funções ainda rodam. A promessa termina com `AggregateError` contendo as falhas na ordem das chamadas.

## Limites de integração

O mesmo objeto chega a todos os assinantes. Passe registros pequenos, imutáveis e sem segredos dos jogadores. Emissões separadas podem se sobrepor. Uma função lenta atrasa aquela emissão. Desconectar não interrompe uma função já iniciada. Para serviços remotos, use uma fila com limite de tempo.

Se a entrega falhar após a gravação, registre o identificador do evento e repita apenas a operação que falhou. Reexecutar o comando original pode duplicar efeitos. O barramento não persiste mensagens nem as distribui entre processos.

## Uso em outro projeto

Na raiz do projeto consumidor, use `npm install /caminho/para/acervo/packages/skymp-event-bus` e troque `./index.js` por `@aetherius-labs/skymp-event-bus`. Os tipos estão em [index.d.ts](index.d.ts). O código deste pacote usa a licença [MIT](LICENSE).
