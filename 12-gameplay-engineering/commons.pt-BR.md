# Propriedade compartilhada, governo e uma chave desatualizada

[English](commons.md) · [Executar o laboratório](../examples/commons/README.pt-BR.md) · [API de moradias](../packages/skymp-tenancy/README.pt-BR.md) · [API de associações](../packages/skymp-guilds/README.pt-BR.md)

Uma visitante abre o menu do depósito, perde a associação e tenta usar o menu antigo. O momento decisivo é aquele em que o servidor move um item. A animação do cliente pode chegar atrasada. O servidor precisa conferir a associação vigente, o alcance da chave e o vencimento no instante da operação.

O [módulo do salão](../examples/commons/hall.js) demonstra decisões de acesso. Ele não transfere itens reais. As propostas de armazenamento e rede abaixo são exercícios de adaptação.

## Reproduza uma tela desatualizada

Use Node.js 22.14+. Salve o trecho temporariamente na raiz do projeto como `hall-trial.mjs`, rode `node hall-trial.mjs` e remova o arquivo antes das verificações do acervo. Se tudo estiver correto, o programa termina sem imprimir nada.

```js
import assert from 'node:assert/strict'
import { openHall, dispatch, allowed } from './examples/commons/hall.js'

let hall = openHall({ guild: 'binders', house: 'attic', founder: 'tom', fund: 12 })
hall = dispatch(hall, 'tom', 5, 0, { kind: 'admit', target: 'bea' })
const invite = { kind: 'grant', holder: 'bea', until: 15, store: true }
hall = dispatch(hall, 'tom', 6, 1, invite)
assert.equal(allowed(hall, 'bea', 'store', 14), true)
assert.equal(allowed(hall, 'bea', 'store', 15), false)
assert.throws(() => dispatch(hall, 'tom', 16, 1, invite), /STALE_HALL/)
```

Duas proteções diferentes entram em ação. A chave vence no instante 15 mesmo sem gravações após o instante 6. Um pedido enviado a partir da revisão 1 também entra em conflito com a revisão 2. Atualizar a tela resolve o problema da revisão. Recuperar o acesso exige uma nova autorização com vencimento futuro.

## Mantenha as mudanças relacionadas juntas

O salão tem uma revisão geral e duas revisões internas independentes. Use a revisão geral em um menu que dependa da associação e das chaves. Uma eleição pode invalidar uma retirada de item mesmo com a porta aberta.

| Operação | Associação | Moradia | Publicação |
|---|---|---|---|
| Admitir visitante | Adicionar ao quadro | Ainda sem chave | Uma revisão nova do salão |
| Conceder acesso | Confirmar participação | Emitir ou substituir chave | Uma revisão nova do salão |
| Remover associado | Retirar do quadro e cancelar proposta aberta | Revogar chave vigente | Sem estado intermediário |
| Trocar líder | Promover administrador, rebaixar ex-líder e cancelar proposta | Transferir custódia e limpar chaves | Liderança e titularidade mudam juntas |
| Aprovar repasse | Conferir signatários distintos, decisão e saldo | Sem alteração | Um registro de repasse na associação |

O adaptador chama funções que recebem o tempo explicitamente e preservam a entrada. Se a segunda operação falhar, os objetos originais estão intactos. Substitua o estado apenas depois que a função retornar. Isso funciona em uma fila serializada. Com escritores paralelos, calcule a mudança sobre uma cópia do estado e confira a revisão esperada na confirmação persistente. Dois cálculos podem ser válidos isoladamente, embora só um possa ser confirmado.

## Separe pedido, autor e resultado

- O cliente seleciona salão, ação, revisão observada e campos pertinentes à ação. Rejeite campos extras no esquema de entrada do servidor. As funções de domínio consomem os campos de que precisam.
- Identifique salão e personagem pela sessão autenticada e pelo estado do mundo. Localize o registro de destino no servidor e confira proximidade quando a interação exigir. Defina um prazo máximo no servidor antes de emitir o vencimento.
- Na tela comum, mostre apenas as permissões atuais de quem consulta e o nome público do líder. Relações detalhadas de membros, propostas e registros contábeis precisam de permissões específicas. Quem observa uma sala raramente precisa do histórico financeiro.
- Após recusa ou conflito, envie uma visão privada atualizada. Registre internamente o motivo. Evite revelar se um salão privado ou outro personagem existe quando o solicitante não tem permissão.

## Reinício e entrega persistente

O laboratório reconstrói o estado inicial com as operações **aceitas**, em ordem. Cada registro guarda personagem, tempo do servidor, revisão esperada e comando normalizado. Avançar o relógio durante a reconstrução pode alterar quais chaves estavam válidas. Reutilize o horário registrado e, na primeira consulta real, use a hora atual. Uma lacuna ou inversão deve interromper a recuperação. Confira também a revisão final esperada, pois a perda do último trecho pode parecer um histórico menor válido.

Uma implementação persistente pode usar uma linha por salão e uma segunda tabela para recibos. Crie restrições de unicidade para `(salão, personagem, pedido)` e para `(salão, próximaRevisão)` no histórico. Na mesma transação, procure um recibo existente, compare os dados normalizados, aplique a mudança condicionada à revisão, grave o evento e o recibo e confirme. Se a conexão cair depois de gravar, consulte o recibo antes de reenviar. Veja o [exercício SQLite](../examples/storage/README.pt-BR.md) para um exemplo executável de recibos.

Um repasse interno representa um compromisso. Para entregar itens em outro serviço, registre na mesma transação um evento de saída com chave estável formada por associação, proposta e posição da recompensa. O serviço de destino deve gravar essa chave junto da alteração de inventário. Se o beneficiário já tiver saído do grupo, aplique uma política explícita para compromissos assumidos. Apagar o repasse para corrigir o histórico quebraria a conservação do orçamento. Grave um lançamento compensatório.

## Verificações antes de jogar

1. Abra a mesma tela de depósito em dois clientes. Revogue o acesso de uma visitante enquanto ela vê o menu. Confira a autorização na retirada e observe que nenhum inventário muda.
2. Atrase a confirmação de um repasse até depois de uma eleição. Verifique que o número da decisão antiga não confirma uma proposta diferente. Reabra a tela do novo líder.
3. Remova e readmita uma visitante antes de a chave original vencer. Confira se ela precisa de uma chave nova. Repita no instante exato do vencimento.
4. Simule duas gravações da mesma revisão com identificadores diferentes. Persista a primeira, rejeite a segunda e confira a conservação do orçamento.

Use uma cópia de um mundo descartável. O exercício não inclui credenciais, recursos do jogo nem integrações nativas. Distância, vínculo de propriedade, sincronização e efeitos no jogo precisam de testes de integração próprios.
