# De um encontro a um mundo persistente de RP

[English](systems.md) · [Fabricação e progressão](README.pt-BR.md) · [Código do encontro](../examples/expedition/index.js)

O primeiro exercício é executável. Os demais são propostas independentes para um servidor novo. Os nomes, as regras e os valores são fictícios. Nenhum deles descreve um servidor em produção.

## Combate, inimigos, poderes temporários e masmorras

```sh
node examples/expedition/demo.js
node --test examples/expedition/expedition.test.js
```

Comece com um encontro por instância. O servidor escolhe os participantes, as regras fixas e um identificador único da expedição antes de aceitar ações. O número da sessão pertence à conexão. Vida, participação e recargas pertencem ao personagem naquela expedição. Reconectar inicia uma sequência nova e preserva a vida. Na demonstração, o sinal de apoio só conta para a recompensa se alguém aproveitar o efeito para acertar um golpe.

Salve o exemplo em `encounter.mjs` na raiz do projeto. Ao reconectar e atacar imediatamente, o jogador consome o primeiro número da nova sequência mesmo que a recarga impeça o ataque. Por isso o próximo comando usa o número dois. Remova o arquivo temporário antes de executar as verificações do acervo.

```js
import assert from 'node:assert/strict'
import { createExpedition } from './examples/expedition/index.js'

const run = createExpedition({
  runId: 'quarry-3', roster: ['ana'],
  enemies: [{ id: 'bell', hp: 8, power: 1 }],
  strikeDamage: 4, swingMs: 500, enemyMs: 800
})
const old = run.join('ana')
const strike = { seq: 1, kind: 'strike', target: 'bell' }
assert.equal(run.act('ana', old, strike), 'applied')
run.leave('ana', old)
const active = run.join('ana')
assert.equal(run.act('ana', old, strike), 'stale-session')
assert.equal(run.act('ana', active, strike), 'cooldown')
run.advance(500)
assert.equal(run.act('ana', active, { ...strike, seq: 2 }), 'applied')
assert.equal(run.snapshot().status, 'won')
assert.equal(run.claim('ana').id, 'quarry-3/ana')
assert.equal(run.claim('ana'), null)
```

**Tempo.** O processo responsável pelo encontro mede o tempo decorrido. Atualize o estado antes de aceitar ações naquele instante. No exemplo, o fim do prazo prevalece sobre o turno do inimigo em caso de empate. Um alvo sem vida não recebe mais dano. Personagens desconectados continuam recebendo dano. Informe essas escolhas aos jogadores. Os avanços de tempo maiores processam os turnos pendentes até um limite. Em um servidor real, meça a maior fila após uma pausa e limite o trabalho por instância.

**IA dos inimigos.** Para um inimigo mais complexo, obtenha uma leitura do mundo por ciclo, filtre os alvos por instância, vida e caminho disponível e atribua uma pontuação. Em empate, use um identificador estável do ator. Só troque de alvo se outro superar o atual por uma margem definida. Envie o movimento ao controlador do ator. Após falha de navegação, aguarde para recalcular a rota e abandone a perseguição fora da sala. Teste com um alvo desconectado e dois atores equidistantes, invertendo a ordem de entrada. O exemplo usa dano em grupo e dispensa navegação.

**Persistência.** Um resgate em memória pode se perder entre `claim` e a entrega. Em um servidor com banco, grave a elegibilidade ao concluir o encontro. Depois, insira um pedido por `(expedição, personagem, posição da recompensa)` sob restrição de unicidade. Atualize o inventário e a entrega na mesma transação ou use uma fila persistente de saída com um destinatário que reconheça repetições. Confira a capacidade antes de concluir. Uma mochila cheia mantém a entrega pendente. Evite distribuir todo o estado interno aos clientes.

## Personagem e mundo

Cada linha é um exercício independente. Defina a fonte oficial do estado da segunda coluna e transforme a última em um teste de aceitação antes de integrar o jogo.

| Sistema | Estado sob controle do servidor e comando | Falha para reproduzir |
|---|---|---|
| Classes e talentos | Grave a versão da árvore, os nós desbloqueados e os pontos disponíveis. Valide dependências e recalcule os atributos ao carregar. | Remover um pré-requisito invalida um talento. Recuse a edição ou devolva ambos na mesma revisão. |
| Magia e condições | Guarde origem, regra de acúmulo, vencimento e tipo de relógio de cada modificador. Recalcule os atributos a partir da base e dos efeitos ativos. | Dissipe uma entre duas lentidões. A outra deve permanecer quando vencer o primeiro cronômetro. |
| Sobrevivência | Grave uma hora do servidor e limite a recuperação. Decida se o tempo desconectado conta. | Um recuo no relógio não concede recuperação. Uma ausência longa respeita o limite. |
| Durabilidade | Acompanhe a instância do item entre equipamento, troca e reparo. Desconte desgaste por ação confirmada. | Um impacto repetido após a troca não pode descontar desgaste duas vezes do novo dono. |
| Comércio | Congele uma versão da oferta aceita pelos dois lados. Valide propriedade e capacidade dos dois destinos juntas. | O remetente remove um item antes da segunda confirmação. Cancele as duas transferências. |
| Montarias | Cada animal tem uma autorização ativa com cavaleiro, região, prazo e geração. | Uma remoção atrasada da geração quatro não pode apagar a montaria da geração cinco. |
| Habitação | Separe escritura, moradores e acesso a recipientes. Revogue permissões antigas na transferência. | Um ex-inquilino dentro da sala tenta depositar usando um menu aberto antes da mudança. |
| Guildas e facções | Registre períodos de associação e limite permissões por organização e cargo. | Revogar o cargo de tesoureiro afeta uma retirada ainda pendente antes da confirmação. |
| Governos | Separe jurisdição, período do mandato e tesouro. Consulte o mandato em vigor para descobrir quem ocupa o cargo. | Uma transferência agendada atravessa uma eleição. Verifique outra vez o cargo do signatário ao liquidar. |
| Moderação | Registre caso, ator, escopo, motivo e expiração em um histórico restrito. | Suspender uma punição preserva outra medida independente. |

## Segundo exercício · montar e guardar um animal

1. Atribua a cada vaga do estábulo uma geração crescente. Grave `stabled` como estado inicial. O dono pede a retirada em uma baia conhecida.
2. Identifique o ator e o estábulo pela sessão. Confira vínculo, local, capacidade e geração esperada. Na mesma transação, reserve a próxima geração e enfileire o pedido de criação.
3. O adaptador da cena recebe `(vaga, geração)`. Se o par já existe na cena, devolva a referência existente. Caso contrário, crie o animal uma vez e associe a referência ao par. Confirme apenas se a reserva continuar válida.
4. Na troca de região ou desconexão, encerre a autorização. Se a criação atrasada chegar depois do encerramento, confira aquele par específico. O cliente pode animar a chegada. Quem autoriza é o servidor.
5. Simule a perda de resposta com o [kit de testes](../packages/skymp-test-kit/README.pt-BR.md). Entregue a confirmação duas vezes e depois uma remoção antiga após outra retirada. Confira um único animal visível e uma única vaga ocupada. Trate a indisponibilidade da cena separadamente de uma recusa definitiva.

Continue em [replicação](../11-networking/README.pt-BR.md), [controle de acesso](../20-architecture/operations.pt-BR.md) e [recuperação de transações](../examples/storage/README.pt-BR.md).
