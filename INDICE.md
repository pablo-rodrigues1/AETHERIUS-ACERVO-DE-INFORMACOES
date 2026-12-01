# Índice do Acervo

> Mantenha esta lista atualizada a cada commit. Formato: `caminho` — resumo de uma linha.

## 00 — Guia
- `00-guia/como-usar.md` — Como navegar, consultar e contribuir com o acervo.
- `00-guia/glossario.md` — Termos do projeto e do SkyMP.

## 01 — Visão geral
- `01-visao-geral/README.md` — Visão do servidor Aetherius e mapa da arquitetura.
- `01-visao-geral/repositorios.md` — Repositórios do projeto e responsabilidade de cada um.

## 02 — Sistemas
- `02-sistemas/README.md` — Quadro de status, estrutura de pastas e mapa de dependências dos sistemas.
- `02-sistemas/gameplay-core/README.md` — AetheriusGameplayCore: lógica autoritativa de gameplay, módulos, parâmetros e pendências.
- `02-sistemas/gameplay-core/diario.md` — Diário do GameplayCore (sincronizações SYNC-1102 e SYNC-1114).
- `02-sistemas/gameplay-core/feiticos-por-classe.md` — 164 registros de feitiços por classe, escola e tier; conciliação da planilha e divergências dos JSONs.
- `02-sistemas/gameplay-core/correcoes-de-dano.md` — Correções de dano no servidor: chaves por fase, armadura, resistências, pendências.
- `02-sistemas/gameplay-core/conjuracao.md` — Conjuração separada dos painéis de Guildas, com acompanhamento e duas criaturas confirmada no privado; adaptação v0.38 e homologação oficial pendentes.
- `02-sistemas/profissoes/README.md` — Visão geral das profissões no AetheriusGameplayCore: governador, coleta, artesanato, refino, encantamento e persistência.
- `02-sistemas/profissoes/diario.md` — Diário cronológico da documentação e sincronizações das profissões.
- `02-sistemas/profissoes/catalogo-e-progressao.md` — Governador `profession-system`, 5 ranks, XP, Vigor Profissional, penalidade abaixo do rank e progressão das profissões.
- `02-sistemas/profissoes/coleta.md` — `gathering-system`: Minerador, Herbalista, Caçador e Fazendeiro, estoques, cooldowns, carcaças, pools e sessões CEF.
- `02-sistemas/profissoes/artesanato.md` — `crafting-system`: bancadas isoladas, workflows tolerantes de Ferreiro/Curtidor, conversões, sets, kits e diretrizes visuais CEF.
- `02-sistemas/profissoes/refino-e-encantamento.md` — `refinement-system` (Tiers I–III por instância, risco/regressão) e `enchantment-system` (fora da release Alpha).
- `02-sistemas/profissoes/housecarl-e-persistencia.md` — Housecarl/`StableFormKey`, política de balanceamento configurável, UI Core e migrations `0013`/`0014`.
- `02-sistemas/estacao-artesaos/README.md` — Estação de Trabalho dos Artesãos: bancadas 3D nativas (SKSE) para Artífice, Cozinheiro e Alfaiate, sem hand holding, servidor autoritativo.
- `02-sistemas/estacao-artesaos/diario.md` — Diário da Estação dos Artesãos.
- `02-sistemas/estacao-artesaos/bancada-artifice.md` — Bancada do Artífice: objetos, regras de falha, fluxos por tipo de item e Animarium.
- `02-sistemas/estacao-artesaos/catalogo-artifice.md` — Catálogo do Artífice v2 (Novato fechado, Aprendiz).
- `02-sistemas/ui-core/README.md` — Aetherius UI Core: interface Meridian/CEF, bridge SKSE, mapeamento de pastas cliente↔repo.
- `02-sistemas/ui-core/diario.md` — Diário do UI Core (sincronização SYNC-1114; migração para o CEF do SP em 26/11).
- `02-sistemas/ui-core/migracao-cef-skyrim-platform.md` — UI no CEF do Skyrim Platform (iframes + IPC), arquivos alterados e servidor local.
- `02-sistemas/ui-core/investigacao-inventario-skyui.md` — Inventário/feitiços do SkyUI com autoridade do servidor (viabilidade e plano).
- `03-decisoes/ADR-0037-ui-no-cef-do-skyrim-platform-sem-meridian-e-prisma.md` — Remoção do Meridian UI e Prisma UI.
- `02-sistemas/northstar/README.md` — AetheriusUI Northstar: Norden UI, menus nativos vs CEF, mod único, TAB no Tween, mapa político; só no ambiente local de teste.
- `02-sistemas/northstar/decisoes-de-gameplay.md` — Decisões do dev de 27 a 29/11: ponte das profissões, Artífice, ataduras, carvão, picareta nórdica, Cozinheiro, Herbalista, Fazendeiro, mapa, Grupo e inventário.
- `02-sistemas/northstar/diario.md` — Diário da Northstar.
- `02-sistemas/sobrenatural/README.md` — Sobrenatural: maldições (vampiro, lobisomem, bruxa), setagem pelo painel, keyword no servidor, 6 estágios até 2M XP, UI.
- `02-sistemas/sobrenatural/funcionamento.md` — Como o sistema funciona (técnico e conceitual), base e funcionalidades validadas em jogo.
- `02-sistemas/sobrenatural/entrega-21-11-integracao-oficial.md` — Guia de integração da entrega definitiva de 21/11.
- `02-sistemas/sobrenatural/especificacao.md` — Transcrição da planilha de maldições e regras do dev.
- `02-sistemas/sobrenatural/direcao-de-arte.md` — Padrão visual e análise das referências de UI (estágios, Disciplinas).
- `02-sistemas/sobrenatural/proposta-textos.md` — Proposta de textos de Lobisomem, Bruxa e tela vazia.
- `02-sistemas/sobrenatural/integracao-ui-core.md` — Manifesto do módulo e contrato snapshot/choose com o servidor.
- `02-sistemas/sobrenatural/revisao-etapa-1.md` — Revisão cruzada da Etapa 1 e arbitragens.
- `02-sistemas/sobrenatural/etapa-1-telas.md`, `etapa-1-correcoes.md`, `etapa-1-icones-fonte.md` — Relatórios da Etapa 1.
- `02-sistemas/sobrenatural/investigacoes/investigacao-20-11-lorde-poderes.md` — Candidato de Lorde, P10, favoritos, atributos, Garra, Ala, Asas, som e resultados dos testes.
- `02-sistemas/sobrenatural/decisoes.md` — Decisões de funcionamento das mecânicas do Sobrenatural (regras e valores).
- `02-sistemas/sobrenatural/pendencias.md` — Pendências detalhadas do Sobrenatural (revisões, desenvolvimento, decisões, testes em jogo).
- `02-sistemas/sobrenatural/retomada.md` — Estado e passo a passo para retomar.
- `02-sistemas/sobrenatural/diario.md` — Diário do Sobrenatural.
- `02-sistemas/lobisomem/README.md` — Lobisomem sincronizado: forma controlada pelo servidor, animação própria, dano de prata.
- `02-sistemas/lobisomem/diario.md` — Diário do Lobisomem sincronizado.
- `02-sistemas/olhar-sincronizado/README.md` — Olhar sincronizado: o boneco de cada jogador olha para quem ele mira (head tracking no multiplayer).
- `02-sistemas/olhar-sincronizado/diario.md` — Diário do Olhar sincronizado.
- `02-sistemas/montaria/README.md` — Montaria sincronizada: cavalos montáveis no multiplayer (host do cavalo para quem monta).
- `02-sistemas/montaria/diario.md` — Diário da Montaria sincronizada.
- `02-sistemas/ocarina/README.md` — Ocarina só com música: notas, músicas, modo automático, sem poderes.
- `02-sistemas/ocarina/diario.md` — Diário da Ocarina.
- `02-sistemas/sons-das-telas/README.md` — Sons do Skyrim nos cliques das telas (UI Meridian, criação de personagem e navegador do SkyMP; cliques, teclas, arrastar e barras).
- `02-sistemas/sons-das-telas/diario.md` — Diário dos Sons nas telas.
- `02-sistemas/tunica-do-heroi/README.md` — Túnica do Herói: 16 peças para o alfaiate, gorro mostrando o cabelo.
- `02-sistemas/tunica-do-heroi/diario.md` — Diário da Túnica do Herói.
- `02-sistemas/fisica-de-cabelos-e-capas/README.md` — Física de cabelos e capas: cabelo comprido e capas balançando (FSMP), gerado por ferramenta própria.
- `02-sistemas/fisica-de-cabelos-e-capas/diario.md` — Diário da Física de cabelos e capas.
- `02-sistemas/sincronizacao-de-npcs/README.md` — Investigação da IA de NPCs travada (NPC recriado em laço no cliente).
- `02-sistemas/sincronizacao-de-npcs/diario.md` — Diário da Sincronização de NPCs.
- `02-sistemas/guildas/README.md` — Guildas de Melekyy: R31, sede alquímica e livros; 151 testes e inicialização/reconexão em cópia aprovados; Skyrim pelo dev.
- `02-sistemas/guildas/escopo.md` — Regras atuais de Magos, Alquimistas e Companions, Biblioteca, escolas, portas e dois baús mantidos; quartos retirados.
- `02-sistemas/guildas/integracao-skymp.md` — Instalação, dependências reais, sincronização, checklist multiplayer e rollback.
- `02-sistemas/guildas/validacao-skymp.md` — Matriz de provas privadas/nativas e limites de homologação.
- `02-sistemas/guildas/diario.md` — Diário de Guildas, responsável Melekyy, registro inicial e pendências de publicação e integração.
- `02-sistemas/guildas/alquimistas-ghostshelf.md` — Sede alquímica: portas, ponte, dois baús, permissões, sincronização e limites dos testes.
- `02-sistemas/loja/README.md` — Loja do TAB, carteira de Diademas e benefícios de apoiador.
- `02-sistemas/loja/diario.md` — Histórico documental de Loja e apoiadores, com a base de integração e o próximo passo.
- `02-sistemas/residencias/README.md` — Compra, acesso, revenda e imposto das propriedades residenciais.
- `02-sistemas/residencias/diario.md` — Histórico documental de Residências e IPTU, com a base de integração e o próximo passo.
- `02-sistemas/painel-adm/README.md` — Operações de staff pelo F7, auditoria, inventário, PD e registro de compras.
- `02-sistemas/painel-adm/diario.md` — Histórico documental de Painel administrativo, com a base de integração e o próximo passo.
- `02-sistemas/governos/README.md` — Governos municipais, nomeação de Reis, portas dos castelos e tesouro.
- `02-sistemas/governos/diario.md` — Histórico documental de Governos, Jarl e castelos, com a base de integração e o próximo passo.
- `02-sistemas/expansao-dos-paineis/README.md` — Cinco projetos para bancos, comércios, quartos, portões e ritual de coleta.
- `02-sistemas/expansao-dos-paineis/diario.md` — Histórico documental de Expansão dos painéis, com a base de integração e o próximo passo.
- `02-sistemas/expansao-dos-paineis/bancos-e-adm.md` — Empréstimos com juros para o Rei autorizado, com cobrança na conta institucional.
- `02-sistemas/expansao-dos-paineis/comercio-empresas-e-profissoes.md` — Modelo aprovado do COMÉRCIO: empresas, profissões, salários, imposto mensal e consequências possíveis de RP; implementação planejada.
- `02-sistemas/expansao-dos-paineis/alocar-comercio.md` — Cadastro de estabelecimentos, portas e responsável comercial.
- `02-sistemas/expansao-dos-paineis/portoes-da-cidade.md` — Controle de portões municipais por jurisdição de Rei e Lorde.
- `02-sistemas/expansao-dos-paineis/comercios-e-quartos.md` — Aluguel de quartos com direitos de entrada e uso do baú durante o contrato.
- `02-sistemas/expansao-dos-paineis/ritual-de-coleta.md` — Ritual territorial de coleta iniciado pelo Rei com mago, alquimista e Companion.

