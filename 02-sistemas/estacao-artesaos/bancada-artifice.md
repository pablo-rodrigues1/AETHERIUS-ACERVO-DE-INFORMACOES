---
titulo: Bancada do Artífice
tipo: sistema
status: rascunho
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-12
tags: [profissoes, artifice, bancada, minigame, animarium]
relacionados: [README.md, diario.md]
---

# Bancada do Artífice

Cópia da documentação local (`ESTACAO_DE_TRABALHO_ARTESAOS/artifice/BANCADA.md`, 30/11/2026). Status: acordado com o dev; fluxos v2 ainda serão refinados no design detalhado. Referências visuais (layout desenhado pelo dev) ficam na pasta local.



## 1. Fluxo definido pelo dev
1. O jogador **interage com a Forja** (interceptada quando ele é Artífice).
2. Abre um **menu nativo** (sem CEF) com os itens do **catálogo da profissão** (`artifice/catalogo/`).
3. O jogador escolhe e **confirma** o item.
4. Abre a **bancada de trabalho** em cena 3D, **exatamente** com o layout do desenho.
5. *(Substituído em 12/12/2026 pelo [ADR-0070](../../03-decisoes/ADR-0070-hud-passo-a-passo-e-sala-fixa.md): o HUD mostra a receita e o passo a passo, e falhas não encerram o processo.)* **Sem hand holding:** nada diz ao jogador qual é a sequência. Ele descobre por conta própria, passo a passo. Lista de etapas, medidores e dicas na tela (como no exemplo 1) **não** entram.
6. Fluxos **diferentes por tipo de item**, para criar complexidade e curva de aprendizado.

## 2. Objetos da bancada (layout do desenho)

| # | Objeto | Função | Origem |
|---|---|---|---|
| 1 | Forja (com **fole**) | brasas; aquece metal na pinça; fole aviva o fogo | Skyrim (forja de ferreiro) |
| 2 | Pilha de carvão | combustível da forja | Skyrim (Charcoal) |
| 3 | Bigorna | martelar/moldar peça quente | Skyrim |
| 4 | Martelo | golpes na bigorna; cravar gemas | Skyrim |
| 5 | Pinça | segurar metal quente / tirar do molde | Skyrim |
| 6 | Caixa de lingotes | materiais da receita | Skyrim (lingotes) |
| 7 | Fundição | derreter metal para verter em molde | Skyrim (fundição/smelter) |
| 8 | Balde de água | têmpera / resfriamento | Skyrim |
| 9 | Espaço de trabalho | montagem, corte, acabamento | Skyrim (bancada) |
| 10 | Aparato de costura | costura de couro/linho | **mini curtume sobre a mesa** (dev): o curtume do Skyrim em escala reduzida |
| 11 | Estante de molde | 4 moldes: **Joia**, **Ferramentas**, **Mochila (costura)**, **Geral** (receitas restantes) | estante Skyrim; **moldes novos** (nossos) |
| 12 | **Animarium** | fabricação de Soul Gems | **objeto novo** (modelar/texturizar nosso) |

Regra: tudo com objeto existente do Skyrim, pelo mesmo princípio do Hearthcooking (puxa o mesh que o load order tiver → herda retexturas). Records/meshes exatos serão levantados no houseCARL antes da implementação.

## 3. Como "sem hand holding" funciona sem frustrar

> **Substituído em 12/12/2026** pelo [ADR-0070](../../03-decisoes/ADR-0070-hud-passo-a-passo-e-sala-fixa.md). Seção mantida como histórico.
- O jogador **lê o mundo**, não barras: cor do metal (vermelho escuro → laranja → amarelo → branco = queimou), faíscas, som do martelo (agudo = frio demais), vapor e chiado no balde, brilho das brasas com o fole, metal fundido que forma película quando esfria.
- **Regra de falha (dev, 30/11/2026):** nada é bloqueado. Se a ordem estiver errada para o tipo de item, a fabricação **falha no final** e o jogador **perde os materiais**. Recebe então uma **dica misteriosa** sobre o que errou (ex.: "O ferro lembra do frio que o feriu." para martelar frio; "Água não é amiga do que é delicado." para temperar joia). As dicas são escritas por erro, ficam no servidor e nunca revelam a sequência inteira.
- **Autoridade e anti-cola:** a sequência correta de cada tipo fica **só no servidor**. O cliente nunca recebe o "gabarito"; envia o registro de ações (o que, onde, quando, temperatura observada) e o servidor avalia. Isso também impede extrair o fluxo do cliente.

## 4. Fluxos por tipo de item (v2 — mais complexos, pedido do dev 30/11/2026)

Toda falha abaixo segue a regra geral: **a fabricação falha no fim, perde os materiais e mostra uma dica misteriosa**. Nada é bloqueado no meio.

