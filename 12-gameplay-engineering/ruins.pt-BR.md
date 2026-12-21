# Como projetar uma masmorra com recompensas verificáveis

[English](ruins.md) · [Executar o laboratório](../examples/ruins/README.pt-BR.md) · [Economia da oficina](README.pt-BR.md) · [Combate cooperativo](systems.pt-BR.md)

As Ruínas da Estufa separam duas decisões. Quantos atores cabem na sala? Quanto material entra em circulação quando o grupo termina? A separação permite diminuir o número de inimigos em uma sala movimentada sem mudar a distribuição das recompensas.

## 1. Defina o orçamento da cena

Comece pelo [catálogo de salas](../examples/ruins/index.js). O ponto é uma estimativa relativa de custo de combate escolhida pelo projetista. Não mede tempo de CPU nem vida do jogador. Cada vaga representa um ator simultâneo. As três salas do exemplo têm três vagas cada. Um tipo de inimigo pode ter um limite menor e aparecer em vários biomas.

| Sala | Orçamento | Tipos permitidos, custo e limite | Grupo escolhido | Sobra |
|---|---:|---|---|---:|
| Jardim | 9 | Mariposa 3 × 3, sino 5 × 1 | Três mariposas | 0 |
| Sótão | 13 | Mariposa 3 × 3, coruja 7 × 2 | Duas mariposas e uma coruja | 0 |
| Forno | 20 | Coruja 7 × 2, sino 5 × 1 | Duas corujas e um sino | 1 |

O [planejador](../packages/skymp-encounters/README.pt-BR.md) mantém um grupo ideal para cada gasto alcançável. Comece com zero atores a custo zero. Para cada tipo permitido, experimente todas as quantidades válidas sobre os gastos anteriores. Percorra os gastos do maior para o menor. Um novo resultado fica acima da origem, impedindo que o mesmo tipo seja acrescentado além de seu limite. Para gastos iguais, o grupo menor deixa mais vagas para os próximos tipos. Podemos descartar o maior porque os limites futuros são independentes.

Se um chefe for obrigatório, reserve seu custo e sua vaga antes de planejar os demais e retire aquele chefe da lista de candidatos. Recuse a sala ao carregar o conteúdo se a reserva exceder algum limite. Quando um curandeiro exige dois guardas, apenas a contagem por gasto deixa de representar todas as combinações válidas. Modele o trio como uma unidade de custo fixo com consumo explícito de vagas em um planejador estendido ou inclua a disponibilidade de guardas no estado. O algoritmo atual cobra uma vaga por ator.

**Conferência prática.** Ainda é preciso encontrar posições transitáveis para todos os atores. O adaptador do servidor deve reservar as posições, criar os atores e conferir as referências antes de ativar o encontro. Trate uma criação incompleta como interrupção da sala. A ausência de inimigos após uma falha de criação não equivale a vencer o combate.

## 2. Calcule a oferta antes de alterar os pesos

Cada baú pessoal sorteia uma linha inteira da [tabela compilada](../packages/skymp-loot/README.pt-BR.md). Com bilhetes equiprováveis, os 12 valores possíveis seguem esta distribuição.

| Linha | Bilhetes, inclusive | Chance | Giz | Prismas |
|---|---|---:|---:|---:|
| Pó | 0–2 | 3/12 | 0 | 0 |
| Fragmento | 3–8 | 6/12 | 2 | 0 |
| Veio | 9–10 | 2/12 | 5 | 1 |
| Espelho | 11 | 1/12 | 9 | 2 |

Cada baú rende em média `(6 × 2 + 2 × 5 + 1 × 9) / 12 = 31/12` de giz e `(2 × 1 + 1 × 2) / 12 = 1/3` de prisma. Três baús resgatados geram **7,75 unidades de giz e um prisma por jogador em média**. Um grupo de quatro pessoas que recolhe tudo injeta, em média, 31 unidades de giz e quatro prismas. Um jogador pode terminar com 0 a 27 unidades de giz ou 0 a 6 prismas. Os totais são correlacionados porque os dois materiais vêm da mesma linha.

Com salas independentes, a chance de não receber giz é `(3/12)³ = 1/64`. A chance de obter pelo menos um prisma é `1 − (9/12)³ = 37/64`. Mesmo com média de um prisma por incursão, existe uma chance de 27/64 de sair sem nenhum. Se uma missão consumir um prisma na entrada, avalie quantos jogadores continuam sem acesso após uma incursão.

## 3. Compare contagens exatas com uma amostra

Execute `node examples/ruins/simulate.js 24000 73` na raiz do kit. A [simulação](../examples/ruins/simulate.js) começa o histograma exato com uma maneira de receber zero. Para cada sala, some a recompensa a cada total alcançável e multiplique sua contagem pelo peso da linha. Reúna os totais iguais. Após três salas, o denominador é `12³ = 1.728` trios de bilhetes equiprováveis.