- `02-sistemas/governos/levantamento-dos-castelos.md` — Nove interiores e os 28 pares de portas por cidade.
- `02-sistemas/painel-adm/continuidade-da-sessao.md` — Proposta de continuidade do F7 e contrato de renovação pendente.

## 03 — Decisões
- `03-decisoes/README.md` — Registro de ADRs e seus status.
- `03-decisoes/ADR-0000-adocao-do-acervo.md` — Adoção deste repositório e de suas regras.
- `03-decisoes/ADR-0001-integracao-continua-por-ia.md` — IAs documentam o desenvolvimento continuamente via commit na main.
- `03-decisoes/ADR-0002-sincronizacao-dos-cores-com-os-repositorios-oficiais.md` — O que volta do servidor/cliente para os repos dos Cores e o que fica de fora.
- `03-decisoes/ADR-0003-codigo-prevalece-sobre-planilhas-de-design.md` — Quando planilha de design e código divergem, vale o código.
- `03-decisoes/ADR-0004-adaptacao-isolada-da-conjuracao.md` — Complemento restrito à conjuração, preservação da versão anterior e separação entre privado aprovado e oficial pendente.

- `03-decisoes/ADR-0005-comercio-empresas-e-profissoes.md` — Aprovação do modelo COMÉRCIO, com Residência como referência e políticas ainda pendentes.
- `03-decisoes/ADR-0006-biblioteca-e-indicacoes-de-magias.md` — Biblioteca na bancada dos Magos com classes, categorias e efeitos das fontes existentes.
- `03-decisoes/ADR-0007-biblioteca-primeiro-a-classe.md` — Escolha da classe antes da lista de tomos na Biblioteca.
- `03-decisoes/ADR-0008-visual-dos-paineis-de-guildas.md` — Acabamento dos três painéis inspirado em Grupo e Reis, com as cores preservadas.
- `03-decisoes/ADR-0009-bibliotecarios-fabricacao-e-traducao.md` — Vários bibliotecários, fabricação com duração e tradução da Biblioteca.
- `03-decisoes/ADR-0010-registros-detalhados-de-guildas.md` — Registros com nomes, IDs e detalhes preservados no momento da ação.
- `03-decisoes/ADR-0016-quartos-escolas-e-cronograma-dos-magos.md` — Quartos existentes, controle geral e retirada de escola do Arquimago, cronograma de aulas.
- `03-decisoes/ADR-0017-identificacao-interna-dos-membros-de-teste.md` — Tag visual retirada e identificação interna preservada, com quatro novos cadastros privados de teste.
- `03-decisoes/ADR-0018-bau-exclusivo-do-arquimago.md` — Baú existente dos aposentos exclusivo do cargo, com nome e depósito/reabertura verificados no cliente privado.
- `03-decisoes/ADR-0011-bancada-e-insignias-das-escolas.md` — Bancada só para bibliotecários, escolha de escola por líder/professores e insígnias protegidas.
- `03-decisoes/ADR-0012-portas-do-colegio-e-funcoes-incompativeis.md` — Controle das passagens nos dois sentidos por líder/professores e exclusão entre professor e bibliotecário.
- `03-decisoes/ADR-0013-exclusividade-dos-cargos-dos-magos.md` — Professor/bibliotecário dos Magos sem cargos extras ou liderança, preservando o vínculo pessoal de escola.
- `03-decisoes/ADR-0015-seletores-e-bancada-do-lider.md` — Listas de opções estáveis para todos os seletores e fabricação de tomos autorizada ao líder sem acumular funções.

