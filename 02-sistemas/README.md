---
titulo: "Sistemas"
tipo: "referencia"
status: "ativo"
responsaveis: []
atualizado: 2026-12-29
tags: ["documentacao","indice"]
relacionados: ["../INDICE.md"]
metadados_atualizados: 2026-12-01
---

# Sistemas

**26/12 — [Rebalanceamento das masmorras](gameplay-core/progressao-inimigos.md) em teste no servidor local.** Menos vida e armadura, nomeados só nas próprias masmorras e correções de dano. Ainda não está no oficial.

**30/12 — v0.60.0 no servidor oficial, em teste pela staff.** Som, magias visíveis, [imóveis](residencias/diario.md), [profissões](profissoes/diario.md), bancadas V3, guildas e estandartes. Resumo no [histórico](../04-historico/CHANGELOG.md).

**29/12 — v0.59.1 no servidor oficial, em teste pela staff.** Magias, classes, [sobrenatural](sobrenatural/diario.md), baús, troca, Mural e masmorras. Resumo no [histórico](../04-historico/CHANGELOG.md).

**27/12 — v0.58.0 no servidor oficial, em teste pela staff.** [Inimigos, masmorras e saque](gameplay-core/diario.md), [bancos e Mural](governos/diario.md), [armaduras pesadas](profissoes/diario.md), [guildas](guildas/diario.md) e [interface](northstar/diario.md).

**26/12, noite — v0.57.0 no servidor oficial, em teste pela staff.** [Combate, masmorras, chefes, Sacerdotes e apresentação do personagem](gameplay-core/diario.md).

**26/12 — v0.56.0 no servidor oficial, em teste pela staff.** [Refino de seis tiers e Vigor dos artesãos](profissoes/diario.md), [Guildas](guildas/diario.md), [Montaria](montaria/diario.md), [brasões](governos/diario.md) e [painel da staff](painel-adm/diario.md).

**24/12 — v0.55.0 no servidor oficial, em teste pela staff.** Correções de combate, masmorras, inventário e animações, [Correio](correio/diario.md), [Lordes e Casas](governos/diario.md), [Comércios e Propriedades](residencias/diario.md), [Guildas e Stendarr](guildas/diario.md) e [Sobrenatural](sobrenatural/diario.md). O servidor de teste liga sem falhas; falta o teste em jogo.

