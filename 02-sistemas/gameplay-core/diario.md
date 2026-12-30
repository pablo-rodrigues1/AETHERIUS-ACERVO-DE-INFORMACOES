---
titulo: Diário do AetheriusGameplayCore
tipo: historico
status: ativo
responsaveis: [mercurius17, kdu, Melekyy, pablo-rodrigues1]
atualizado: 2026-12-30
tags: [diario, gameplay]
relacionados: [README.md, ../profissoes/README.md]
---

# Diário do AetheriusGameplayCore

## 2026-12-30 — Dano dos fragmentos de Novato (preparado, ainda não publicado)

- **Decisão do diretor:** Mina Fragmento de Brasa, Estilhaço de Gelo e Estilhaço de Trovão passam de 7 para **12 de dano**. O custo (15, 17 e 18 de Mágicka) e a carga (1,5 s) não mudam.
- **Motivo:** essas magias substituíram as de concentração, que causavam 8 por segundo. Como projétil, 7 de dano a cada 1,5 s rendia no máximo 4,7 por segundo. Com 12, volta a 8.
- **Comparação:** o projétil de Aprendiz causa 20 e carrega em 0,5 s, então subir de tier continua valendo a pena. São valores base, antes de perks e resistências.
- **Implantação:** plugin, registros do servidor e ficha de Classes saem juntos na próxima versão. Testes automáticos de magia passaram; falta conferir em jogo.
- **Magias na v0.60.0:** o diretor confirmou em teste no oficial que funcionam no geral, no visual, no servidor, no custo e no efeito.

## 2026-12-27 — v0.58.0 no servidor oficial

- **Implantação:** servidor `a9c7b35` e cliente `a2aa6da`, com 469 plugins, 23 módulos ativos e nenhum com falha. A staff testa no servidor oficial.
- **Força dos inimigos:** vida +50% e armadura +30% nas masmorras e no mundo aberto, aplicadas no servidor. **Decisão do diretor:** Sacerdotes Dragão e Miraak ficam fora do aumento; o Titã mantém. Complementa o [ADR-0080](../../03-decisoes/ADR-0080-perfil-de-poder-dos-inimigos-no-servidor.md).
- **Renovação das masmorras, decisão que substitui a de baixo:** a masmorra não limpa renova depois de 3 horas vazia. O prazo de 7 dias vale só para a que nunca esvazia.
- **Saque:** o baú renova junto com os inimigos. O baú final exige o chefe morto e 70% dos inimigos. O baú comum fica fechado durante o combate de quem tenta abri-lo.
- **Cobertura:** dez masmorras novas com inimigos e sete trechos completados.
- **Apresentação:** cena fixa, de frente para o personagem, por decisão do diretor. Corrigida a queda ao entrar no mundo ligada à câmera dessa tela.
- **Queda do servidor:** correção de memória das criaturas invocadas incluída, com teste permanente.
- **Aviso `[DS5] Registros parciais 343`:** não é falha. São 339 cajados, 3 arcos de cenário e o registro "desarmado", que têm tratamento próprio.
- **Ainda sem confirmação em jogo:** Atronaca de Gelo, masmorras novas e regra dos baús com dois jogadores.

## 2026-12-27 — Início da rodada de correções após a v0.57.0

- **Força dos inimigos:** decisão do diretor: vida +50% e armadura +30% sobre os valores atuais, em masmorras e no mundo aberto. O ajuste anterior deixou o jogo fácil demais.
- **Masmorras:** o saque dos baús volta só quando os inimigos renascem; toda masmorra é reiniciada a cada 7 dias reais, mesmo sem ter sido limpa; o baú final ganha uma trava contra quem atravessa correndo. A regra da trava está em desenho.
- **Também em andamento:** Mural, padronização das armaduras pesadas, ajustes da Apresentação, bancos com cofre físico, bússola e nomes das portas, lua e Atronaca de Gelo.
- **Queda do servidor em 26/12:** corrigido um acesso a memória liberada ligado a criaturas invocadas. Não há prova de que tenha sido a causa daquela queda.
- **Estado:** em desenvolvimento, nada publicado.

## 2026-12-26 — v0.57.0 no servidor oficial

- **Implantação:** servidor `2326b72` e cliente `bc90714`. O servidor subiu com 467 plugins, 23 módulos ativos e nenhum com falha. As entradas de teste local abaixo, do mesmo dia, fazem parte desta versão.
- **Sacerdotes Dragão:** decisão do diretor: feitiços de Mestre misturados aos demais, lançados pelo servidor, com carga visível de 1,5 s, e sem cajado.
- **Equipamento:** a lista provisória que o cliente envia ao entrar não apaga mais o que estava salvo. O cliente confirma o que vestiu antes de o servidor aceitar uma lista vazia.
- **Apresentação do personagem:** giro pela câmera, runas no botão e abertura horizontal, com a metade de cima subindo e a de baixo descendo. É ligada por opção no servidor.
- **Lobisomens NPC:** decisão do diretor: 2%. O servidor aplica cerca de 2% por área em volta do jogador, antes cerca de 3,4%.
- **Em aberto:** um crash nos scripts do Skyrim durante a entrada, visto também sem a apresentação. Seis sacerdotes nascem dentro do sarcófago, fora da malha de navegação. A staff ainda vai conferir as novidades em jogo.

## 2026-12-26 — Nomes e barra dos chefes, encontros desligados (teste local)

- **Nomes:** os 240 chefes das 234 masmorras ativas têm nome e título próprios, escolhidos pelo servidor. Decisão do diretor: o título fala da pessoa ou criatura e nunca cita a masmorra. A régua de estilo é "Thorgar, o Coletor de Crânios". "Miraak, o Primeiro Dragonborn" fica como está.
- **Barra de chefe:** a barra central do TrueHUD aparece para os chefes de masmorra, uma por vez.
- **Encontros de um jogador só:** o Desafiador e os demais encontros complexos da estrada foram desligados por decisão do diretor, porque dependem de diálogo e estado individuais.
- **Estado:** instalado no servidor local, aguarda teste em jogo. Nada publicado.

## 2026-12-26 — Kits, invocações, penalidade e desempenho do combate (teste local)

- **Manutenção:** decisão do diretor: a perda de 30% vale em todo golpe físico, só na peça ou arma sem cargas. NPCs e itens isentos não sofrem. Uma falha da manutenção não recusa o golpe.
- **Kits:** de 30 para 42, incluindo armas nórdicas e Falmer. Os graus seguem a progressão existente das profissões; Mestre continua bloqueado e vidro, ébano, daédrico, osso e escama de dragão seguem sem fabricação. O uso do kit mostra saldo ou motivo da recusa.
- **Invocações de NPC:** passam a ser criadas pelo servidor e recebem dano pela fórmula comum, sem saque nem experiência.
- **Vida por golpe:** dados fixos de base e raça em cache; bônus e efeitos recalculados sempre. Em bancada com 100 jogadores juntos, golpe de 1,60 para 0,47 ms e rajada simultânea de 288 para 88 ms.
- **Bancadas:** sem a parte nativa, o jogo avisa em vez de abrir a tela antiga.
- **Apresentação do personagem:** integrada e desligada por padrão. Há um crash em aberto, que também ocorre sem ela.
- **Mural r6:** fora da próxima release por decisão do diretor.
- **Estado:** instalado no servidor local, aguarda teste em jogo. Nada publicado.