- `03-decisoes/ADR-0021-bau-coletivo-do-colegio.md` — Estante coletiva dos Magos e logs confirmados exclusivos do Arquimago.
- `03-decisoes/ADR-0025-retirada-dos-quartos-e-preservacao-das-portas.md` — Retirada de quartos; controle geral do Arquimago e baús exclusivo/coletivo preservados.
- `03-decisoes/ADR-0024-quartos-sem-deposito-de-septins.md` — Bloqueio de novos depósitos de moedas nos quartos, com estoque preservado.
- `03-decisoes/ADR-0023-recuperacao-de-entrada-e-callbacks-das-guildas.md` — Guarda de streaming, aposentadoria de callbacks antigos e validação por função.

- `03-decisoes/ADR-0022-preparacao-skymp-das-guildas.md` — Bootstrap verificável, pacote ativo restrito e preparação de homologação SkyMP.

- `03-decisoes/ADR-0026-cenario-ghostshelf-isolado-no-privado.md` — Ghostshelf copiado para o privado com origem intacta, patch isolado e carregamento nativo conferido, sem mudar Guildas.
- `03-decisoes/ADR-0027-ceu-sincronizado-pelo-gamedayspassed.md` — Servidor envia GameDaysPassed sempre para lua e estrelas iguais a todos e coerentes com a Lua Cheia de Masser.
- `03-decisoes/ADR-0028-sobrenatural-esp-unificado.md` — ESPFE e pasta de jogo únicos do Sobrenatural, com ordem oficial preservada.
- `03-decisoes/ADR-0029-estacoes-por-profissao-e-bancadas-compartilhadas.md` — Cada estação só para a profissão certa; Forja/Curtume compartilhados abrem a oficina da profissão do jogador.
- `03-decisoes/ADR-0030-fundicao-do-minerador-fora-do-governador.md` — Fundição do Minerador como serviço próprio, 3 de cada minério por lingote.
- `03-decisoes/ADR-0031-pools-do-fazendeiro-por-posse.md` — Fazendas por raio, pools por posse editáveis sem recompilar e adaptador de posse dinâmica.