| Estatística | Modelo independente | Amostra fixa |
|---|---:|---:|
| Giz por jogador | 7,75 | 7,74254 |
| Prismas por jogador | 1 | 0,996125 |
| Incursões sem giz | 375 esperadas | 373 |
| Incursões com 27 unidades de giz | 13,89 esperadas | 11 |

A semente torna o resultado reproduzível para testes de regressão. Ela não valida a aleatoriedade de outro sorteador usado em produção. Os [testes](../examples/ruins/ruins.test.js) conferem separadamente a soma das contagens, a média e as duas pontas da distribuição. É preciso adaptar o cálculo exato se um baú afetar as chances seguintes ou se as salas usarem tabelas diferentes. O rendimento teórico pressupõe que todos recolham os prêmios. Acompanhe separadamente unidades geradas, pendentes, entregues e consumidas.

## 4. Permita recuperar cada resgate pessoal

```mermaid
flowchart TD
  A[Sessão] --> B{Participante}
  B -->|Não| C[Recusar]
  B -->|Sim| D{Recibo}
  D -->|Sim| E[Repetir resposta]
  D -->|Não| F{Sala concluída}
  F -->|Não| C
  F -->|Sim| G{Capacidade}
  G -->|Cheia| H[Manter prêmio]
  G -->|OK| I[Gravar itens e recibo]
```

Antes do primeiro sorteio, o laboratório confere se a maior recompensa do catálogo caberia em cada mochila vazia. A capacidade mínima atual é de 11 unidades. Em seguida, o laboratório escolhe um conjunto para cada participante e sala antes do combate. Uma mochila cheia mantém o prêmio disponível. Até o resultado vazio gera recibo. A mesma chave identifica todas as tentativas. Um participante pode resgatar uma sala anterior depois de avançar. Em um mundo persistente, defina regras próprias de proximidade e participação e aplique-as no servidor.

A API local usa um único processo síncrono. Encerrá-lo elimina os recibos. Para inventários persistentes, adapte o [exercício de recuperação em SQLite](../examples/storage/README.pt-BR.md).

1. Registre identificadores únicos da incursão, instância de sala e personagem junto com o resultado, quantidades exatas e versão do catálogo. Preserve a seleção original mesmo após mudanças de catálogo.
2. Identifique o personagem pela sessão. Trave a linha do resgate ou use uma atualização condicional. Devolva um recibo existente ao titular. Valide a conclusão da sala antes de cada entrega nova.
3. Calcule o inventário em uma cópia. Se faltar espaço, mantenha a entrega pendente. Caso contrário, atualize a mochila com controle de versão e grave o recibo na mesma transação. Inclua o ID do recibo em qualquer evento enfileirado para a interface.
4. Se o motor do jogo controla os itens, uma transação do banco não garante a entrega no motor. Registre a operação pendente de modo durável, relacione a resposta ao pedido e confira resultados ambíguos antes de repetir. O fim de um temporizador não justifica emitir outra recompensa.

## 5. Teste uma mudança de balanceamento

Mova um bilhete de Fragmento para Veio sem mudar o denominador. Execute o módulo abaixo na raiz do kit.

```js
import assert from 'node:assert/strict'
import { compileLoot, describeLoot } from './packages/skymp-loot/index.js'
import { rewards } from './examples/ruins/index.js'

const revised = compileLoot(rewards.entries.map(row => {
  if (row.id === 'fragment') return { ...row, weight: 5 }
  if (row.id === 'vein') return { ...row, weight: 3 }
  return row
}))
function means(table) {
  return describeLoot(table).map(s => s.mean * 3)
}
assert.deepEqual(means(rewards), [7.75, 1])
assert.deepEqual(means(revised), [8.5, 1.25])
```

Com 100 incursões individuais por dia e resgate integral, a mudança injeta em média 75 unidades de giz e 25 prismas adicionais por dia. Meça o consumo previsto antes de publicar. Se a procura por prismas permanecer igual, um ajuste voltado ao giz também aumentará a oferta do material mais raro.

## Exercícios de diagnóstico

| Sintoma | Primeira verificação | Exercício de recuperação |
|---|---|---|
| Sala vazia ao carregar | Compare a quantidade planejada com os atores confirmados pelo motor. | Simule uma falha de criação e mantenha o baú trancado. |
| Repetir o pedido altera o prêmio | Compare os identificadores de entrega persistidos entre sessões. | Encha a mochila, tente uma vez, libere uma vaga e resgate o mesmo conjunto. |
| A renda do grupo parece quatro vezes maior | Confira se os baús são pessoais ou compartilhados e conte conclusões por jogador. | Repita com um e quatro participantes usando o mesmo sorteador determinístico. |
| Resultados raros somem após uma atualização | Verifique o primeiro e o último bilhete de cada linha. | Compare as ocorrências com os pesos inteiros e restaure o catálogo anterior nas incursões em andamento. |
