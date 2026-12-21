# skymp-ui-bridge

[English](README.md) · [Laboratório de HUD](../../examples/hud/README.pt-BR.md) · [Guia de integração](../../14-ui-development/README.pt-BR.md)

Canal de **estado completo** para interfaces, independente do transporte. Um pacote atrasado não reverte a tela. Como a sequência aceita saltos, reserve incrementos, compras e outras operações para canais próprios.

## Experimente

Use Node.js 22.14+ e ESM. Execute `node --test` nesta pasta. Salve o exemplo ao lado de `index.js` como um arquivo local `.mjs` ou importe pelo caminho relativo no seu projeto. Dispensa instalação via registro.

```js
import { createChannel } from './index.js';

const valido = n => Number.isInteger(n) && n >= 0 && n <= 100;
const produtor = createChannel('station.charge', valido);
const tela = createChannel('station.charge', valido);
const mensagem = produtor.encode(4, 75);
console.log(tela.receive(mensagem)); // { ok: true, seq: 4, data: 75 }
console.log(tela.receive(mensagem)); // { ok: false, reason: 'stale' }
```

## Contrato

| Exportação | Comportamento |
| --- | --- |
| `createChannel(nome, validador)` | O nome segue `^[a-z][a-z0-9.-]{0,47}$`. Use uma função pura, síncrona, que retorne o booleano true. Predicados de tipo do TypeScript refinam o resultado de sucesso. |
| `encode(seq, dados)` | Retorna JSON com exatamente `v:1`, `channel`, `seq`, `data`. Quem envia escolhe um inteiro seguro positivo. Codificar preserva o cursor de recepção. |
| `receive(entrada)` | Aceita uma string. Ao aceitar, atualiza o cursor e devolve o estado. A rejeição preserva o cursor. |
| `MAX_UNITS` | 8192 unidades UTF-16 para o JSON inteiro. Verifique à parte o limite de bytes do transporte. |
| `browserScript(mensagem)` | Gera o disparo de um evento fixo com a string escapada para uma página local confiável. Escute `EVENT_NAME` e passe `event.detail` a `receive`. |

Trate as falhas `type`, `size`, `json`, `shape`, `version`, `channel`, `stale` e `payload`. Exceções do validador na recepção viram `payload`. Configuração, codificação ou geração de script inválidas podem lançar TypeError ou RangeError. Passe dados JSON simples. JSON.stringify converte objetos com `toJSON` antes da validação. Evite getters e protótipos personalizados.

Use um receptor por fluxo, sentido e sessão. Remova os ouvintes antigos e isole o tráfego anterior antes de reiniciar. O cursor apenas ordena os estados. Ele não assegura identidade, autorização, persistência, confirmação de entrega nem autenticidade dos dados. Consulte os [termos MIT](LICENSE).