- `03-decisoes/ADR-0032-sede-alquimica-em-ghostshelf.md` — Sede dos Alquimistas no mapa privado, controle do Mestre, baús físicos e ponte replicada.
- `03-decisoes/ADR-0033-livros-comuns-e-catalogo-dos-bibliotecarios.md` — Livros comuns para todos os membros na bancada; tomos/classes só para bibliotecários.
- `03-decisoes/ADR-0034-fontes-de-scripts-bsa-e-inicializacao-segura.md` — Fontes BSA com pasta scripts e teste de inicialização/reconexão protegido.
- `03-decisoes/ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md` — Northstar: Norden UI, nativo-primeiro, TAB no Tween e mod único (proposto).
- `03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md` — Lista de receitas no menu nativo e oficina CEF de receita única; 64 receitas de cozinha sem estação indisponíveis.
- `03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md` — Picaretas em Ferreiro e Artífice, forcados, bolsa, tochas, atadura do Alfaiate com exceção de preparo, carvão pelo Minerador e picareta nórdica no Ferreiro Mestre.
- `03-decisoes/ADR-0041-herbalista-governa-as-plantas-botanicas.md` — 107 plantas botânicas no ciclo do Herbalista; trigo, produtos animais e maços pendurados ficam vanilla.
- `03-decisoes/ADR-0042-dados-locais-por-personagem-no-pc.md` — Roda do Wheeler salva por personagem no PC do jogador (o mapa fica no servidor).

