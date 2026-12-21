# Um correio de RP com cartas privadas

[English](mail.md) · [Pacote de referência](../packages/skymp-mail/README.pt-BR.md) · [Laboratório de balcões](../examples/post-office/README.pt-BR.md) · [Sistemas de jogo](README.pt-BR.md)

O mensageiro precisa saber onde depositar a carta. O autor precisa de um registro da chegada ao balcão. O destinatário deve poder recusar um envelope fechado. Cada um precisa de informações diferentes. O exercício atende aos três casos com um registro oficial e três visões reduzidas.

## 1. Divida as responsabilidades

O cais recebe os envios e cuida das devoluções. O salão aceita os depósitos e atende aos destinatários. Um personagem pode trabalhar como mensageiro, mas não pode pegar uma rota da qual participa como autor ou destinatário. O envio exige que o cadastro contenha pelo menos um mensageiro independente. Essa verificação não demonstra que alguém esteja conectado. Uma carta pode ficar na fila se todos estiverem ausentes.

| Ação | Antes | Depois | Responsável |
|---|---|---|---|
| `send` | Nova | `queued` | Autor que escreve a outro personagem conhecido |
| `take` | `queued` | `carried` | Mensageiro independente |
| `release` | `carried` | `queued` | Mensageiro designado, de volta ao cais |
| `deliver` | `carried` | `waiting` | Mensageiro designado no salão |
| `return` | `carried` | `returned` | Mensageiro designado no salão |
| `return` | `waiting` | `returned` | Destinatário que recusa o envelope fechado |
| `collect` | `waiting` | `received` | Destinatário no salão |
| `collect` | `returned` | `recovered` | Autor no cais |

O [pacote](../packages/skymp-mail/index.js) decide quem pode agir e se a transição é válida. O [adaptador de balcão](../examples/post-office/counter.js) determina em qual local o personagem pode agir e se a visita ainda vale. Preserve as duas verificações ao substituir a simulação. Aqui a recusa devolve a carta ao cais imediatamente. Para exigir uma viagem de retorno, inclua outra designação e um novo estado.

## 2. Reproduza uma recusa

Execute o trecho abaixo como módulo na raiz do clone com Node 22.14+. Uma opção é salvar o texto em `refusal.mjs`, rodar `node refusal.mjs` e remover o arquivo temporário antes das verificações do repositório. Em caso de sucesso, o programa termina sem imprimir mensagens.

```js
import assert from 'node:assert/strict'
import { createCounter } from './examples/post-office/counter.js'

const open = createCounter()
const author = open('juno', 'dock')
const rider = open('spar', 'dock')
const reader = open('elva', 'hall')
const next = (visit, kind, {id, version}) =>
  visit.submit({ kind, request: kind + '-' + version, id, version })
const first = author.submit({
  kind: 'send', request: 'map', to: 'elva', signed: false,
  body: [[{ text: 'Map room at dawn.' }]]
})
const carried = next(rider, 'take', first)
const available = next(open('spar', 'hall'), 'deliver', carried)
assert.throws(() => reader.read(first.id), /DENIED/)
const refused = next(reader, 'return', available)
assert.deepEqual(reader.inbox(), [])
assert.equal(next(author, 'collect', refused).status, 'recovered')
assert.throws(() => reader.read(first.id), /DENIED/)
```

A devolução retira a carta da lista de recebimentos. Elva nunca recebe o corpo da carta. O autor pode ler a cópia original enquanto a viagem estiver em andamento. Abrir o histórico do autor, portanto, não comprova a entrega.

## 3. Limite o que cada pessoa vê

| Destino | Campos permitidos | Manter no servidor |
|---|---|---|
| Quadro de rotas | ID da carta, revisão, situação e balcão de destino | Mensagem, autor, assinatura, destinatário e atribuições dos outros mensageiros |
| Lista da caixa postal | ID da carta, revisão, situação e indicação de entrada ou saída | Texto e assinatura |
| Carta aberta | ID da carta, revisão, situação, parágrafos normalizados e assinatura opcional | Identidades internas do autor e do mensageiro, recibos de pedidos |

Identifique o personagem pela sessão confiável. Consulte o [guia de eventos do servidor](../09-server-development/README.pt-BR.md) para entender a integração nativa. Antes de usar um balcão, o adaptador do servidor deve conferir personagem, agência, distância e sessão vigente. O cliente solicita uma ação. Não permita que ele escolha a própria identidade, a função de mensageiro ou o balcão. Envie respostas privadas apenas por um canal confirmado como exclusivo do dono. Evite incluir cartas no estado compartilhado da cena e nos registros gerais de eventos.