## 2026-12-26 — Golpes perdidos e armadura das classes (teste local)

- **Armadura Pesada:** o valor da classe não chegava ao jogo por uma diferença de maiúsculas no nome da perícia, e a armadura exibida ficava baixa. Corrigido e provado no menu do jogo; o cliente agora confere as perícias a cada 2 segundos.
- **Golpes sem dano:** o servidor descartava o golpe pesado que não conseguia confirmar ou sem vigor suficiente. Agora ele vale como golpe comum, sem o bônus. Golpe de escudo sem confirmação e contato repetido do mesmo golpe continuam recusados.
- **Manutenção:** os avisos dizem se a carga é para armas ou para armaduras. São kits diferentes, mesmo quando o material é o mesmo.
- **Em aberto:** a tela ainda não mostra o bônus completo do refino na armadura. Falta decidir se a penalidade de 30% da armadura sem manutenção vale em todos os golpes.
- **Estado:** instalado no servidor local, sem publicação. Próximo passo: novo teste do diretor.

## 2026-12-26 — Fórmula sempre ativa, passagens das masmorras e mundo aberto (teste local)

- **Fórmula de dano:** todo golpe físico passa pela fórmula própria. Dado ausente vira valor neutro só naquela parte da conta e fica no registro. Os punhos, antes desligados na configuração, também entram.
- **Confirmado pelo diretor:** a redução de 40% na armadura fica, e o mundo aberto recebe o mesmo ajuste de vida e armadura das masmorras, inclusive os animais. O sacerdote Krosis segue com perfil próprio.
- **Entrada fechada sem a fórmula (decisão do diretor):** se os dados da fórmula de dano não carregarem, ninguém entra, nem a staff, até a correção. O jogador recebe um aviso e o console mostra `[DS5] ENTRADA BLOQUEADA`. Um item isolado incompleto não fecha o servidor. Como os dados são conferidos contra os plugins, trocar um plugin usado por eles sem gerar os dados de novo também fecha a entrada. Testado no servidor local com login simulado, com dados bons e adulterados.
- **Passagens:** o servidor não executa os scripts de puzzle do jogo, então alavancas e portas de garra não respondiam. Um plugin novo retira grades, portas de puzzle e teias e fixa pontes. Das 239 masmorras, 211 têm caminho estimado pela malha de navegação e 28 estão sem conclusão. Falta percorrer em jogo.
- **Desempenho:** menos trabalho repetido por NPC e no efeito do lobisomem. O ganho em FPS ainda não foi medido em jogo.
- **Queda mais comum do cliente:** segue sem correção. Há um mecanismo provável, ligado ao uso de móveis, e um roteiro para confirmar.
- **Estado:** instalado no servidor local, sem publicação. Próximo passo: teste do diretor.

## 2026-12-26 — Rebalanceamento das masmorras no servidor local

Em um teste do diretor na Bleak Falls Barrow, nível 40, apareceram três problemas: nomeados fora das próprias masmorras, dano mínimo nos draugrs e inimigos que só um dos jogadores via.

- **Decidido:** vida em 36% da anterior, níveis e teto 100 mantidos, nomeados só como chefes das próprias masmorras.
- **Aguardando confirmação:** redução de 40% na armadura e aplicação do ajuste também no exterior.
- **Dano:** corrigidas as recusas da fórmula nova por armadura encantada, registro sem palavras-chave, tocha vestida e NPC sem perícia.
- **Inimigos presos:** a cópia de um inimigo que esperava uma fala terminar podia ficar na tela sem prazo. Agora ela sai em poucos segundos. A ligação com o relato é muito provável, mas falta confirmar em jogo.
- **Risco:** as masmorras das categorias iniciais podem ter ficado fáceis demais para personagens de nível alto.
- **Estado:** instalado no servidor local, sem publicação. Próximo passo: teste com dois jogadores.