**21/12 — [GameplayCore v0.54.3 publicada para teste](gameplay-core/README.md#candidata-v0543).** Inventário, painéis, chefes, fauna e retorno de inimigos. Sem implantação ou testes em jogo. [Aviso do medidor temporário de FPS](../07-guia-da-staff/versao-0543.md).

**20/12 — [v0.54.0 implantada](gameplay-core/README.md#versão-0540).** [Sobrenatural](sobrenatural/README.md), criação, inventário, coleta, forja, Lua, movimento, retorno de inimigos e perfis gráficos. [Roteiro da Staff](../07-guia-da-staff/versao-0540.md).

**20/12 — Reteste no Servidor Local.** As suítes atuais de [Casas e Guarda](governos/diario.md) passaram em isolamento. [Profissões](profissoes/diario.md) compilou em cópia de teste e aguarda ativação no servidor. As ações físicas seguem em validação no Skyrim.

**20/12 — Painéis no Servidor Local.** A aba Guarda de [Casas](governos/diario.md) ganhou os controles de serviço. Bancos e estandartes usam o catálogo de plugins local. [Propriedades](residencias/diario.md) voltou ao Tab com Residências e Comércios. As funções físicas seguem em validação no Skyrim.

**19/12 — Northstar no Servidor Local.** A ponte de [Casas](governos/diario.md) foi ativada. O painel de [Guildas](guildas/diario.md) ganhou altura e exibe os vínculos com navegação lateral. As fases das entregas públicas seguem no quadro abaixo.

**17/12 — [Guildas: entrega para o servidor público](guildas/entrega-publica-2026-12-17/README.md):** pacote do privado com passo a passo para o dev, código, cliente e sincronização entre jogadores; tributos por região, aviso da carroça aos Ladrões, portas e interações nativas. 300 testes; integração pública e dois humanos pendentes.

**14/12 — R67:** [Governos, bancos, murais e estandartes](governos/validacao-r67.md) em teste. R67 instalada no privado, guia SkyMP e pacote integrado concluídos.

**14/12 — [Update de Classes no GameplayCore](gameplay-core/README.md):** H1 define as perícias próprias em 10 no marco 1 e todas em 20 no marco 5; a nova aba Classes usa a Opção 16 ajustada na 17, com retratos aprovados e zoom por Ctrl +/−. A Entrega Final `ENTREGA_UpdateClasses_2026-12-13` (1.0.1) foi aprovada na revisão §4; a validação final com vários jogadores está prevista no servidor oficial.

**14/12 — [Alquimia](alquimia/README.md), Lua unificada:** a Lua Cristalizada agora aplica os efeitos negativos dos Caçadores, além da toxicidade ([ADR-0082](../03-decisoes/ADR-0082-lua-psicodelica-unificada.md)). A Entrega Final foi refeita (revisão 2). Falta o teste em jogo.

**13/12 — [Alquimia](alquimia/README.md) com Entrega Final:** auditoria da entrega do dev (18 achados, 1 crítico) com tudo corrigido ou mitigado, venenos integrados, `GuildAlchemy.dll` recompilada, pacote `ENTREGA_Alquimia_2026-12-13` ensaiado em clones limpos (69 testes de servidor, CEF 10/10) e revisão de segurança aprovada. O servidor decide todos os resultados, e o Hearthbrew é só visual ([ADR-0076](../03-decisoes/ADR-0076-alquimia-autoridade-do-servidor-e-padroes.md)). Falta o teste em jogo.

**15/12 — [Inimigos 2.2: Entrega Final](gameplay-core/progressao-inimigos.md):** nove classes de inimigos, Necromante e Invocador, população pelo tamanho da dungeon, máscaras dos sacerdotes com 5% de drop e o Miraak como primeiro inimigo Divino. `ENTREGA_ProgressaoInimigos22_2026-12-14` pronta, com T1 a T20 aprovados.

**14/12 — [Inimigos 2.1: Entrega Final](gameplay-core/progressao-inimigos.md):** os 13 Sacerdotes Dragão nomeados ficam nas suas dungeons, com título. Distribuição 46/59/62/42/25. `ENTREGA_ProgressaoInimigos21_2026-12-14` pronta, com T1 a T12 aprovados.

**14/12 — [Inimigos 2.1](gameplay-core/progressao-inimigos.md):** dungeons pela família predominante (46/59/63/42/24), exterior criado só pelo servidor, sedes, portos, cidades e estradas sem spawn, invocações preservadas.

**14/12 — [Poder V2 dos inimigos](gameplay-core/progressao-inimigos.md):** força cresce com o nível do NPC dentro da categoria; Médio para party de 5, Difícil e Muito Difícil para 10+. Entrega Final `ENTREGA_ProgressaoInimigos_2026-12-14` pronta; validação em jogo no oficial.

**13/12 — [Progressão de inimigos no GameplayCore](gameplay-core/progressao-inimigos.md):** mundo unleveled com cinco faixas; Muito Difícil fica apenas nas dungeons com Sacerdote Dragão (7,95% aceito). O boss vai para a sala do baú final. Testes automatizados e boot local passaram; falta teste em jogo com dois jogadores, conferir 12 âncoras e aguardar as equipes de combate e loot antes de ligar as propostas opcionais ([ADR-0077](../03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md), [ADR-0078](../03-decisoes/ADR-0078-sacerdotes-dragao-miticos.md), [ADR-0079](../03-decisoes/ADR-0079-boss-na-sala-do-bau-final.md)).

**12/12 — [Corrupção Sobrenatural](corrupcao-sobrenatural/README.md) implementado no servidor local:** Essência da Vida (comum 20, caçador 10, sobrenatural 5), perdida em mortes entre jogadores com sobrenatural desperto ou caçador, PD ao zerar, avisos na tela, linha na ficha e ações da staff. Efeitos de corrupção máxima por hold: clima preso, Terror, Eclipse, uivos e coleta pela metade ([ADR-0073](../03-decisoes/ADR-0073-essencia-da-vida-e-corrupcao-maxima.md)). 114 testes passaram e o boot não teve falhas; falta testar em jogo.

**12/12 — [Sistema de Doenças](doencas/README.md) 2.0.0 pronto para integrar no oficial:** reprovado na auditoria por teto de status só no cliente, cura sem consumo confirmado, golpe recusado que infecta e varredura de proximidade cara. Correções implementadas como camada local, com 63 testes e boot sem falhas. Decidido o contágio passivo com um vínculo por alvo e os templos de divindades como única zona segura ([ADR-0072](../03-decisoes/ADR-0072-contagio-passivo-um-vinculo-por-alvo.md)). As correções entram primeiro no servidor local de testes.

**10/12 — [Sistema de Doenças](doencas/README.md) testado no privado:** três pragas (Peste do Sangue, Agonia Pestilenta, Praga Louca) com contágio jogador → jogador a 10 m, perda de status em degraus 80/60/40/20%, regeneração −50%, uma cura própria por doença (2 dias de imunidade) e máscara reduzindo o contágio para 10%. 61 testes e 87 verificações aprovados; pacote e [instalação passo a passo](doencas/instalacao.md) entregues. Falta instalar no oficial e testar com dois jogadores.

**08/12 — [Profissão Guarda](profissoes/entrega-guarda.md) em teste local:** patrulhas nos nove reinos, guarda por pontos ou postura e salário pelo tesouro. Pacote disponível para integração.

**08/12 — [Sincronização IED](sincronizacao-ied/README.md) bloqueada:** investigação de instalação/fontes concluída parcialmente; faltam recursos nativos compatíveis para recompilar. Log também mostra DefaultConfig sem carga e hash/versão divergentes. Sem fork adaptado, DLL, implantação ou testes multiplayer.

**07/12 — [Launcher](launcher/README.md) em teste:** janela compacta de login, Configurações Northstar e tema animado validados no Tauri. A linha de status fica reservada para integração pelo responsável pelo servidor. A homologação de autenticação e instalação oficiais está pendente.

<!-- GUILDAS-R43-INICIO -->
**06/12 — R43 em correção:** Reis/Lordes e estandartes físicos pausados por pedido do solicitante. Foco em Irmandade, caixões e entrada das duas Portas Negras; preservar os estandartes/brasões e a estética R40/R42 das guildas sobre o contrato Northstar do kdu. Identificados catálogo/serviço Guildas ausentes no host privado antigo; ponte autenticada e regressões de sessão/chegada em validação. ZIP consolidado para o dev e publicação somente Markdown ao concluir; sem implantação pública ou aceite humano anunciados.

<!-- R42-2026-12-05 -->
**05/12 — R42 em andamento:** a [janela isolada](expansao-dos-paineis/correcao-janela-isolada-r42.md) recebe catálogo, editor, nome e ornamentos. R41 havia verificado o painel direto. Casas: 234 testes e editor aberto na view real do Skyrim sem salvar escolhas do jogador. Física e mapa local seguem em desenvolvimento.

<!-- R41-2026-12-05 -->
**05/12 — R41 privada:** nove escolhas de lealdade/15 dias, Responsável da Moeda do Lorde e coleta municipal por líder/Mão/Moeda, comércios comprados sem bancadas, nome cosmético de alteração única. Casas 230 + Guildas 213 + Construção 136 = 579 testes aprovados. Inventário/cargos/saldos preservados; painel verificado no cliente. Física dos estandartes e desenho/hover de zona local no mapa ainda pendentes e desabilitados. [Regras](expansao-dos-paineis/regras-e-integracao-r41.md) · [Instalação pública](expansao-dos-paineis/replicacao-publica-r41.md).

<!-- R40-2026-12-05 -->
**05/12 — R40 privada:** tema preto translúcido com cantos arredondados, brasões vetoriais limpos, 33 criações autorais e editor de estandartes restrito a líder/Mão. Casas 213, Guildas 210 e Construção 136 testes; CSS/revisão confirmados no cliente. Mastro e acessório nas costas ainda desabilitados: renderizador/FSMP 3D e dois clientes humanos pendentes. [Especificação](expansao-dos-paineis/estandartes-e-tema-r40.md) · [Guia do dev](expansao-dos-paineis/replicacao-publica-r40.md).

<!-- R39-2026-12-05 -->
**05/12 — R39 privada:** [Sacramento e bilhetes](guildas/ritual-bilhetes-e-estandartes-r39.md), chamado ao líder/Ouvinte a cada login pendente, recusa definitiva no caixão, estandartes detalhados e avisos no HUD. 210 testes de Guildas, 204 de Casas e 136 de Construção; ensaio nativo com recibos e nove referências aprovado. Aceite visual real e público pendentes. [Replicação pública](guildas/replicacao-publica-r39.md).

**04/12 — falas privadas da Mãe Noite:** corrigida a repetição de uma só gravação; histórico por perfil e bloqueio local de áudio/legenda para destinatário ou função indevidos. 190 testes e aplicação no serviço privado em execução, sem reiniciar o jogo. Confirmação desta revisão na próxima conexão. [Estado atual](guildas/irmandade-nativa-e-ouvinte-2026-12-04.md).

**04/12 — R34 privada das Guildas:** Orador principal com cinco vagas; avisos no canto superior direito e voz/legenda da Mãe Noite pelo HUD nativo. 190 testes, preflight e instalação no servidor ativo conferidos. Nova aparência em jogo e estabilidade da travessia continuam pendentes. [Estado atual](guildas/irmandade-nativa-e-ouvinte-2026-12-04.md).

**04/12 — Irmandade:** [Ouvinte separado e condição de filiação na porta](guildas/irmandade-nativa-e-ouvinte-2026-12-04.md), sem missão adicional. 190 testes e preflight de 199 referências aprovados; som nativo e ambos os caixões confirmados no cliente. Alternativas nativas vistas nas duas portas; crash de transição em reteste; quatro painéis H1 ativos no privado.

**04/12 — Guildas no privado:** [Mãe Noite dublada e fila de chamados](guildas/mae-noite-voz-contratos-2026-12-04.md), caixões corrigidos e portas preservadas; 168 testes e preflight nativo passaram. Skyrim em conferência, ritual/público pendentes.

Cada sistema tem sua própria pasta (`kebab-case`):

```
02-sistemas/
└── <nome-do-sistema>/
    ├── README.md     # visão do sistema (modelo _modelos/SISTEMA.md), obrigatório
    ├── diario.md     # diário de desenvolvimento (modelo _modelos/DIARIO.md), obrigatório
    ├── <detalhe>.md  # opcional
    └── assets/       # opcional, só .png/.svg
```

## Quadro de status

**02/12 — Laboratório de Melekyy:** instalações privadas anteriores removidas; código preservado, guia entregue e reconstrução solicitada. [Estado do ambiente](governos/encerramento-privado-e-entrega-2026-12-02.md). Isso não desativa servidores de outros desenvolvedores ou o servidor público.

Manutenção editorial de 01/12/2026: [109 documentos regularizados](../05-processos/correcao-cabecalhos-2026-12-01.md), com fases, responsáveis de desenvolvimento e pendências de implantação preservados.

> Atualizado pelas IAs a cada envio (REGRAS 10.2). Fases: planejado · em-desenvolvimento · em-teste · em-producao.

| Sistema | Fase | Responsável | Repositório | Última atualização |
|---|---|---|---|---|
| [Launcher](launcher/README.md) | em-teste | Sol | [Launcher](https://github.com/AetheriusRP/aetherius-launcher) · limpeza automática pendente · ENB, opções gráficas, quarentena num clique e limpeza do Creation Club publicados na 1.0.8 | 2026-12-24 |
| [GameplayCore](gameplay-core/README.md) | em-desenvolvimento | pablo-rodrigues1, mercurius17, kdu, Melekyy | [GameplayCore](https://github.com/pablo-rodrigues1/AetheriusGameplayCore) · [v0.54.3 candidata](gameplay-core/README.md#candidata-v0543), teste em jogo pendente | 2026-12-21 |
| [Profissões (Coleta, Artesanato, Refino e Encantamento)](profissoes/README.md) | em-desenvolvimento | pablo-rodrigues1, mercurius17 | [pablo-rodrigues1/AetheriusGameplayCore](https://github.com/pablo-rodrigues1/AetheriusGameplayCore) · B2 e B3 publicados, reteste da interface local em separado | 2026-12-20 |
| [Alquimia (Guilda Alquimista, toxicidade e venenos)](alquimia/README.md) | em-teste | pablo-rodrigues1, NaoTemJuju | [NaoTemJuju/GuildaAlquimista](https://github.com/NaoTemJuju/GuildaAlquimista) · B3 publicado, testar a Lua e o Elixir | 2026-12-20 |
| [Estação de Trabalho dos Artesãos](estacao-artesaos/README.md) | em-desenvolvimento | pablo-rodrigues1 | B3 publicado, conferir graus e foco em jogo | 2026-12-20 |
| [Conjuração](gameplay-core/conjuracao.md) | em-teste | Melekyy | Documentação no acervo; código/pacote locais; oficial pendente | 2026-11-15 |
| [UI Core](ui-core/README.md) | em-teste | mercurius17, pablo-rodrigues1 | [pablo-rodrigues1/AetheriusUI_Core](https://github.com/pablo-rodrigues1/AetheriusUI_Core) · N1 e B1–B4 distribuídos, validar entrada e foco | 2026-12-20 |
| [AetheriusUI Northstar](northstar/README.md) | em-teste | pablo-rodrigues1 | [Northstar](https://github.com/pablo-rodrigues1/AetheriusUI_Northstar) · 1.1.6 distribuída na v0.54.0 | 2026-12-20 |
| [Sobrenatural (Maldições)](sobrenatural/README.md) | em-teste | pablo-rodrigues1, kdu | [Sobrenatural](https://github.com/pablo-rodrigues1/Aetherius_Sobrenatural) · S1–S3 na v0.54.0, homologação pendente. [Pelagens](sobrenatural/demanda-pelagens-lobisomem.md) em frente separada | 2026-12-20 |
| [Lobisomem sincronizado](lobisomem/README.md) | em-teste | kdu | Servidor e cliente v0.54.0 · validar transformações e uivos | 2026-12-20 |
| [Olhar sincronizado](olhar-sincronizado/README.md) | em-teste | kdu | kit de teste local (gamemode/olhar-service.js) | 2026-12-01 |
| [Cartas e Serviço de Mensageiro](correio/README.md) | em-teste | pablo-rodrigues1 | no servidor oficial desde a v0.55.0; falta o roteiro em jogo com a Staff | 2026-12-24 |
| [Montaria sincronizada (cavalos)](montaria/README.md) | em-desenvolvimento | kdu, mercurius17, pablo-rodrigues1 | B4 e C1 distribuídos, ativação da montaria a confirmar | 2026-12-20 |
| [Ocarina (só música)](ocarina/README.md) | em-teste | kdu | pacote separado (mod + patch sobre aetherius-server v0.38) | 2026-11-14 |
| [Sons nas telas](sons-das-telas/README.md) | em-teste | kdu | pacote separado (patch sobre aetherius-client v0.38) | 2026-11-20 |
| [Túnica do Herói](tunica-do-heroi/README.md) | em-teste | kdu | pacote separado (mod com plugin próprio) | 2026-11-14 |
| [Física de cabelos e capas](fisica-de-cabelos-e-capas/README.md) | em-teste | kdu | pacote separado (dois mods sem plugin) + Estúdio de Cabelos v2.6 | 2026-11-28 |
| [Sincronização de NPCs](sincronizacao-de-npcs/README.md) | em-desenvolvimento | kdu | Servidor e cliente v0.54.0 · retorno T2 e C1, queda em investigação | 2026-12-20 |
| [Loja e apoiadores](loja/README.md) | em-desenvolvimento | A confirmar | [aetherius-loja](https://github.com/eksmurf/aetherius-loja) · B2 publicado para o saldo de Diademas | 2026-12-20 |
| [Residências e IPTU](residencias/README.md) | em-desenvolvimento | A confirmar | [aetherius-residencias](https://github.com/eksmurf/aetherius-residencias) | 2026-11-14 |
| [Painel administrativo](painel-adm/README.md) | em-teste | A confirmar | [painel-oficial](https://github.com/eksmurf/painel-oficial) · M1 publicado, validar os itens da equipe | 2026-12-20 |
| [Governos, Reis, Lords e castelos](governos/README.md) | em-teste | Melekyy | [aetherius-painel-jarl](https://github.com/eksmurf/aetherius-painel-jarl). Reteste de Casas e Guarda no local | 2026-12-20 |
| [Guerras de Reinos e Lordes](guerras/README.md) | planejado | Mercurius (Hermaeus Mora), autoria do regulamento | Regulamento de RP e especificação no Acervo. Declaração e mapa por Hold identificados em `sky-houses`. | 2026-12-07 |
| [Expansão dos painéis](expansao-dos-paineis/README.md) | em-desenvolvimento | koy (planejamento), Melekyy e kdu (laboratório) | R62 privada: costas e varões corrigidos; visual em jogo e dois clientes pendentes | 2026-12-13 |
| [COMÉRCIO: empresas e profissões](expansao-dos-paineis/comercio-empresas-e-profissoes.md) | planejado | koy (planejamento); implementação a definir | Documentação no Acervo | 2026-11-15 |
| [Guildas (SkyGuilds)](guildas/README.md) | em-desenvolvimento | Melekyy, kdu | B4 publicado para a aba, sem atestar a integração do pacote completo de Guildas | 2026-12-20 |
| [Sincronização de Combate NG](combate-sync-ng/README.md) | em-desenvolvimento | pablo-rodrigues1 | B4.2 e Terror integrados, testar vigor e defesa | 2026-12-20 |
| [Sincronização IED](sincronizacao-ied/README.md) | em-desenvolvimento (bloqueado) | pablo-rodrigues1 | Investigação local; recursos nativos compatíveis ausentes, sem DLL adaptada | 2026-12-08 |

Conciliação documental de feitiços concluída em 14/11/2026: 164 registros na planilha e nas fichas; [divergências dos JSONs](gameplay-core/feiticos-por-classe.md) permanecem pendentes de implementação. GameplayCore continua em desenvolvimento; ver [diário](gameplay-core/diario.md).

## Mapa de dependências

```mermaid
flowchart LR
  ui-core[UI Core] --> gameplay-core[GameplayCore]
  conjuracao[Conjuração] --> gameplay-core
  conjuracao --> npcs[NPCs / replicação]
  loja[Loja] --> ui-core
  residencias[Residências] --> ui-core
  painel[Painel ADM] --> loja
  painel --> residencias
  governos[Governos] --> residencias
  guerras[Guerras] --> governos
  guerras --> expansao
  guerras --> guildas
  expansao[Expansão dos painéis] --> governos
  guildas[Guildas / SkyGuilds] --> gameplay-core
  expansao --> painel
  expansao --> residencias
  expansao --> gameplay-core
  profissoes[Profissões] --> gameplay-core
  profissoes --> ui-core
  artesaos[Estação dos Artesãos] --> profissoes
  expansao --> profissoes
  northstar[Northstar] --> ui-core
  northstar --> gameplay-core
  northstar --> profissoes
  northstar --> governos
```

<!-- Sobrenatural 15/11: continuação por origem, integração Bruxaria e poderes JS em desenvolvimento local; revisão Terra e teste humano pendentes. -->

**02/12 — Reconstrução em andamento:** novo laboratório privado autorizado; Comércios será derivado do Residências de Mirak, separado do original. Instalação e testes ainda em execução; Loja/ADM sem acesso aos repositórios.

**02/12 — Comércios privado em teste:** [implementação derivada do Residências de Mirak](expansao-dos-paineis/comercios-privado-2026-12-02.md), cinco funcionários e estoque individual; sem imposto/salário automático. Servidor privado reconstruído; cliente em diagnóstico, público inalterado.


**03/12 — Imóveis privado 0.3.0:** [Comércios](expansao-dos-paineis/comercios-privado-2026-12-02.md) com cinco funcionários, IPTU/revenda/retomada residencial e compra após sete dias reais de cidadania na capital. Seletor servidor para ADM externo; cinco painéis com tema Northstar. Instalado no privado e testes isolados aprovados; clique Skyrim, dois humanos e público pendentes. Planejamento oficial de koy não substituído.


**03/12 — correção visual e Guildas H1 privadas:** [Norden monocromático e base reaproveitada](guildas/privado-h1-norden-2026-12-03.md); 164 testes e ensaios nativos aprovados. Primeiro cliente sofreu crash nativo, reteste pendente; não é homologação pública.

**R36 privada — 05/12:** [Propriedades unificado e oferta Addvar](expansao-dos-paineis/propriedades-unificadas-r36.md), uma residência e um comércio independentes, apresentação e compra preservadas; 204 testes e fluxo de produção com bots nativos/SQL aprovados. Público não homologado.

Atualização de Governos em 11/12: [digitação dos depósitos bancários](governos/correcao-digitacao-banco-2026-12-11.md) corrigida no privado; conferência no Skyrim após reabrir pelo dev.

**13/12 — estandartes R61 em preparação:** retomada autorizada do trabalho privado de Casas/Guildas: tecido tramado, correção da interseção com o mastro e rasgos opcionais apenas no mastro de chão. Base instalada tem correções posteriores às fontes; serão preservadas. Skyrim aberto, sem instalação/reinício nesta etapa; aceite em jogo e dois clientes pendentes.

**13/12 — R61 instalada no privado:** tecido tramado, relevo nas bandeiras de chão/cidade e cinco escolhas de rasgos só para mastros. Guildas inteiras e costas preservadas. 47 testes de Casas, 20 de UI de Guildas e conferência estrutural do NIF aprovados; 20 arquivos instalados com backup e hashes, servidor reiniciado com autorização. Vento no Skyrim, desempenho e dois clientes reais ainda pendentes. [Detalhes](expansao-dos-paineis/tecido-e-mastro-r61.md).

**13/12 — reteste real R61:** Skyrim abriu e conectou o personagem principal. O cliente aplicou as texturas R5 ao mastro e às bandeiras urbanas. A leitura dos ossos em movimento identificou que a DLL procedural `AetheriusStandardWind` desloca também a coluna central, embora o XML a marque como fixa. O código nativo confirma escrita direta das posições, fora da resolução de colisão FSMP. A R61 não fica homologada para interseção: preparar correção na DLL para fixar a costura central e limitar o pano ao semiplano dianteiro do mastro. Instalação da DLL exige jogo fechado; não substituir arquivo em uso. Teste da aba Rasgos no CEF real ainda em andamento.

**13/12 — R61.1 instalada e retestada:** corrigida a DLL de vento, com backup e troca após fechamento do Skyrim autorizado pelo solicitante. Servidor permaneceu ativo. Build nativo aprovado em 25 verificações e 5.702.400 posições calculadas. No cliente real reconectado, 10 amostras/240 posições de ossos confirmaram costura central fixa, limite dianteiro e movimento das laterais. Texturas R5 foram aplicadas ao mastro e às bandeiras próximas. Sem crash observado no intervalo. Cliques da aba Rasgos no Skyrim continuam pendentes: ferramenta de Windows interrompida por entrada física/janela minimizada; não confundir com aprovação dos testes de navegador. Dois clientes e desempenho prolongado também pendentes.

**13/12 — R62 em preparação:** solicitante pediu o acabamento dos mastros nos estandartes das costas e relatou varão oco/estranho. Conferir orientação das faces e fechamento de mastro/travessa nos NIF reais. Unificar trama, desgaste e relevo do tecido nas costas; esta nova orientação substitui a exceção anterior de costas sem envelhecimento. Rasgos continuam limitados ao mastro de chão, pois não houve pedido específico para perfurar o acessório. Preservar dimensões, fixação e física do acessório, correção de vento R61.1, portas e ordem de plugins. Skyrim aberto; preparar e testar em pasta separada antes da instalação fria.

**13/12 — R62 instalada no privado:** textura das costas recebe trama, desgaste e relevo dos mastros; corrigidas faces invertidas e pontas abertas dos varões. 36 testes e verificações dos NIF aprovados. Cinco arquivos instalados com backup e hashes; seis arquivos protegidos preservados, incluindo vento R61.1 e física. Servidor reiniciado com autorização; aparência no Skyrim após reabrir e dois clientes ainda pendentes.

**13/12 — diagnóstico de inicialização privada:** solicitante informou bloqueio no logo após abrir a R62. O processo chegou a conectar ao servidor, sem comprovar cenário ou controles disponíveis. Log do Skyrim Platform registra `Cannot find module skyrimPlatform`; origem localizada no auxiliar antigo `zz-private-guilds-observer-r43.js`. Outro auxiliar, `zy-private-browser-fix.js`, ainda tenta executar plano de instalação antigo e recusa o bundle atual. Preparar retirada reversível desses dois arquivos da carga automática, com cliente fechado e hashes dos sistemas preservados. Não afirmar que esta limpeza resolve o bloqueio sem novo reteste real. Servidor permanece ativo; sem mudanças de inventário ou estado de jogador.

- 13/12: [Auditoria R64 de Guildas/Casas/Construcao](../02-sistemas/expansao-dos-paineis/auditoria-r64.md): em desenvolvimento; correcao de acessos, dominio, tecido e Construcao. Doencas/ACS excluidos; entrega final e jogo ainda pendentes.

**13/12 — R64.** Instalação privada concluída e servidor reiniciado. A validação das interações no Skyrim continua pendente. [Auditoria, 1.275 testes e 12 entregas separadas](expansao-dos-paineis/auditoria-r64.md).

**14/12 — R65.** Correções de interação e interface instaladas no privado. [Evidências e testes em jogo pendentes](expansao-dos-paineis/correcao-interacoes-r65.md).

**14/12 — Estandartes R66.** Correção da sujeira forte e retirada de mastro em cinco minutos, instaladas no privado. [Validação](expansao-dos-paineis/sujeira-e-retirada-r66.md).
