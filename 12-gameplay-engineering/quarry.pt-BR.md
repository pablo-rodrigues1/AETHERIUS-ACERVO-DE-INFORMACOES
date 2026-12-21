# Como partilhar uma pedreira sem vender o mesmo pigmento duas vezes

[English](quarry.md) · [Engenharia de sistemas de jogo](README.pt-BR.md) · [Rodar o laboratório](../examples/quarry/README.pt-BR.md)

Um trabalhador começa a animação de coleta. Antes do fim, outro tenta pegar o último recurso, o primeiro se desconecta e a rede reenvia um pedido antigo. Decida quando surge o direito de coleta, como tratar o abandono e qual operação realmente entrega o item. O exercício reúne quatro bibliotecas independentes em um cenário fictício.

## 1. Defina o direito de coleta

O [ponto de coleta](../packages/skymp-harvesting/README.pt-BR.md) emite uma reserva por unidade. Limite as reservas ativas ao menor valor entre o estoque restante e os postos de trabalho disponíveis na pedreira. A reserva impede que outro trabalhador ocupe a unidade até que o dono cancele, conclua ou perca o prazo. O servidor determina os horários de início e fim da janela de retirada. O cliente não controla o relógio.

| Instante em ms | Decisão do servidor | Estoque | Reservas | Unidades livres |
|---|---|---:|---:|---:|
| 0 | Ria e Sol reservam | 7 | 2 | 5 |
| 120 | Uma encontra os dois postos ocupados | 7 | 2 | 5 |
| 400 | Sol cancela | 7 | 1 | 6 |
| 400 | Uma ocupa a vaga liberada | 7 | 2 | 5 |
| 1200 | Ria recolhe um pigmento | 6 | 1 | 5 |
| 2200 | A reserva ociosa de Uma vence se o relógio avançar | 6 | 0 | 6 |

O total livre continua em cinco quando Ria retira o pigmento. A reserva já havia tirado aquela unidade de circulação. Descontá-la novamente ocultaria uma unidade. A [demonstração executável](../examples/quarry/demo.js) termina antes da última linha.

O ponto renova a cada 60.000 ms. Cada trabalhador pode concluir três retiradas por ciclo. Uma reserva exige 1.200 ms de trabalho e permite até 600 ms para a retirada. Concluir uma coleta inicia uma espera pessoal de 900 ms. Quem reservar aos 58.799 ms terá apenas um milissegundo para receber o item antes da renovação. Aos 58.800 ms, o ponto recusa novas reservas. Para um servidor com latência elevada, exija tempo suficiente para a janela completa antes de aceitar o pedido. Essa mudança de regra exige testes de fronteira próprios.

## 2. Vincule equipamento e transferência

Identifique a [ferramenta](../packages/skymp-durability/README.pt-BR.md) pela série, pelo dono e pela revisão. Confirme a retirada com a reserva e a revisão atual da ferramenta. Calcule provisoriamente o estoque, a condição e o [inventário](../packages/skymp-inventory/README.pt-BR.md). Publique as três mudanças juntas após conferir a capacidade. Com a mochila cheia, o trabalhador pode vender algo e tentar outra vez antes do vencimento. Esperar pela venda não estende o prazo da reserva.

Neste exercício, cada ferramenta possui três pontos de condição. O reparo pago recupera uma quantidade positiva exata. O servidor fixa os preços. Um [livro de saldos](../packages/skymp-economy/README.pt-BR.md) transfere quatro créditos do ateliê para o trabalhador por pigmento vendido e dois do trabalhador para o ferreiro por ponto recuperado. Vender um pigmento e reparar o desgaste correspondente deixa dois créditos com o trabalhador. A soma de todos os saldos permanece em 32. Mesmo após vários ciclos de coleta, o ateliê só compra oito unidades sem receber novos fundos. Renovar o estoque por si só não garante a continuidade das vendas.

## 3. Reproduza uma tentativa antecipada, um pagamento recusado e uma resposta tardia

Execute o módulo ES abaixo na raiz do repositório com Node 22.14+. Se tudo der certo, ele termina sem imprimir mensagens. Compare saldo e mochila do recibo original com a consulta atual.