[Regras e números](progressao-inimigos.md#ajuste-das-masmorras-26122026-em-teste-no-servidor-local).

## 2026-12-21 — Candidata v0.54.3

As pré-releases do [servidor `6782905`](https://github.com/AetheriusRP/aetherius-server/releases/tag/v0.54.3) e do [cliente `35819ba`](https://github.com/AetheriusRP/aetherius-client/releases/tag/v0.54.3) foram publicadas e conferidas por tag, notas e SHA-256. A revisão de contingência terminou sem achado crítico ou alto. O roteiro de implantação usa apenas os 18 arquivos de execução do gamemode. A troca e a reversão passaram em uma cópia local da v0.54.2. A implantação na VPS e o teste em jogo continuam pendentes. Veja o [roteiro técnico](README.md#candidata-v0543) e o [ADR-0088](../../03-decisoes/ADR-0088-diagnostico-e-retorno-v0543.md).

| Suíte automatizada de integração | Aprovados na v0.54.2 | Aprovados na candidata | Falhas em cada execução | Pulados em cada execução |
|---|---:|---:|---:|---:|
| Servidor | 1.973 de 1.989 | 1.999 de 2.015 | 12 | 4 |
| Cliente | 195 de 196 | 202 de 203 | 1 | 0 |

As falhas coincidem por nome com as da base, inclusive a de favoritos no cliente. Os testes focados passaram em separado (70 de 70 para inimigos e 24 de 24 para o cliente). A próxima etapa é revisar as falhas existentes e validar a candidata com dois clientes, seguindo o [roteiro de coleta](../../07-guia-da-staff/versao-0543.md).

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- Versão implantada com o servidor `78980c8` e o cliente `f676a23`. Migração 0017 aplicada e inicialização sem falha de módulos. N1, B1–B4, S1–S3, T2 e C1 integrados.
- Próximo passo — Validar em jogo a persistência do nome e os efeitos sobrenaturais. As quedas na entrada e no pântano seguem abertas.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-15 (v2.2, entrega) — Classes de inimigos, invocadores, população por tamanho, máscaras e Miraak Divino (Pablo / Claude Opus 5.5 + GPT-6.3 Astra)

- **Classes de inimigos:** nove classes no estilo MMORPG: Baluarte, Algoz, Batedor, Sombra, Arauto, Arcano, Lâmina Arcana, Necromante e Invocador. O servidor lê o equipamento e os feitiços do NPC (físico, à distância, mágico) e escolhe a classe. Kits que variam por lista nivelada são classificados no spawn, a partir do kit resolvido, com até 3 tentativas determinísticas. Foram 3.651 bases elegíveis e 43 em revisão.
- **Fontes:** jogo base, Update e DLCs, mais os 18 mods do separador Inimigos do MO2, com prioridade Humanoid Dragon Priests, Better Vampire NPCs, Lawless e The Restless Dead. Armaduras só do jogo base, das DLCs, de Steel Plate Armors e de Sentinel. Todas as variantes entram, sem amostragem.
- **Força de sala:** desvio em relação ao Poder V2 entre −0,63% e −2,55% em todas as faixas, dentro do limite de ±5%.
- **Invocações:** o Necromante invoca mortos-vivos, e o Invocador invoca elementais e Dremoras. Ondas a cada 6 s, com até 1/2/4/7/10 por invocador conforme a faixa e no máximo 16 por dungeon. Invocações não dão XP nem saque.
- **População por tamanho:** normais com 10–20 / 15–30 / 25–40 / 35–60 / 55–70 inimigos; pequenas (1 célula e menos de 3,2M unidades² navegáveis) com 0 a 8. São 51 pequenas e 183 normais, com 6.212 posições de referência. A dificuldade cresce com a profundidade, e os grupos são montados como party.
- **Exterior:** raros com 0,35% cada; troll com 2,5%.
- **Máscaras:** cada um dos 12 sacerdotes com máscara própria a usa equipada (só visual; não sai do corpo). Sorteio independente de 5% de uma unidade, raridade Mítico, com efeitos sempre do Artificer. Vahlok não tem máscara.
- **Miraak, tier Divino:** novo tier acima do Mítico, com teto de 3 inimigos; Miraak é o único por enquanto. 1.000.000 de HP, armadura 1000, resistência mágica 90%, Magicka 50.000 com regen normal, dano ×3, nível 100 e escala 1,3. Conjunto completo e espada no lugar do cajado. Três feitiços mestres, três especialistas e três gritos, com dano calculado no servidor; o cliente só mostra o efeito visual. Saque de 30 itens, mais 5% de máscara e 5% de espada.
- **Reset:** dungeon limpa volta em 720 min, abandonada em 180 min, e o exterior em 60 min.
- **Testes:** T1 a T20 aprovados. O pico de carga do T7 (1.488 ms) foi corrigido para no máximo 30,6 ms, com P95 de 4,1 ms.
- **Revisão §4:** sem achados abertos. Propriedades novas só são escritas pelo servidor; invocações bloqueadas de XP e saque no servidor; teto Divino verificado no boot.
- **Entrega Final 2.2:** `Progressao_Inimigos/ENTREGA_ProgressaoInimigos22_2026-12-14`, com zip. Está no repositório privado `pablo-rodrigues1/aetherius-progressao-inimigos`, e o guia interativo, com crônicas dos sacerdotes e do Miraak, em https://pablo-rodrigues1.github.io/aetherius-progressao-inimigos-site/.
- **Próximo passo:** integração no oficial e validação com vários jogadores pelo roteiro em jogo da entrega.

## 2026-12-14 (v2.1, entrega) — Sacerdotes nomeados com títulos e Entrega Final 2.1 (Pablo / Claude Opus 5.5 + GPT-6.3 Astra)

- **Sacerdotes nomeados:** os 13 Sacerdotes Dragão nomeados agora ficam nas suas dungeons, com título. Exemplos: "Hevnoraak, o Senhor da Crueldade" em Valthume, "Ahzidal, o Imperador do Fogo" em Kolbjorn Barrow e "Miraak, o Primeiro Dragonborn" na sala final do Templo de Miraak.
  - Apocrypha fica fora dos perfis e só se alcança por missão.
  - Zahkriisos fica na câmara de Bloodskal, dentro do perfil Raven Rock Mine.
  - O servidor cria cada sacerdote na posição original. Hevnoraak, Otar e Nahkriin vêm desligados no jogo base, e Nahkriin e Rahgot dependem de um "pai" de ativação. O cliente continua bloqueando a cópia colocada.
- **Outros chefes com título:** General Falx Carius, Orchendor, Mikrul Gauldurson, Jyrik Gauldurson e Lu'ah Al-Skaven. Sigdis e Karstaag ficaram de fora porque o ponto do chefe não foi validado.
- **Exibição:** com o inimigo vivo, o nome mostra título e nível; no corpo, só o título. O título vem do servidor por propriedade replicada, e o cliente não consegue defini-lo.
- **Saque:** 10 itens por sacerdote. Nenhuma máscara entra no saque atual.
- **Distribuição:** o Templo de Miraak passou para Muito Difícil, e o total fica 46/59/62/42/25 em 234 perfis.
- **Entrega Final 2.1:** `Progressao_Inimigos/ENTREGA_ProgressaoInimigos21_2026-12-14`, com 203 arquivos. A entrega de Classes é pré-requisito. Leva o mod `AETHERIUS - GUARDA DE NPCS`, que corrige os guardas invisíveis e atacáveis, e as migrations de saque.
- **Testes:** T1 a T12 passaram, incluindo a duplicação de saque corrigida (T11) e o dano que não aceita multiplicador do cliente (T12).
- **Revisão §4:** sem achados abertos.
- **Repositórios:** a entrega completa está no repositório privado `pablo-rodrigues1/aetherius-progressao-inimigos`. O guia interativo está em https://pablo-rodrigues1.github.io/aetherius-progressao-inimigos-site/.
- **Próximo passo:** integração no oficial e aceite pelo roteiro em jogo da entrega.

## 2026-12-14 — Update de Classes: Entrega Final 1.0.1 aprovada (Pablo / orquestração)

- **Entrega:** `Classes_Perks/ENTREGA_UpdateClasses_2026-12-13`, versão 1.0.1, com 452 arquivos e `SHA256SUMS.txt`. Contém 4 patches sobre `aetherius-server@149c377` (nativo, gameplay, gamemode e consulta da aba) e 1 patch sobre `aetherius-client@1bab047` (aba Classes no CEF). Mod `AETHERIUS - CLASSES` só com recursos de UI. Sem ESP e sem SQL novo.
- **Revisão §4:**
  - O achado alto da primeira candidata (a aba removia `selectClass`, `allocateAttributes` e campos do snapshot) foi corrigido na 1.0.1.
  - Achado médio aceito com monitoramento: o p99 do lote de movimento vai de 3,2 ms (camada desligada) para 15,2 ms com 40 bots.
  - Nenhum achado crítico ou alto em aberto.
- **Provas:** 517/517 itens, negativas e replay no Core com PostgreSQL temporário, regressões e aplicação em cópia limpa dos dois repositórios.
- **Próximo passo:** integração no oficial e validação com 2 a 3 jogadores (`08_TESTES/ROTEIRO_EM_JOGO.md`), acompanhando o tempo de tick.

## 2026-12-14 (v2.1) — Dungeons por família, mundo exterior, invocações e reaparecimento (Pablo / Claude Opus 5.5 + GPT-6.3 Astra)

- **Dungeons:** categoria pela família predominante ([revisão do ADR-0077](../../03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md)). 234 perfis em 46/59/63/42/24. Cinco dungeons de vampiros entraram no Muito Difícil. Sedes de facções de jogadores saíram. Dragões e Thalmor nunca aparecem. Krosis fica no pico original.
- **Exterior:** só o servidor cria inimigos e fauna. Fauna com curva própria até o nível 50; esqueleto, Renegado, draugr, spriggan, lobisomem e gigante com 0,25% cada; troll 2%; bandidos em grupos de 1–2, 2–3 e 3–4. Nada nasce perto de portos (37 áreas), cidades e vilas (53 núcleos) e a menos de 768 unidades das estradas. Restam 1.455 pontos.
- **Cliente:** bloqueia NPCs e fauna colocados pelo jogo e preserva invocações (jogador, NPC, Shadow Clone, Trickster, Unbound Atronach), atores comandados e cópias do servidor. Corrigida a limpeza que apagava invocações. Rastrear a origem por SKSE fica como etapa futura.
- **Reaparecimento:** corrigido o erro em que o servidor tratava NPC como jogador (65535) e fazia inimigos voltarem em 25–30 s em vez de 1 hora. O sumiço em combate não tem causa única comprovada; há registro de diagnóstico para o oficial.
- **Classes:** o patch de inimigos foi refeito para aplicar depois da entrega de classes (mesmo update oficial).
- **Revisão §4:** um achado alto (reidratação derrubava o módulo com linhas antigas incompatíveis) corrigido e testado; um baixo no exterior corrigido. Sem achados abertos.
- **Próximo:** Entrega Final 2.1 quando pedida; validação em jogo no oficial pelo roteiro.

## 2026-12-14 — Poder V2 e Entrega Final 2.0 da progressão de inimigos (Pablo / Claude Opus 5.5 + GPT-6.3 Astra)

- **Feito:** Poder V2 implementado. A força cresce com o nível do NPC também dentro de cada categoria (curva de HP, armadura até ~400 no topo do Muito Difícil, resistência mágica e dano). Papéis atacante, guardião, atirador e conjurador saem do kit real do NPC, com elite e boss por cima. Fraquezas de família mantidas (mortos-vivos fracos a fogo, por exemplo). O perfil fica congelado em cada geração da dungeon.
- **Alvo de grupo:** Médio pensado para party de 5. Difícil e Muito Difícil, para 10 jogadores ou mais. Sacerdotes Dragão continuam nível 100, 100.000 HP, armadura 500 e 75% de resistência mágica.
- **Salas:** montadas a partir dos pontos de spawn reais. Das 56 dungeons altas, 13 têm ao menos uma sala com duas frentes e 43 usam uma frente.
- **Desligado por segurança:** pulso, selo contra dano concentrado e limite de cura passiva ficam desligados até o servidor validar esses eventos sozinho.
- **Entrega:** `Progressao_Inimigos/ENTREGA_ProgressaoInimigos_2026-12-14` (versão 2.0, base `149c377`). Patch aplicado em cópia limpa; testes automatizados (regressão, banco, loot por faixa, sacerdotes, curva V2) e boot sem falhas.
- **Revisão de segurança:** nenhum achado crítico ou alto introduzido pela entrega. Contra NPCs V2 e sacerdotes, o servidor ignora o bônus de dano informado pelo cliente. Dois riscos altos já existentes continuam com as equipes responsáveis: queda do servidor entre a entrega do item e a gravação do saque (loot) e bônus de dano do cliente contra alvos comuns (combate).
- **Próximo:** validação em jogo no servidor oficial com 1, 5 e 10 jogadores, seguindo o roteiro da entrega.

## 2026-12-14 — Update de Classes: UI escolhida (Pablo / orquestração)

- **UI:** escolhida a Opção 16, ajustada na Opção 17. Os retratos v2 foram aprovados, assim como o Anti-Mago v3. A aba Classes terá zoom pelos atalhos **Ctrl +** e **Ctrl −**, usando o mecanismo já existente no cliente.
- **Estado:** a implementação da UI e a Entrega Final `ENTREGA_UpdateClasses` estão em andamento. A validação final em jogo, com vários jogadores, está prevista no servidor oficial.

## 2026-12-13 — Decisões A1–H1 de Classes e Leveling (Pablo / orquestração)

- **A1:** mantida a cópia com o equipamento atual do dono; armas vinculadas expiram junto com o tempo restante das armas do dono.
- **B1–B3:** Embershard, Frostshard e Thundershard substituem Flames, Frostbite e Sparks nas classes afetadas, no grimório e na Biblioteca, com os nomes em português dos registros. **B4:** Fire Bolt/Firebolt fica uma única vez em Aprendiz no Piromante.
- **C1:** Oakflesh, Stoneflesh, Ironflesh, Steadfast Ward, Greater Ward, Windwalker, Magelight e a Shell do elemento entram para ensino no Colégio nas classes em que aparecem no grimório; Criomante não recebe Stoneflesh, que não consta para ele.
- **D (geral):** as diferenças de tier entre classes são válidas; se as fontes divergem para a mesma classe, prevalece a política do Colégio, e, sem política, a ficha. **D1–D9:** Windwalker e Magelight em Adepto para Criomante, Eletromante e Piromante; Windwalker em Aprendiz para Trapaceiro; Vampiric Bolt em Adepto para Cavaleiro Negro; Detect Life em Aprendiz para Druída e Curandeiro; Dispel em Aprendiz para Curandeiro; Grand Ward, Circle of Protection e Mutagen em Especialista para Curandeiro; Invisibility, Fade e Weakness to Fire em Especialista para Trapaceiro; Lobo Espectral em Novato para Druída; Bound Shield em Novato para Anti-Mago.
- **E1:** Bound Shield usa somente o registro de Mysticism; o de LostGrimoire sai do grimório e da Biblioteca. **E2–E3:** Paladino mantém Circle of Life em Adepto e Curandeiro mantém Font of Life em Mestre; não há um segundo SPEL para Circle of Vitality nem Font of Vitality, então esses pares ficam pendentes de registro distinto. **E4:** Dire Wolf é o mesmo Lobo Espectral e não fica separado. **E5:** Ebonyflesh do Druída fica em Especialista.
- **E6:** Shadow Clone fica no Anti-Mago, em Adepto, como poder de voz, duração de 60 s e recarga de 120 s. Trickster fica só no Trapaceiro, em Mestre provisório. **E7:** Curandeiro mantém Close Greater Wounds e Greater Healing. **E8:** Aura of Thorns fica uma vez, em Especialista para Curandeiro.
- **F1:** nomes exibidos em português: Scion's Embrace passa a Abraço do Progenitor; Stendarr's Aura passa a Aura de Stendarr.
- **G1:** Dual Flurry aumenta dano, não velocidade de ataque. **G2–G4:** Ímpeto de Vitória restaura 100 de Vigor; Ferimentos Mortais usa 15% de dano extra com machado de batalha; Totem das Águas dura até 35 s.
- **H1:** nos níveis 1–4, perícias próprias da classe começam em 10 e as demais em 0; no nível 5, todas ficam em 20. Para o Guardião, as perícias próprias iniciais são Bloqueio e Armadura Pesada.

## 2026-12-13 (rodadas 4 e 5) — Poder dos inimigos, loot por faixa e sacerdotes boss (Pablo / Claude Opus 5.5 + GPT-6.3 Astra)

- **Achado:** perks e nível de habilidade de NPC não alteram o dano no servidor (15 de 15 NPCs da sonda). O serviço de perfis DS-5 não é criado quando as origens classes, raças e pedras estão em `off`. Isso também tira as skills de classe do jogador do dano calculado pelo servidor. O estado no oficial ainda não foi confirmado.
- **Decisão:** perfil de poder numérico no servidor por família/papel × categoria, sem ESP ([ADR-0080](../../03-decisoes/ADR-0080-perfil-de-poder-dos-inimigos-no-servidor.md)). Ensaio só com genéricos de dungeon, custo de magia neutro.
- **Loot:** Muito Fácil ganhou curva própria. Multiplicador de ouro de 1 / 1,5 / 2 / 3 / 4 de Muito Fácil a Muito Difícil. A reserva opcional de loot foi removida porque duplicava o sistema existente.
- **Bosses:** 245 bosses em 239 dungeons. Os 6 sacerdotes que não eram boss (Darkmire Crypt, Twin Sonaak, Forelhost e Valthume) viraram bosses, e os 25 sacerdotes dão 10 itens cada. Nenhum boss sai das famílias de Coleta ou Caçador. As 12 dungeons sem baú final usam o ponto normal.
- **Testes:** build, boot, 37 regressões, 8 de combat-sync, 48 controles nativos, 137 pares controlados e 132 pares com bases reais aprovados.
- **Próximo:** teste em jogo com dois jogadores. Confirmar com a equipe de classes os modos das origens no oficial e a interação com a camada `classes-perks`.
- **Bloqueios:** nenhum técnico. Riscos preexistentes ficam com as equipes de combate (razão de dano do cliente contra alvos comuns) e de loot (queda entre a entrega e a gravação).

## 2026-12-13 — Progressão de inimigos no `enemy-system` (Pablo / orquestração IA)

- **Feito:** Pablo passou a atuar no `enemy-system` para tornar a progressão dos inimigos independente do nível dos jogadores (mundo unleveled). As regras e o estado técnico estão em [Progressão de inimigos e dungeons](progressao-inimigos.md).
- **Causa raiz:** a ponte anterior calculava o nível exibido do inimigo usando o nível de classe do observador e, em alguns casos, o nível do personagem que matou o NPC. Isso fazia os mesmos bandidos mudarem de nível quando o jogador avançava.
- **Decisões do usuário:** cinco faixas fixas; Muito Difícil restrita às dungeons com Sacerdote Dragão; 7,95% aceito sem criar sacerdotes; Sacerdotes Dragão míticos no nível 100 com HP máximo de 100.000, armadura 500 e resistência mágica de 75%; bônus de dano informado pelo cliente ignorado pelo servidor contra esses míticos; o boss fica na sala do baú final. O balanceamento dos níveis iniciais pertence ao sistema de classes.
- **Estado:** camada local ativa para o núcleo; testes automatizados e boot local registrados. O teste em jogo com dois jogadores, a revisão de 12 dungeons sem âncora de baú e os patches opcionais de PvE e loot continuam pendentes. PvE e loot estão desligados, aguardando as equipes responsáveis.
- **Próximo:** combinar a divisão do trabalho com mercurius17, kdu e Melekyy; realizar o teste em jogo com dois jogadores e encaminhar as pendências às equipes de combate e loot.
- **Bloqueios:** homologação em jogo e âncoras dos 12 baús; integração dos patches opcionais depende das equipes de combate e loot.
- **Decisões:** [ADR-0077](../../03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md), [ADR-0078](../../03-decisoes/ADR-0078-sacerdotes-dragao-miticos.md) e [ADR-0079](../../03-decisoes/ADR-0079-boss-na-sala-do-bau-final.md).
- **Divisão do trabalho:** deve ser combinada com mercurius17, kdu e Melekyy.

## 2026-12-13 (noite) — Perks e feitiços de classe: camada local aprovada para teste em jogo (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)

- **Feito:** criamos a camada local desligável `classes-perks` no servidor de testes. Os repositórios oficiais não foram alterados. Ela cobre as 18 classes: 351 perks e 181 feitiços e poderes que o jogador aprende em RP com o Colégio. A classe não concede nenhum feitiço.
  - O servidor passou a decidir: perks de dano e defesa, efeitos temporários de armadura e resistência, mantos, auras, áreas, cura em grupo, teletransporte, Bestow, Desintegrar Arma, velocidade de ataque, invocações, armas vinculadas e poderes com recarga.
  - Os 6 achados altos de autoridade da auditoria foram fechados.
  - O movimento continua validado pelo caminho original. A camada só imobiliza por efeito próprio e não veta velocidade, para não conflitar com os poderes sobrenaturais nem com o anti-deslize.
- **Decisões do dono do projeto:**
  - Feitiços e poderes só por RP com o Colégio.
  - Shadow Clone e Trickster são poderes diferentes, ambos do Anti-Mago, nos tiers Adepto e Mestre. O tomo do Shadow Clone entra na lista do Colégio.
  - Shadow Clone dura 60 s, com recarga de 120 s.
  - As cópias herdam os máximos, todas as perícias, os níveis e as perks do dono.
  - Nenhuma invocação ataca o dono, exceto o Unbound Atronach.
  - As armas vinculadas funcionam nas duas mãos, inclusive no clone.
  - `weaponPoison` continua desligado.
- **Provas:** 532 de 532 itens em testes unitários e com bots. Comparações de movimento com a camada ligada e desligada sem correção extra. Carga com 40 bots: p99 de 4,5 ms por tick. **Ainda não há teste em jogo.**
- **Próximo passo:** teste em jogo com 2 a 3 jogadores, decisões editoriais (grimório e divergências entre fichas e registros) e conversa com mercurius17, kdu e Melekyy antes do patch para o oficial.

## 2026-12-13 — Auditoria e correção das perks e feitiços de classe (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)

- **Motivo:** os testes de 14/11 (Criomante, Trapaceiro e Cavaleiro Negro) e de 11 e 12/12 (Paladino) mostraram perks e feitiços de classe sem efeito.
- **Auditoria das 18 classes**, somente leitura, nos commits 149c377 (servidor) e 1bab047 (cliente). A causa principal está no compilador físico do combate. As referências das condições de perk usam `plugin|FormID` no catálogo, mas o leitor espera `FormID:plugin`. Por isso só 3 das 151 perks contribuem hoje para o dano. Um ensaio que só normaliza esse formato sobe a conta para 19, incluindo as maestrias, Força Furiosa e Conjunto Pesado.
- **Outras lacunas, todas comuns a todas as classes:**
  - os efeitos temporários (armadura, resistência, Golpe Deformante) não são consultados pelo cálculo de dano;
  - não existe executor no servidor para mantos e auras, áreas e nuvens, efeitos de grupo, efeitos ao acertar e ao matar, teletransporte, Bestow, Desintegrar Arma e velocidade de ataque;
  - a cura não depende do HP do alvo (Misericórdia);
  - a barreira não reduz o custo (Barreira Vigilante).
- **Revisão de segurança:** 6 achados altos de autoridade. O servidor ainda aceita do cliente a razão de dano, a força da barreira, a armadura informada e a flag de dupla conjuração.
- **Decisão:** o dono do projeto autorizou a correção em 13/12. Ela vai numa camada local desligável do servidor de testes, sem alterar os repositórios oficiais. O que for para o oficial seguirá como patch. `weaponPoison` continua desligado. Divergências de design entre fichas, catálogo e grimório (Dual Flurry, variantes de feitiço) aguardam decisão.
- **Recomendação:** combinar com mercurius17, kdu e Melekyy antes de levar os patches ao oficial.
- **Próximo passo:** levantar os registros reais pelo houseCARL, corrigir o compilador e, em seguida, a autoridade, o serviço de efeitos e os executores de mantos e áreas.

## 2026-12-12 — Executor das Bancadas V3 na `main`

- O [PR #2](https://github.com/pablo-rodrigues1/AetheriusGameplayCore/pull/2) foi incorporado à `main` em [`c2e0b0b`](https://github.com/pablo-rodrigues1/AetheriusGameplayCore/commit/c2e0b0bbbb5145b9f3626eb9dd40ad025d491ae7) por autorização do responsável pelas bancadas. O commit leva o executor autoritativo das Bancadas V3 para `modules/crafting-system/v3`: handlers do servidor, validação, replay WASM com SHA-256, 25 catálogos com 3.874 de 4.278 receitas habilitadas, testes e documentação. Inclui também a migration `0015_gc_artificer_pending_failures`.
- O pacote é separado e chega desligado no host. A progressão continua com o governador de profissões.
- Build, typecheck, 21 testes V3 e 17 cenários de paridade passaram. O `npm test` geral para na ausência dos exports B2, o que já acontecia na `main`.
- Pendente: validar a migration no PostgreSQL, integrar no host e fazer o aceite em jogo antes da ativação em produção. Sistema documentado em [estacao-artesaos](../estacao-artesaos/README.md).

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-06, impacto do Combat Sync NG (pablo-rodrigues1 / Claude)

- **Impacto:** o novo sistema [Sincronização de Combate NG](../combate-sync-ng/README.md) estende a validação de hit do servidor (C6): compensação de latência no alcance, cooldown por golpe com `swingId`, `AttackEvidence` configurável para BFCO NG/For Honor e Papyrus `OnHit` depois da validação. Lê as `aetheriusCombatFixes` (`meleeReach`, `powerAttackEvidence`) existentes. Tudo atrás de flags `aetheriusCombat.syncNG.*`, desligadas por padrão; com elas desligadas, o comportamento atual é preservado.
- **Recomendação:** combinar com pablo-rodrigues1 antes de mexer nos mesmos pontos ou ligar as flags no oficial.
- **Decisão:** [ADR-0058](../../03-decisoes/ADR-0058-sincronizacao-de-combate-ng.md).

## 2026-11-18, documentação de profissões consolidada no Acervo (Gemini)

- **Feito:** Documentação dos módulos `profession-system`, `gathering-system`, `crafting-system`, `refinement-system` e `enchantment-system` (além de receitas de kits em `durability-system`, política de balanceamento configurável e migrations `0013`/`0014`) publicada em [Profissões](../profissoes/README.md), com guias da Staff correspondentes. Sem alteração de código.

## 2026-11-16, causa do ataque travando e kit atualizado (kdu / Claude Opus 5.5)

- **Ataque/animação travando depois da tela de aparência (causa achada):** ao fechar a tela, o cliente segura os controles até a sessão nova chegar (holdControlsUntilSession). O código antigo chamava disablePlayerControls a cada quadro em que algo religava os controles, por até 90 s; o jogo forçava o estado padrão sem parar e nenhum ataque passava. Bate com o teste de 15/11 (IdleForceDefaultState ~12 vezes por segundo de 17:10:15 a 17:13:49). A correção de 14/11 (desligar uma vez e soltar 8 s depois do personagem recarregar) estava no patch do pacotão, mas **nunca tinha entrado no cliente do kit de teste**. Simulador com as funções tiradas do próprio cliente: antes 1.408 bloqueios em 2 min e 90 s preso; depois 2 bloqueios e 10 s.
- **Kit de teste:** o cliente do kit é de uma linhagem mais antiga que a v0.38 e não recebia o patch de cliente do pacotão. Aplicadas no cliente compilado do kit as correções de: controles (acima), pergaminho (scrollitem), habilidades raciais (Nórdico em qualquer raça, distorcia teste de gelo) e pacote de propriedade de ator inexistente (exceção cortava os pacotes do quadro). Ficam de fora no kit: tecla de voz no mouse (depende do launcher) e L/R (interface). Servidor do kit já tinha as correções de servidor.
- **Fogo sem dano contínuo:** não é bug. No modpack (Mysticism) o Firebolt é dano de impacto (20, duração 0); o Flames é que dá dano por segundo.
- **Atronach parada e atacando a dona:** sem registro; o código não mostra caminho para isso (servidor recusa dano da invocação na dona, cliente encerra briga com amigos, Dovahzul não tem lógica de invocação para comparar). Kit ganhou diagnóstico: linhas [magic] no servidor e Platform/Logs/aetherius-invocacao-logs.txt no cliente, recolhidos pelo MANDAR-RESULTADOS.
- **Comparação com o Dovahzul:** eles não reconectam depois da tela de criação; o nosso cliente reconecta e segura os controles nesse intervalo, que é onde o travamento nascia.

## 2026-11-15, pergaminho e ataque travando (kdu / Claude Opus 5.5)

- **Pergaminho (corrigido):** o teste de 14/11 mostrou no log do jogo "deserializeArg - Class scrollitem not found". O servidor manda o tipo do Papyrus ("scrollitem") e no SkyrimPlatform a classe do pergaminho é "Scroll", então EquipItem e EquipItemEx de pergaminho estouravam no cliente e ele nunca ia para a mão. Correção em `client/src/services/services/spSnippetService.ts` (tabela PAPYRUS_PARA_SP), dentro do patch de cliente do pacotão v0.38. Não visto em jogo.
- **Ataque/animação travando (em investigação):** no teste de 15/11, cada vez que a tela de aparência fechava o cliente reconectava e as sessões se sobrepunham. Durante 3,5 min o servidor recebeu "IdleForceDefaultState" 16 vezes por segundo (corta qualquer animação); os ataques só voltaram depois da reconexão seguinte. Origem exata do comando repetido não achada.
- **Entrega:** "ENTREGA COMPLETA 15-11" junta pacotão, física de cabelos e capas, lobisomem, olhar, ocarina e Túnica. Os 7 patches aplicam em sequência na v0.38 pura e o cliente compila com todos juntos.
- **Também pendente:** fogo sem dano contínuo; atronach invocada parada e atacando a dona (falta registro).
- **Próximo:** achar quem manda o IdleForceDefaultState repetido; teste em jogo do pergaminho.


- **Contrato:** só o Arquimago retira o vínculo de escola dos Magos sem expulsar o membro. A insígnia correspondente é revogada pelo journal; nova atribuição por professor/líder é possível após a retirada.
- **Limite:** não altera filiação à guilda, keyword do vínculo, catálogo autorizado, magias ou controlador de conjuração. O cronograma é informativo. Integração e homologação no runtime oficial permanecem pendentes.
- **Referência:** [Guildas](../guildas/README.md), [ADR-0016](../../03-decisoes/ADR-0016-quartos-escolas-e-cronograma-dos-magos.md).


## 2026-11-15, separação física da conjuração e dos painéis (Melekyy / Codex)

- **Pedido:** conferir e retirar scripts de conjuração que ainda estivessem junto do projeto de Guildas.
- **Entrega:** complemento candidato, pacotes e backup anterior transferidos ao projeto local `SIstema de Summons`, com 21 arquivos conferidos por hash. Ferramentas históricas que operavam os dois sistemas foram retiradas da distribuição atual de Guildas e preservadas no histórico separado. Nenhum código ou ZIP publicado.
- **Verificação:** 13 testes do candidato no destino aprovados. Dependências retidas e entrypoint de Guildas conferidos sem controlador de conjuração; novo pacote dos painéis inspecionado. Conjuração continua ativa no SkySync, com duas referências registradas na consulta, sem mudança de configuração ou reinício. Limites, duração, aparência e acompanhamento não foram alterados.
- **Próximo:** permanece a integração/homologação da adaptação na base oficial completa. Esta checagem não substitui jogo com dois clientes humanos; ver [estado da conjuração](conjuracao.md).

## 2026-11-15, impacto do planejamento COMÉRCIO (koy / Codex)

- **Referência:** [empresas, profissões e imposto comercial](../expansao-dos-paineis/comercio-empresas-e-profissoes.md), aprovado pelo usuário após revisão e confirmação de publicação.
- **Impacto em GameplayCore e profissões:** Empresas poderão contratar profissionais, mas emprego/titularidade não concedem profissão, rank ou receitas. A progressão permanece com os sistemas competentes; salários, vínculos e integração econômica ainda precisam de implementação. Nenhum código ou catálogo do Core foi alterado.
- **Próximo:** combinar os contratos e responsáveis antes da implementação; esta entrada registra uma dependência de planejamento.
- **Bloqueios:** nenhum para a referência documental; sem alteração da fase de implantação do sistema.

## 2026-11-15, escopo da publicação (Melekyy / Codex)

- **Pedido do dev:** subir somente a documentação no acervo. Código, ZIP candidato e backup anterior permanecem locais; não criar repositório de código nem publicar release nesta etapa.
- **Feito:** documento de conjuração, quadro técnico e progresso alinhados a esse escopo. A instalação privada confirmada e as evidências anteriores permanecem registradas.
- **Próximo:** obter os fontes completos oficiais e homologar a integração; a publicação documental não altera o estado de validação da candidata v0.38.
- **Bloqueios:** permanecem a falta da base completa e os testes oficiais pendentes. Nenhuma mudança de código ou implantação nesta atualização documental.

## 2026-11-15, conjuração no privado e complemento v0.38 (Melekyy / Codex)

- **Feito:** backup do pacote original e dos fontes/configuração/dados/arquivos privados anteriores. Conjuração reativada em execução com `skySummonActorV5`, limite de duas e acompanhamento nativo. A definição V4 arquivada foi preservada. Nenhum bundle/binário foi substituído, sem reiniciar jogo/servidor.
- **Confirmação do usuário:** as duas criaturas permanecem e acompanham após o roteiro de caminhar e atravessar porta/instância. A leitura seguinte encontrou duas referências ativas e duas cópias carregadas seguindo por `native-package-v2`, sem erros; houve substituições registradas por novas conjurações.
- **Adaptação oficial:** complemento separado com criação normal do modelo de conjuração, ordenação segura do callback, preservação do acompanhamento pelo host e opção explícita de duas criaturas. O código anterior das funções e o ZIP acumulado foram preservados. Os fontes completos puros não foram localizados; o código recuperado do mapa do cliente é pós-loader e não certifica a revisão pura.
- **Verificado:** 135/135 testes de Sync; teste isolado do addon com 179 magias, áreas/portas e FIFO; 13/13 testes do complemento, incluindo os quatro de amizade do pacotão e a recriação local com contexto novo; simulação/aplicação em cópia do bundle e reversão exata. O teste do instalador usou fixture de servidor, sem comprovar aplicação à base oficial completa.
- **Próximo:** integrar e compilar sobre os fontes completos oficiais e homologar com dois jogadores humanos, troca de host, instâncias, expiração e reconexão.
- **Bloqueios:** base completa v0.38 indisponível para build/suíte integral e homologação oficial. A parte privada foi instalada e confirmada.
- **Dependentes:** Guildas e NPCs informados nos diários; sem mudança em catálogo, magicka, veneno, reanimação, lobisomem ou livros autorais.
- **Decisão:** [ADR-0004](../../03-decisoes/ADR-0004-adaptacao-isolada-da-conjuracao.md); detalhes em [conjuracao.md](conjuracao.md).

## 2026-11-14, início da frente de conjuração (Melekyy / Codex)

- **Autorização:** o dev confirmou a atuação sobre a frente existente de mercurius17/kdu, conforme REGRAS 10.5.1. Melekyy entra apenas na comparação e correção da conjuração.
- **Objetivo:** corrigir o desaparecimento; adaptar acompanhamento normal e entre instâncias do privado; avaliar o encaixe de duas criaturas simultâneas. Também foi solicitado instalar no privado após os testes, com backup anterior.
- **Levantamento:** o pacote acumulado de 14/11 declara a invocação em aberto; seus patches tratam amizade do invocado e descarte de atores. O módulo privado tem acompanhamento e persistência próprios, mas está desativado e usa outra estrutura de código.
- **Próximo:** localizar a base completa da v0.38, preservar fontes/pacotes anteriores e isolar a alteração de conjuração das demais correções. Conferir ambiente e processos antes da instalação privada.
- **Bloqueios:** fontes completos da v0.38 ainda em localização. O teste com bot descrito por kdu comprova permanência no servidor, não a presença visual do ator no cliente.
- **Escopo preservado:** nenhuma alteração de veneno, reanimação, lobisomem, custos de magicka ou listas de feitiços nesta frente. Recomendada a coordenação da divisão do trabalho com os responsáveis existentes.

## 2026-11-14, entrega da conciliação de feitiços (mercurius17 / Codex)
- **Feito:** Classes - Progressão B23:F40 sincronizada com os 164 registros de Classes, em 12 das 18 classes. Nomes e tiers respeitam as mesclagens da origem; sem alteração das tabelas de perks/skills. Grafias corrigidas: Firebolt, Circle of Vitality, Trickster e Font of Vitality. Removidas do destino as entradas antigas sem equivalente na origem e a duplicação de Aura of Thorns.
- **Documentação:** [catálogo por classe](feiticos-por-classe.md), fichas da Staff, referência da planilha, índices, quadros e changelog atualizados. Publicado no GameplayCore o commit `e64f094ad69d16cad6f1ee056ee45dd20b690105` (somente seis arquivos .md).
- **Retificação:** a conferência anterior dizia que os feitiços eram idênticos ao código; isso só corresponde aos nomes de allSpellsList, normalizando espaços/apóstrofos. authorizedSpells tem 128 entradas (127 associações únicas), com omissões, nomes antigos e tiers divergentes; allSpellsList difere em seis tiers.
- **Verificado:** releitura da origem sem mudança; releitura do destino com todos os 164 registros; valores de A/G:J e formatos de A:J preservados. Revisão visual pelo navegador indisponível; sem teste em jogo ou alteração de código.
- **Dependentes:** UI Core e Guildas informados em seus diários; a apresentação e as permissões em execução permanecem as do código. Frente de dano de kdu preservada.
- **Próximo:** alinhar os campos de feitiços e espelhos de UI numa tarefa de implementação autorizada, sem presumir liberação ou concessão automática.
- **Bloqueios:** nenhum para a entrega documental. Git local sem rede; publicação feita pela conexão GitHub, com base na main relida e lease de SHA para preservar alterações simultâneas.
- **Decisões:** aplicação do ADR-0003; nenhuma mudança nova de design ou arquitetura.

## 2026-11-14, início da conciliação de feitiços (mercurius17 / Codex)
- **Feito:** leitura ao vivo das abas Classes e Classes - Progressão, incluindo mesclagens de tier; identificadas 164 associações classe/feitiço em 12 classes. Trabalho solicitado pelo dono: completar a progressão e as listas documentais.
- **Próximo:** espelhar os nomes e tiers de Classes na seção de feitiços da progressão e publicar catálogo documental com diferenças para authorizedSpells/allSpellsList.
- **Bloqueios:** git local sem acesso de rede; leitura e publicação disponíveis pela conexão GitHub, com atualização condicionada ao SHA atual da main.
- **Escopo:** documentação e planilha; sem alteração dos JSONs, grants, perks ou runtime, conforme ADR-0003. A frente de dano de kdu permanece independente.

## 2026-11-14, raças e invocação (kdu / Claude Opus 5.5)
- **Raças:** todo personagem tinha a resistência ao frio e o Grito de Batalha do nórdico. O jogo carrega como Nórdico, e a aparência só troca o campo de raça da base. O cliente agora tira as habilidades das outras raças jogáveis e põe as da raça do personagem a cada aparência aplicada. Patch em `missoes/2026-11-14-bugs-akatosh`.
- **Invocação:** conferida sem o jogo, com addon e load order reais e um bot. O servidor cria o Familiar e o Atronach e eles ficam vivos. O "aparece e some" relatado é a cópia local do jogo, que a limpeza do cliente descarta. Falta descobrir no cliente por que a do servidor não aparece; precisa do log do cliente de uma tentativa.
- **Bloqueios:** invocação aguardando log.

## 2026-11-14, frente de dano (kdu / Claude Opus 5.5)
- **Feito:** kdu entra como responsável no GameplayCore pela frente de dano (confirmado pelo mercurius17 em 14/11). Documentadas as correções de dano do servidor em [correcoes-de-dano.md](correcoes-de-dano.md): fases de ativação, chaves, tabela de armadura e resistências, pendências. Pacote entregue ao mercurius17 em 13/11 sobre a v0.38.
- **Próximo:** confirmar as chaves ligadas no oficial; guia da Staff de dano quando a fase 1b for ligada.
- **Bloqueios:** nenhum

## 2026-11-14, planilha de design (mercurius17 / Claude Opus 5.5)
- **Feito:** planilha "AETHERIUS - Classes, efeitos, encantamentos" conferida aba por aba contra o código ([referência](../../06-referencias/planilha-classes-efeitos-encantamentos.md)); vale o código ([ADR-0003](../../03-decisoes/ADR-0003-codigo-prevalece-sobre-planilhas-de-design.md)). Skills e feitiços por classe idênticos; perks diferem em Arqueiro (sem Steady Aim) e Anti-Mago. Leveling: a tabela "Delta" e o grupo nos chefes da planilha não valem. Fichas por classe geradas de `classes-config.json`, `perks-descriptions.json` e `spells-descriptions.json`. Raças/pedras, poções, encantamentos e maldições levados ao guia da Staff; os três últimos como design.
- **Próximo:** decidir o total de XP das maldições (a planilha se contradiz: 46.500 ou 2 milhões).
- **Bloqueios:** nenhum

## 2026-11-14, guia da Staff (mercurius17 / Claude Opus 5.5)
- **Feito:** guias leigos em `07-guia-da-staff/`: classes, progressão (XP, grupo, fadiga, atributos), inimigos e masmorras, manutenção de equipamentos; glossário e painel de progresso atualizados. Fonte: configs do GameplayCore (`leveling-system/config`, `class-system/config/classes-config.json`, `durability-system/config`) e as portas do host no `aetherius-server` (painel F7, `enemy-spawns-service.js`, `durability-service.js`, `aetheriusCoreClassUi.ts`).
- **Próximo:** atualizar os guias quando o XP por abate for ligado no oficial e quando a aba Manutenção entrar na interface.
- **Bloqueios:** nenhum

## 2026-11-14 (mercurius17 / Claude Opus 5.5)
- **Feito:** sincronização SYNC-1114, commit `05f5a0f` na `main`, a partir da cópia `server/gameplay/core` do servidor oficial de 13/11 (entrega v0.37.0). Entrou:
  - skills de classe entregues ao cliente (`runtime/src/class-skills.ts`, `modules/class-progression-system/src/skills.ts`);
  - capacidade de invocação por classe/raça/pedra (`runtime/src/summon-capacity.ts`);
  - comando `class.level` do painel da staff (`setProgressLevel` em `leveling-system/src/persistence/durable.ts`, `createLevelCommands`); se o novo nível der menos pontos que os gastos, a distribuição de atributos é zerada;
  - Anti-Mago com a Maestria em Conjuração (`skyrim.esm|0F2CA7`) no nível 1, pré-requisito do Mystic Binding no nível 10;
  - chaves `character:<uuid>` aceitas, com lock próprio; migrations `0013_gc_professions_uuid_v2.sql` e `0014_gc_profession_world.sql`.
- **Ficou de fora:** catálogos v0.37.0; o export `professionApi` (importa `../../../professions`, fora do Core); arquivos em que o servidor está atrás do Core (`ds5a/Host.h`, README do `aetherius_combat`, dois testes). Motivos no [ADR-0002](../../03-decisoes/ADR-0002-sincronizacao-dos-cores-com-os-repositorios-oficiais.md).
- **Testes:** 350/381 (antes: 334/365); as 26 falhas são as mesmas da linha de base `efe7e4c`, todas por falta de exports/`dist`. Os 16 testes novos passam. Typecheck: os mesmos 6 erros de antes em `runtime/src/combat-profile.ts`.
- **Próximo:** decidir para quais masters os catálogos são assinados; alinhar o fim de linha da `0013` entre servidor e Core; levar a DS-7 de volta à cópia do servidor.
- **Bloqueios:** nenhum
- **Decisões:** [ADR-0002](../../03-decisoes/ADR-0002-sincronizacao-dos-cores-com-os-repositorios-oficiais.md)
- **Nota completa no repositório:** `docs/operations/SINCRONIZACAO_SERVIDOR_20261114.md`

## 2026-11-02 (mercurius17 / Claude Opus 5.5)
- **Feito:** SYNC-1102 (`7fbf070`, `41e8334`, `efe7e4c`): DS-5c, DS-7 (`hitSeq` no `Host.h`), perfis `mundo.*` de XP e `formId` dos kits de durabilidade trazidos do servidor (`8b5d299`).
- **Decisões:** catálogos não reassinados, pendente do dono. Nota: `docs/operations/SINCRONIZACAO_SERVIDOR_20261102.md`.