## 04 — Histórico
- `04-historico/CHANGELOG.md` — Mudanças consolidadas por versão.

## 05 — Processos
- `05-processos/README.md` — Fluxos de trabalho do time.
- `05-processos/integracao-ia.md` — Como a IA se integra ao acervo; bloco padrão para o AGENTS.md dos projetos.
- `05-processos/sincronizacao-dos-cores.md` — Passo a passo para sincronizar GameplayCore e UI Core com as cópias oficiais.

## 06 — Referências
- `06-referencias/README.md` — Resumos de material externo.
- `06-referencias/planilha-classes-efeitos-encantamentos.md` — Planilha de design de classes, leveling, raças, poções, encantamentos e maldições, conferida contra o código.
- `06-referencias/documentacao-das-entregas.md` — Catálogo por revisão dos 123 documentos de origem em cinco repositórios.
- `06-referencias/modulos-sociais.md` — A referência de integração do painel Jarl inclui murais, grupos, negociação, apresentação e acampamentos.
- `06-referencias/estudos-de-integracao.md` — Histórico dos estudos de combate, login, interface e clima e de seus limites de validação.
- `06-referencias/inventario-aetherius.md` — Mapa das entregas preparadas para integração ao servidor oficial e dos estudos e planejamentos que as acompanham.