```js
import assert from 'node:assert/strict'
import { openQuarry } from './examples/quarry/index.js'

const {dispatch, view} = openQuarry()
const ticket = dispatch('ria','a',0,{kind:'reserve'}).after.ticket
const order = {kind:'collect', ticket:ticket.id, revision:0}
assert.throws(() => dispatch('ria','b',1199,order), /NOT_READY/)
const collected = dispatch('ria','b',1200,order)
assert.throws(() => dispatch('ria','c',1201,{kind:'repair',units:1,revision:1}),
  /INSUFFICIENT_BALANCE/)
assert.equal(view('ria').tool.condition,2)
dispatch('ria','d',1202,{kind:'sell',units:1})
dispatch('ria','e',1203,{kind:'repair',units:1,revision:1})
assert.equal(dispatch('ria','b',1204,order), collected)
assert.equal(collected.after.pigment,1)
assert.equal(view('ria').pigment,0)
assert.equal(view('ria').balance,2)
```

Se o estado fosse alterado diretamente antes da cobrança, a falta de saldo poderia conceder reparo gratuito. Aqui o servidor descarta a ferramenta provisória se o pagamento falhar. O relógio continua avançando. A repetição de uma coleta concluída devolve o retrato anterior. Exibi-lo como estado atual na interface mostraria um item que já foi vendido.

## 4. Leve a regra ao servidor

O [coordenador do laboratório](../examples/quarry/index.js) recebe um ator e um horário confiáveis. Em um adaptador real, identifique o personagem pela sessão autenticada. Associe um objeto conhecido da cena a um ponto estável de coleta e confira distância, região, profissão e ferramenta equipada antes da reserva. Repita as verificações pertinentes ao concluir. Uma notificação do fim da animação enviada pelo cliente não autoriza a entrega do item.

Para persistência, modele os registros abaixo. O ponto em memória verifica a identidade do objeto e não pode ser recuperado por uma simples conversão de JSON.

| Registro | Chave e condição |
|---|---|
| Ciclo de recursos | Ponto e número do ciclo. O saldo de unidades nunca fica abaixo das reservas ativas. |
| Reserva | Ponto, ciclo e identificador da reserva. Um trabalhador mantém no máximo uma reserva ativa por ponto. |
| Consumo individual | Personagem, ponto e ciclo. Um prazo por personagem separado da cota sobrevive à renovação. |
| Ferramenta | Série exclusiva e dono, com conferência da revisão observada. |
| Movimento | Identificador estável com débito e crédito positivos de mesmo valor. |
| Recibo | Chave única de personagem e pedido, comando normalizado e resultado histórico. |

Inicie uma transação. Procure um recibo anterior, trave o ponto e as contas afetadas em ordem fixa, vença as reservas pelo relógio oficial e reavalie o comando. Grave estoque, ferramenta, itens ou transferência e recibo na mesma transação. Se duas cópias chegarem juntas, uma falha de unicidade deve reverter todas as mudanças provisórias antes da leitura do recibo vencedor. Atualize a interface após a confirmação. Se o inventário real pertencer ao motor, registre uma entrega persistente com identificador próprio e confira os resultados incertos. Consulte o [laboratório SQLite](../examples/storage/README.pt-BR.md).

## 5. Diagnostique e amplie

- **Há estoque livre, mas o ponto está indisponível.** Compare a ocupação dos postos com a quantidade de unidades livres. Exiba ambas aos jogadores. Conte abandonos separadamente.
- **Um jogador coleta duas vezes após voltar.** Confira se o identificador depende de uma sessão temporária ou do personagem persistente. Conserve recibos além do prazo das tentativas. Ao recriar um ponto, use outra geração para impedir que reservas antigas coincidam com a sequência reiniciada.
- **O ateliê para de comprar.** Inspecione saldo e capacidade do comprador. Experimente uma demanda finita com revenda de pigmento e identifique a origem da receita.
- **Desafio.** Introduza uma troca de região durante a animação de coleta. Entregue o cancelamento somente depois que o personagem já iniciou uma reserva na segunda região. Comprove que o evento antigo não consegue liberar a nova reserva. Amplie os [testes de integração](../examples/quarry/quarry.test.js) antes de conectar ao jogo.
