# Correspondência para RP

[English](README.md) · [Tipos](index.d.ts) · [Laboratório local](../../examples/post-office/README.pt-BR.md) · [Guia técnico](../../12-gameplay-engineering/mail.pt-BR.md)

Um processo do servidor mantém a carta e entrega a cada papel apenas os dados necessários. O mensageiro escolhe o balcão de destino sem receber o texto da encomenda. O autor conserva uma cópia. O destinatário só abre a carta depois de retirá-la.

## Simule o percurso completo

Nesta pasta, use Node.js 22.14+ e rode `node --test` ou salve o exemplo como `try.mjs` e execute `node try.mjs`. O pacote dispensa dependências.

```js
import { createPostOffice } from './index.js'

const office = createPostOffice([
  { id: 'ada', name: 'Ada', station: 'hill' },
  { id: 'eli', name: 'Eli', station: 'pier' },
  { id: 'ren', name: 'Ren', station: 'hill', courier: true }
])
const letter = office.dispatch('ada', {
  kind: 'send', request: 'dawn', to: 'eli', signed: true,
  body: [[{ text: 'Meet at ' }, { text: 'sunrise.', bold: true }]]
})
const send = (actor, kind, { id, version }) =>
  office.dispatch(actor, { kind, request: kind + '-' + version, id, version })
const trip = send('ren', 'take', letter)
const waiting = send('ren', 'deliver', trip)
const received = send('eli', 'collect', waiting)
console.log(received.version, office.read('eli', received.id).signature) // 4 Ada
```

## Contrato

`createPostOffice(directory)` copia uma lista de perfis confiáveis de personagens. Cada perfil contém `id` único, `name` de até 48 pontos de código normalizados, `station` e o booleano opcional `courier`. Identificadores, balcões e pedidos seguem `^[a-z][a-z0-9-]{0,47}$`. Obtenha o ID do ator pela sessão autenticada no servidor. Aceite exclusivamente comandos JSON já decodificados.

| Método | Retorno e limite de acesso |
|---|---|
| `dispatch(actorId, command)` | Cópia do recibo com `id`, versão inteira `version` e estado `status`. Só uma nova ação aceita avança a revisão da carta. |
| `routes(actorId)` | O mensageiro vê as rotas disponíveis e as que assumiu, com o destino em `station`. Nenhum participante pode transportar a própria carta. |
| `mailbox(actorId)` | Recibo com `box`, sendo `out` o histórico do autor e `in` as cartas disponíveis e recebidas pelo destinatário. |
| `read(actorId, id)` | Recibo, cópia do `body` e `signature`. A assinatura usa o nome do autor registrado no envio. Cartas sem assinatura devolvem `null` nesse campo. |
| `normalizeBody(body)` | Valida e copia parágrafos de trechos. Se `bold` estiver ausente, assume o valor falso. Exiba o texto literalmente. |

O processo guarda cada solicitação aceita pelo par ator e ID do pedido. Repetir o mesmo comando normalizado devolve o recibo original, mesmo após outras ações. Recarregue o quadro de rotas ou a caixa postal para obter o estado atual. Alterar um comando preservando um ID já aceito gera `REUSED`. Comandos recusados não produzem recibo. Outros atores podem usar o mesmo identificador.

## Formato e política

- `send` recebe `request`, `to`, `signed` e `body`. As demais ações recebem `request`, `id` e `version`. Inclua `kind` sempre. Consulte a [tabela de transições](../../12-gameplay-engineering/mail.pt-BR.md).
- Use 1 a 8 parágrafos de 1 a 12 trechos. Cada trecho tem `text` e o booleano opcional `bold`. O limite após normalização Unicode NFC é de 180 pontos de código por trecho e 720 no total. Antes de normalizar, cada trecho aceita até 360 unidades UTF-16. O validador rejeita controles, separadores de linha e trechos vazios. Nomes e trechos aceitam escrita da direita para a esquerda e rejeitam caracteres Unicode com a propriedade `Bidi_Control`. Para quebrar uma linha, inicie outro parágrafo.
- `INVALID` indica dados incorretos. `DESTINATION` identifica envio para si ou destinatário desconhecido. `NO_ROUTE` indica ausência de um terceiro mensageiro apto. `DENIED` indica falta de acesso, `STALE` aponta revisão antiga, `STATE` sinaliza transição inválida e `EXHAUSTED` indica que a revisão atingiu o maior inteiro seguro.

O servidor deve validar acesso ao balcão, expiração de sessões, tamanho e frequência de pedidos. O pacote não inclui rede, dados do jogo, persistência, liberação automática de rotas nem criptografia. Registros e cópias de pedidos aceitos crescem com o uso. O exercício atende a sessões curtas. Não use para correspondência real.