## 07 — Guia da Staff
- `07-guia-da-staff/README.md` — Explicações simples de mecânicas do jogo para toda a Staff.
- `07-guia-da-staff/progresso.md` — Painel com a situação atual de cada sistema.
- `07-guia-da-staff/glossario.md` — Termos do jogo em linguagem leiga.
- `07-guia-da-staff/classes/como-funcionam-as-classes.md` — As 18 classes, marcos, troca de classe, Winterhold e ações da Staff.
- `07-guia-da-staff/classes/conjuracao.md` — Criaturas que acompanham o dono, limite de duas no privado e integração oficial ainda em teste.
- `07-guia-da-staff/progressao/nivel-xp-e-atributos.md` — XP, XP em grupo, fadiga diária e pontos de atributo.
- `07-guia-da-staff/dungeons/inimigos-e-masmorras.md` — Respawn no mundo aberto e gerações/reset das masmorras.
- `07-guia-da-staff/itens/manutencao-de-equipamentos.md` — Kits de manutenção, cargas, penalidade e /manutencao.
- `07-guia-da-staff/perguntas-frequentes/olhar-dos-jogadores.md` — Para onde os jogadores olham (em teste): a cabeça vira para quem o jogador mira.
- `07-guia-da-staff/perguntas-frequentes/cavalos.md` — Cavalos no servidor (em teste): montar, dono do cavalo e `/cavalo criar`.
- `07-guia-da-staff/perguntas-frequentes/interface-northstar.md` — A interface nova (Northstar) em linguagem simples: telas do Skyrim, TAB, mapa político e bancadas.
- `07-guia-da-staff/perguntas-frequentes/tecla-ponto-e-virgula-constelacao.md` — A tecla ; abre a constelação: causa e o que fazer se continuar.
- `07-guia-da-staff/sobrenatural/lobisomem.md` — Como funciona o lobisomem (em teste): transformação, tamanho, prata.
- `07-guia-da-staff/classes/ficha-conjuradores.md` — Skills e perks por marco, com feitiços por tier da planilha, das 6 classes conjuradoras (do código).
- `07-guia-da-staff/classes/ficha-guerreiros.md` — Skills e perks por marco, com feitiços por tier da planilha, das 6 classes guerreiras (do código).
- `07-guia-da-staff/classes/ficha-especialistas.md` — Skills e perks por marco, com feitiços por tier da planilha, das 6 classes especialistas (do código).
- `07-guia-da-staff/racas-e-pedras/README.md` — Tema: raças e pedras guardiãs.
- `07-guia-da-staff/racas-e-pedras/racas-e-pedras-guardias.md` — Habilidade de cada raça e de cada pedra guardiã.
- `07-guia-da-staff/itens/pocoes-e-encantamentos.md` — Design: poções e encantamentos do Alquimista e Encantador Mestre (não implementado).
- `07-guia-da-staff/sobrenatural/maldicoes.md` — Design: vampirismo, licantropia e bruxaria em 6 estágios (não implementado).
- `07-guia-da-staff/economia/loja-e-diademas.md` — O jogador usa Diademas na Loja do TAB e o Apoiador Beta pertence à conta.
- `07-guia-da-staff/economia/casas-e-iptu.md` — O dono paga o imposto da casa em Septims a cada 15 dias e gerencia o acesso pelo TAB.
- `07-guia-da-staff/economia/governos-e-castelos.md` — O Rei nomeado pode controlar as portas do castelo no painel de Casas.
- `07-guia-da-staff/regras-de-roleplay/guildas.md` — Explicação simples das Guildas em desenvolvimento por Melekyy e dos limites da atuação da Staff.
- `07-guia-da-staff/economia/comercio-empresas-e-profissoes.md` — Guia da Staff sobre o planejamento comercial e os limites do que já foi decidido.
- `07-guia-da-staff/profissoes/README.md` — Índice do tema de profissões no Guia da Staff.
- `07-guia-da-staff/profissoes/como-funcionam-as-profissoes.md` — Escolha única, 5 ranks, Vigor Profissional e regras gerais para a Staff.
- `07-guia-da-staff/profissoes/coletores.md` — Guia simples para a Staff sobre Fazendeiro, Minerador, Caçador e Herbalista.
- `07-guia-da-staff/profissoes/artesaos-e-refino.md` — Guia simples para a Staff sobre Artesãos (Ferreiro, Curtidor, Cozinheiro, Artífice, Alfaiate) e Refino.

- `02-sistemas/sobrenatural/formas-e-poderes.md` — Lote menor Fera/Lorde/raça/recarga pronto para reteste; poderes e origem de grants adiados.
- `03-decisoes/ADR-0014-forma-besta-recarga-real.md` — Forma da Besta LesserPower com recarga autoritativa de 30 minutos reais e zero no laboratório.


- `03-decisoes/ADR-0015-sobrenatural-lotes-js.md` — Lotes locais e Névoa/Força parciais sem extensão nativa.

- `03-decisoes/ADR-0019-sobrenatural-origem-e-tempos.md` — origem conservadora e tempos 40/60 dos poderes; candidato local.
- `02-sistemas/sobrenatural/investigacoes/investigacao-16-11-origem-grants-e-poderes.md` — causas e correções da autoria de grants e poderes COTV.

- `02-sistemas/sobrenatural/etapa-2-transformacao-forcada.md` — 72 h online/noite, arquitetura, parâmetros, testes e roteiro humano.
- `02-sistemas/sobrenatural/investigacao-16-11-transformacao-forcada.md` — cancelamento durante animação e filtro finito do kdu.
- `03-decisoes/ADR-0020-sobrenatural-transformacao-forcada.md` — regra do dev para transformação por tempo online.