### 4.0 Regras comuns a todos os fluxos com metal
1. **Acender antes de usar:** forja e fundição começam **frias e vazias**. É preciso levar **carvão** da pilha até elas (cada uma tem seu próprio fogo) e acendê-las. A forja ainda precisa do **fole** para ganhar calor; sem fole as brasas esfriam aos poucos.
2. **Combustível acaba:** o carvão queima com o tempo. Fogo fraco = metal não chega à cor certa; é preciso repor carvão no meio do trabalho.
3. **Pinça primeiro:** o lingote só pode ir ao fogo segurado pela **pinça**. Pegar o lingote **com a mão** e levá-lo à forja/fundição **queima a mão → falha** ("A mão que não respeita o fogo não molda nada.").
4. **Metal quente só na pinça:** pegar com a mão qualquer peça que saiu do fogo também queima → falha.
5. **Ciclo de forja (loop):** aquecer → bigorna → martelar **várias vezes no ponto certo** → o metal esfria a cada golpe → **reaquecer** → martelar de novo → … até a forma ficar pronta. O número de ciclos varia por item (ferramenta pesada pede mais).
   - Golpe **fora do ponto certo** deforma; golpe com o metal **frio** (som agudo, sem brilho) racha.
   - O "ponto certo" é lido pela peça (área que brilha/afunda), nunca por marcador de UI.
6. **Tempo de fogo:** metal tirado cedo demais não molda; deixado tempo demais (branco, faíscas) queima.

### A. Ferramentas (Forcado, Picareta) — regra-chave: o ciclo longo de forja
1. Carvão na forja → acender → fole até as brasas clarearem.
2. Pinça → lingote → brasas até **laranja-amarelo**.
3. Pinça → bigorna → martelo: golpes no ponto certo.
4. **Loop** aquecer/martelar **4–6 ciclos** (picareta: a ponta exige golpes concentrados na extremidade; forcado: a peça é **dividida** em dentes — golpes alternados em pontos diferentes).
5. **Molde de Ferramentas:** conferir a forma (fora do molde = deformada).
6. Reaquecer uma última vez até **laranja** → **balde de água** (têmpera). Frio demais = mole; branco = racha.
7. Espaço de trabalho: encaixar o cabo (lenha) e **martelar a cunha** para prender.

### B. Flechas de Ferro — regra-chave: fundir e NÃO usar água
1. Carvão na **fundição** → acender (a fundição demora mais para esquentar que a forja).
2. Pinça → lingote → fundição até **fundir por completo** (lingote parcialmente fundido = pontas falhadas).
3. Pegar o **Molde Geral** da estante e colocá-lo no espaço de trabalho **antes** de tirar o metal (sem molde pronto, o metal esfria no cadinho).
4. Verter no molde (lote de 20 pontas).
5. Esfriar **ao ar**. Água racha as pontas finas.
6. Pinça → tirar as pontas → bigorna: **um golpe leve** em cada para afiar (forte demais = achata).
7. Espaço de trabalho: cortar hastes da lenha e fixar as pontas.

### C. Tocha — regra-chave: calor breve
1. Carvão na forja → acender (sem fole: calor baixo basta).
2. Espaço de trabalho: preparar a lenha (cabo).
3. **Martelo** no carvão sobre o espaço: triturar até virar pó (pedaço grande = tocha não pega).
4. Aplicar o pó na ponta do cabo.
5. Passar **rapidamente** a ponta na forja para firmar. Tempo demais = **acende e se consome**. Com fole ligado = sempre acende.

### D. Joias de metal (anéis, brincos, colares, tiaras) — regra-chave: temperatura do metal e delicadeza
1. Carvão na **fundição** → acender. Cada metal tem seu ponto: prata funde antes do ouro.
2. Pinça → barra → fundição. Superaquecer = metal "queimado" → falha.
3. **Molde de Joia** no espaço de trabalho antes de verter.
4. Verter; desenformar com a **pinça** no ponto certo (cedo = deforma, tarde = gruda).
5. **Loop curto** na forja: aquecer **só até vermelho escuro** (joia derrete se passar) → bigorna com **golpes leves** para acertar o aro → reaquecer → … (2–3 ciclos).
6. Espaço de trabalho: rebarbar e polir.
7. Gema: cravar com **golpes leves** do martelo; força demais racha a gema.
8. **Nunca balde**: o choque térmico solta o engaste.

### E. Costura (bolsas, satchels, mochilas, máscaras) — regra-chave: ordem das etapas
1. **Molde de Mochila** da estante → espaço de trabalho → couro/linho sobre ele → cortar seguindo o molde (corte fora = peça fraca).
2. **Mini curtume:** esticar e preparar o couro **antes** de costurar (pular = costura rasga).
3. Costura: **bordas/forro antes** das alças e abas.
4. Receitas com metal (fivelas, ex.: Sturdy Pouch, Toothlock/Reinforced Satchel): fivela pela **fundição + Molde Geral** (regras 4.0 completas), **antes** da montagem final.
5. Fixar a fivela no espaço de trabalho com golpes leves.