A assinatura guarda o nome de exibição na hora em que o servidor aceita o envio. Mesmo sem assinatura, a carta mantém um autor interno para controle de propriedade e devolução. Nunca use o nome visível para conceder permissões. Em uma comunidade pequena, o destino ou o próprio texto podem revelar a identidade indiretamente. A demonstração controla o acesso por função. Um administrador com acesso à memória ainda pode ler o conteúdo.

## 4. Construa um editor de cartas

Represente cada parágrafo como uma lista de trechos. Para colocar parte de uma frase em negrito, divida o trecho em prefixo, seleção e sufixo. Descarte fragmentos vazios e una trechos adjacentes com o mesmo estilo antes de aplicar os limites. Preserve espaços dentro de trechos com conteúdo. Para prever o limite do servidor, conte pontos de código após normalização NFC. Um emoji visível pode ocupar vários pontos de código. Um editor em produção deve evitar dividir um caractere visual durante a edição.

Use o [renderizador](../examples/post-office/counter.js) como referência. Crie um parágrafo por lista e escolha `strong` ou `span` a partir de um booleano. Insira o texto por `textContent`. Ao digitar `<br>`, o jogador deve ver os quatro caracteres. Só o comando de parágrafo do editor adiciona outro parágrafo. Limpe o leitor ao desconectar e trocar de personagem. O teste com DOM simulado cobre a estrutura. No jogo, valide separadamente foco, rolagem, disposição do teclado, acentuação e legibilidade.

## 5. Recupere o estado após uma falha

A implementação guarda cartas, cadastro e histórico de solicitações em memória. Os passos a seguir formam um exercício de persistência.

1. Atribua um identificador durável e único a cada carta. Mantenha responsável pelo transporte, destino, situação e revisão em uma linha. Guarde o texto separadamente para que uma consulta do quadro não o selecione por engano.
2. Crie um índice único para `(ator, pedido)`. Compare a operação normalizada inteira antes de devolver um recibo anterior. Proteja o recibo com os mesmos controles da mensagem, pois a comparação pode incluir o texto.
3. Transfira a responsabilidade por meio de uma atualização condicionada ao ID, revisão esperada, estado elegível e mensageiro atual. Exija uma única linha alterada. Grave recibo, aviso pendente e mudança de estado na mesma transação.
4. Envie os avisos depois da confirmação. Se o banco estiver ocupado, conserve o ID do pedido. Para uma revisão antiga, recarregue o quadro. Um recibo histórico pode descrever o depósito mesmo após a retirada.
5. Para rotas abandonadas, estabeleça prazo pelo servidor e uma rotina de recuperação. Recoloque a carta na fila apenas se a mesma designação continuar vencida. Avance a versão, remova o mensageiro anterior e recuse um depósito tardio da viagem antiga. Teste as duas ordens de chegada no instante do vencimento.

Comece pelo [exercício SQLite](../examples/storage/README.pt-BR.md) para testar recuperação. Use textos fictícios e defina retenção, moderação e exclusão antes de receber correspondência real. Limite a fila e o tamanho de cada pedido na entrada do servidor. O exemplo percorre o acervo em memória e retém todo pedido aceito. Em serviços de longa duração, indexe o quadro por destino e situação, indexe as caixas postais de cada participante e pagine por uma chave estável.

## 6. Diagnostique falhas

| Sintoma | Primeira verificação | Correção esperada |
|---|---|---|
| Quadro vazio | O usuário participa da carta ou outro mensageiro já assumiu? | Atualize o quadro usando um mensageiro independente. |
| `CLOSED` na chegada | O sistema reutilizou a visita ao cais depois da entrada no salão? | Identifique a nova visita e descarte a referência anterior. |
| `REUSED` na segunda carta | O editor reutilizou o ID de outro envio? | Gere outro ID para uma nova operação. Mantenha IDs apenas em repetições. |
| `STALE` ao assumir | Dois mensageiros consultaram a mesma revisão? | Atualize o quadro. Evite aceitar a nova revisão silenciosamente. |
| Texto visível indevidamente | O servidor distribuiu a carta completa aos observadores? | Confira a projeção do servidor e o destinatário da resposta antes de alterar o CSS. |

**Exercício de aceitação.** Simule dois mensageiros disputando uma rota, recuse a entrega vencedora e repita o depósito. Exija um único envelope devolvido, o recibo histórico da repetição, nenhuma nova entrada na caixa postal e nenhum texto no registro do mensageiro.