- `02-sistemas/sobrenatural/contrato-vinculo-do-veu.md` — Contrato da projeção e do terror, com revisão v2 do Ritual e motivos de término.

## Guildas — extensão R32

- `02-sistemas/guildas/companions-jorrvaskr.md` — Jorrvaskr, Arauto, baús e Skyforge por filiação.
- `02-sistemas/guildas/irmandade-sombria.md` — Falkreath/Dawnstar, Portas Negras, compartimentos e Ouvinte.
- `02-sistemas/guildas/mae-noite-frases.md` — Biblioteca de 200 falas originais da Mãe Noite.
- `03-decisoes/ADR-0035-jorrvaskr-e-skyforge-por-filiacao.md` — Acesso dos membros aos 12 COBJ especiais da Skyforge.
- `03-decisoes/ADR-0036-irmandade-sedes-e-mae-noite.md` — Santuários, respostas por filiação e conversa privada do Ouvinte.

## Entrega de Guildas — 30/11/2026
- `02-sistemas/guildas/entrega-dev-2026-11-30/00-leia-primeiro.md` — SkyGuilds — entrega para continuidade no Aetherius público.
- `02-sistemas/guildas/entrega-dev-2026-11-30/01-estado-e-precedencia.md` — Estado auditado e decisões que prevalecem.
- `02-sistemas/guildas/entrega-dev-2026-11-30/02-guildas-e-permissoes.md` — Regras das guildas e permissões existentes.
- `02-sistemas/guildas/entrega-dev-2026-11-30/03-irmandade-portais-e-ritual.md` — Irmandade: rede de portais e Sacramento Negro.
- `02-sistemas/guildas/entrega-dev-2026-11-30/04-construcao-e-acampamentos.md` — Modo de criação no L e migração dos acampamentos.
- `02-sistemas/guildas/entrega-dev-2026-11-30/05-ladroes.md` — Guilda dos Ladrões: entrada, cofre, Contrabandistas e gazuas.
- `02-sistemas/guildas/entrega-dev-2026-11-30/06-tesouro-e-tributos.md` — Cofre monetário e tributos semanais acumulativos.
- `02-sistemas/guildas/entrega-dev-2026-11-30/07-integracao-publica.md` — Integração no SkyMP público: instalação, contratos e recuperação.
- `02-sistemas/guildas/entrega-dev-2026-11-30/08-testes-e-aceite.md` — Matriz de testes para liberação.
- `02-sistemas/guildas/entrega-dev-2026-11-30/09-plano-do-dev.md` — Plano de continuidade e critérios de conclusão.
- `02-sistemas/guildas/entrega-dev-2026-11-30/10-mapa-tecnico.md` — Mapa técnico de fontes, materiais e referências.
- `02-sistemas/guildas/entrega-dev-2026-11-30/11-regras-de-referencia.md` — Uso correto das regras de referência H1.
- `03-decisoes/ADR-0043-entrega-de-guildas-e-integracoes-publicas.md` — Consolidação e precedência da entrega H1.
- `03-decisoes/ADR-0046-guildas-do-catalogo-de-profissoes.md` — Lista fechada de guildas do catálogo (Ferreiro/Curtidor/Alfaiate), grau pelo material, itens de guilda desativados até haver verificação de filiação.

- `02-sistemas/guildas/entrega-dev-2026-11-30/entrega-e-evidencias.md` — Pacote H1, checksum, testes e limites da entrega.

## Casas R23 — 01/12/2026

- `02-sistemas/governos/validacao-paineis-2026-12-01.md` — Testes por perfil, servidor nativo, navegador e limites de aceite no Skyrim/público.
- `02-sistemas/governos/entrega-casas-r23.md` — Pacotes privados/públicos, hashes, instalação, preservação e reversão.
- `03-decisoes/ADR-0047-casas-r23-bancos-e-sucessao.md` — Banco permanente e baú por mandato; regras da candidata e integração pendente.

## IPTU privado R24 — 01/12/2026

- `02-sistemas/governos/iptu-privado-r24.md` — Ponte privada de IPTU, PostgreSQL, inventário do Moeda, testes reais e limites.
- `03-decisoes/ADR-0048-iptu-privado-postgresql-e-moeda.md` — Integração de Casas sem editar Residências, entrega transacional e piloto privado.