### F. Pedras da Alma (Animarium) — regra-chave: equilíbrio (definido pelo dev, 30/11/2026)
O Animarium é **extremamente difícil de ajustar** e tem **5 válvulas** independentes. Nomes propostos:

| Válvula | Posição | Função |
|---|---|---|
| **Válvula do Cálice** | base do recipiente | assenta/ajusta o recipiente de vidro |
| **Válvula Ígnea** | embaixo (fogo) | aquece e agita os sais |
| **Válvula Algente** | lateral | resfria/estabiliza (sal de gelo) |
| **Válvula Umbral** | lateral | dá liga à essência (sal nulo) |
| **Válvula do Zênite** | bico superior | sela e conclui a pedra |

Etapas (nomes propostos):
1. **Estilhaçar** — garrafa (Nord Mead ou vinho, cheia ou vazia) no espaço de trabalho → **esvaziar** se estiver cheia (quebrar cheia = cacos molhados, vidro turvo → falha) → quebrar com o martelo. Cacos se pegam **com a pinça** (mão = corta → falha).
2. **Vitrificação** — carvão na **Fundição** → acender → cacos na fundição (pela pinça) até derreter por completo → verter no **Molde Geral** → **loop** na forja em calor baixo para dar a forma do **recipiente** (aquecer → girar/assoprar → reaquecer…). Água racha o vidro; deixar esfriar ao ar.
3. **Assentamento** — inserir o recipiente (pela pinça, ainda morno) no Animarium e ajustar com a **Válvula do Cálice**. Recipiente quente demais trinca ao assentar.
4. **Infusão Salina** — inserir os **Sais de Atronach** (fogo, gelo e nulo), **um de cada vez**. A **quantidade** de sais define o **tamanho** da pedra. Se o jogador puser sais acima do tamanho que o rank dele permite, a pedra grande **falha**, mas ele **recebe a do tamanho do rank dele** (não perde tudo; os sais a mais se perdem).
5. **Conjunção Trina** — equilibrar **Ígnea, Algente e Umbral** ao mesmo tempo, mantendo a mistura estável (a parte mais difícil). A Válvula Ígnea consome o fogo do Animarium: é preciso **repor carvão** na base durante o processo; se o fogo apaga, a mistura decanta → falha.
6. **Zênite** — ajustar a **Válvula do Zênite** (bico de cima).
7. **Colheita** — retirar a **pedra da alma preenchida**.

Leitura sem medidores: cor e redemoinho da essência no recipiente, ruído da agitação, vapor no bico, trincas no vidro quando a pressão sobe.

Pontos que tornam os fluxos diferentes: forja×fundição, água×ar, força alta×baixa, ordem das etapas, molde certo×errado. Habilidade aprendida num tipo vira armadilha em outro (ex.: temperar joia).

## 5. Dúvidas para o dev
1. ~~Aparato de costura~~ → **mini curtume sobre a mesa** (dev).
2. ~~Moldes~~ → **criar objetos novos** (dev): Molde de Joia, de Ferramentas, de Mochila e Geral.
3. **Animarium:** materiais = garrafa de cerveja + sais de atronach. **Tamanho máximo por rank (dev):** Novato = Petty (Ínfima), Aprendiz = Lesser (Menor), Adepto = Common (Comum), Especialista = Greater (Maior), Mestre = Grand (Grandiosa). Rank fabrica o seu tamanho e os menores. **Acordado (dev):** N de cada sal (fogo, gelo, nulo) define o tamanho: 1 = Petty, 2 = Lesser, 3 = Common, 4 = Greater, 5 = Grand; a pedra sai preenchida com alma do próprio tamanho.
4. ~~Resultado~~ → no sucesso, o card mostra o **desempenho**; desempenho **perfeito** dá **20% de chance de não consumir os materiais** da fabricação; o perfeito deve ser **bem difícil** de alcançar (tolerâncias estreitas, calculadas no servidor). Na falha, dica misteriosa (dev).
5. ~~Falha~~ → perde os materiais (dev); exceção do Animarium acima.
6. ~~Qualidade~~ → **sem tiers**: o item final é sempre o item normal (dev). Não precisa de pool de records de qualidade (diferente do Hearthcooking).
7. ~~Câmera/controles~~ → **WASD, Espaço, cliques do mouse** e hotkeys necessárias; **ESC sai da bancada**. Enquanto o jogador está na bancada, as teclas **não acionam outras funções** do jogo/cliente (input exclusivo da bancada) (dev).
