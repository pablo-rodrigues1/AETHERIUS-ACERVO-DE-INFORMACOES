# Índice do Acervo

## Acesso rápido

- [ADR-0087](03-decisoes/ADR-0087-protecao-da-main.md) — Proteção da main, pull requests e validações obrigatórias.

- [Guia da staff](07-guia-da-staff/README.md) · [Painel de progresso](07-guia-da-staff/progresso.md) · [Sistemas do servidor](02-sistemas/README.md) · [Histórico do jogo](04-historico/CHANGELOG.md).
- [ADR-0086](03-decisoes/ADR-0086-acervo-e-kit-publico.md) — escopo da parte comunitária, licença e separação do acervo institucional.
- [Exportar a base comunitária](tools/README.pt-BR.md) · [Export the kit](tools/README.md) · [Catálogo das bibliotecas](packages/README.pt-BR.md) · [Library catalog](packages/README.md).
- [Instruções para contribuir](CONTRIBUTING.md) · [Licenças](LICENSING.md) · [Histórico do kit](CHANGELOG.md) · [Plano de evolução](ROADMAP.md).

## Criar um servidor independente

- [Primeiro servidor](08-getting-started/README.pt-BR.md) · [First server](08-getting-started/README.md) — Instalar, verificar e testar uma mensagem privada.
- [Servidor](09-server-development/README.pt-BR.md) · [Server development](09-server-development/README.md) — GameMode, eventos e propriedades.
- [Cliente](10-client-development/README.pt-BR.md) · [Client development](10-client-development/README.md) — Skyrim Platform, ciclo do cliente e interface.
- [Rede](11-networking/README.pt-BR.md) · [Networking](11-networking/README.md) — Perda, ordem e reconciliação de estados.
- [Sistemas de jogo](12-gameplay-engineering/README.pt-BR.md) · [Gameplay](12-gameplay-engineering/README.md) — Fabricação, progressão, permissões e combate.
- [Dados](13-database/README.pt-BR.md) · [Storage](13-database/README.md) — Recibos, transações e recuperação de estado.
- [Interface](14-ui-development/README.pt-BR.md) · [UI development](14-ui-development/README.md) — HUD e mensagens de estado validadas.
- [Mods](15-modding/README.pt-BR.md) · [Modding](15-modding/README.md) — Compatibilidade, plugins e ordem de carregamento.
- [Segurança](16-security/README.pt-BR.md) · [Security](16-security/README.md) — Limites de confiança e proteção dos dados.
- [Desempenho](17-performance/README.pt-BR.md) · [Performance](17-performance/README.md) — Medição e diagnóstico de gargalos.
- [Operação](18-devops/README.pt-BR.md) · [Operations](18-devops/README.md) — Implantação, recuperação e reversão.
- [Testes](19-testing/README.pt-BR.md) · [Testing](19-testing/README.md) — Falhas controladas e evidências em jogo.
- [Arquitetura](20-architecture/README.pt-BR.md) · [Architecture](20-architecture/README.md) — Como integrar os componentes em um novo servidor.
- [Sistemas do mundo](12-gameplay-engineering/systems.pt-BR.md) · [World systems](12-gameplay-engineering/systems.md) — combate cooperativo, magia, moradias, organizações e montarias.
- [Controle de entrada](20-architecture/operations.pt-BR.md) · [Admission control](20-architecture/operations.md) — permissões, revisões e falhas de entrega.

## Laboratórios de RPG e exemplos de código

[Todos os roteiros executáveis](examples/README.pt-BR.md) · [All runnable labs](examples/README.md) · [Catálogo dos 23 módulos](packages/README.pt-BR.md)

- [Patrulha do estuário](09-server-development/patrol.pt-BR.md) · [Estuary patrol](09-server-development/patrol.md) · [Código](templates/skymp-patrol/gamemode.js) — A torre só conta depois do moinho. Outro personagem permanece na etapa inicial.
- [Pedreira e ferramentas](12-gameplay-engineering/quarry.pt-BR.md) · [Quarry and tools](12-gameplay-engineering/quarry.md) · [Código](examples/quarry/demo.js) — Três pessoas e duas vagas. Reenviar um pedido mantém o desgaste e o pagamento.
- [Mercado de consignação](13-database/market.pt-BR.md) · [Consignment market](13-database/market.md) · [Código](examples/harbor/demo.js) — O painel reinicia após registrar a venda. O comprador mantém 18 créditos.
- [Alquimia e atributos](12-gameplay-engineering/effects.pt-BR.md) · [Alchemy and attributes](12-gameplay-engineering/effects.md) · [Código](examples/apothecary/demo.js) — Uma lente substitui outra, expira e devolve a prioridade à anterior.
- [Masmorras e saques](12-gameplay-engineering/ruins.pt-BR.md) · [Dungeons and loot](12-gameplay-engineering/ruins.md) · [Código](examples/ruins/demo.js) — Compare o sorteio de três baús com a distribuição prevista por sala.
- [Guildas e moradias](12-gameplay-engineering/commons.pt-BR.md) · [Guilds and housing](12-gameplay-engineering/commons.md) · [Código](examples/commons/demo.js) — A troca de liderança invalida uma chave temporária de depósito.
- [Correio e mensageiros](12-gameplay-engineering/mail.pt-BR.md) · [Letters and couriers](12-gameplay-engineering/mail.md) · [Código](examples/post-office/demo.js) — Duas tentativas de depósito entregam uma carta com dois parágrafos.
- [Montarias entre regiões](11-networking/leases.pt-BR.md) · [Mounts across regions](11-networking/leases.md) · [Código](examples/caravan/demo.js) — Uma resposta atrasada deixa de reativar uma montaria antiga.

## Registros do Aetherius

- [ADR-0085](03-decisoes/ADR-0085-sobrenatural-na-v0540.md) — Poderes, transformações e ritual na v0.54.0.
- [Guia da v0.54.0](07-guia-da-staff/versao-0540.md) — O que conferir no servidor oficial.

- [ADR-0084](03-decisoes/ADR-0084-graus-do-ferreiro-na-v0540.md) — Graus do catálogo confirmado para o Ferreiro.

- [Governos R67](02-sistemas/governos/integracao-skymp-r67.md) — Guia de integração de Reis, Lordes, bancos, murais e estandartes.
- [Validação de Governos R67](02-sistemas/governos/validacao-r67.md) — Matriz das nove Holds, evidências e SHA-256 da entrega.
- [Banco por mandato](03-decisoes/ADR-0083-banco-por-mandato-r67.md) — Regra de fixação, sucessão e replicação.

- [Progressão de inimigos no GameplayCore](02-sistemas/gameplay-core/progressao-inimigos.md) — Mundo unleveled, cinco categorias, Sacerdotes Dragão míticos e boss na sala do baú final; teste em jogo pendente.
- [ADR-0080](03-decisoes/ADR-0080-perfil-de-poder-dos-inimigos-no-servidor.md) — Força dos inimigos por tabela no servidor, sem perks em ESP.
- [ADR-0079](03-decisoes/ADR-0079-boss-na-sala-do-bau-final.md) — Somente o boss fica na sala do baú final.
- [ADR-0078](03-decisoes/ADR-0078-sacerdotes-dragao-miticos.md) — Stats míticos autoritativos e neutralização do bônus de dano informado pelo cliente contra esses alvos.
- [ADR-0077](03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md) — Cinco faixas fixas e independentes do nível do jogador; 7,95% de Muito Difícil aceito.
- [Alquimia](02-sistemas/alquimia/README.md) — Entrega Final 13/12: preparo, refino, pesquisa, toxicidade e venenos com autoridade do servidor.
- [ADR-0076](03-decisoes/ADR-0076-alquimia-autoridade-do-servidor-e-padroes.md) — Hearthbrew opcional sem vantagem, Lua independente dos Caçadores (substituído pelo ADR-0082), vigor por movimento desligado.

- [Estandartes R62](02-sistemas/expansao-dos-paineis/costas-e-varoes-r62.md) — Textura das costas e correção das faces/tampas dos varões.
- [ADR-0075](03-decisoes/ADR-0075-acabamento-das-costas-e-varoes-fechados.md) — Atualiza o acabamento das costas, preservando física e correção de vento.

- [Estandartes R61](02-sistemas/expansao-dos-paineis/tecido-e-mastro-r61.md) — Implementação privada, instalação, 67 testes e limites do aceite físico.
- [ADR-0074](03-decisoes/ADR-0074-tecido-e-rasgos-dos-estandartes.md) — Trama e rasgos restritos aos mastros de chão.
- [Guia da Staff: tecido e rasgos](07-guia-da-staff/estandartes-tecido-e-rasgos-r61.md).

- [ADR-0073](03-decisoes/ADR-0073-essencia-da-vida-e-corrupcao-maxima.md) — Essência da Vida e efeitos de corrupção máxima.
- [ADR-0072](03-decisoes/ADR-0072-contagio-passivo-um-vinculo-por-alvo.md) — Doenças: contágio passivo com um vínculo por alvo, sorteio único, cota por fonte e templos como única zona segura.
- [ADR-0071](03-decisoes/ADR-0071-uma-dll-por-profissao.md) — Bancadas V3 com uma DLL SKSE por profissão e biblioteca comum estática.
- [ADR-0070](03-decisoes/ADR-0070-hud-passo-a-passo-e-sala-fixa.md) — HUD com receita e passo a passo, falha que não encerra e sala fixa conforme os desenhos das bancadas.
- [ADR-0069](03-decisoes/ADR-0069-regras-de-design-bancadas-v3.md) — Regras de design das bancadas V3 após a entrega reprovada: etapas mínimas, cena por receita, sem punição por clique inválido.

- [Sincronização IED](02-sistemas/sincronizacao-ied/README.md) — Investigação local; build bloqueado por dependências nativas ausentes, sem DLL adaptada.
- [Diário IED](02-sistemas/sincronizacao-ied/diario.md) — Investigação inicial, orientação do usuário e bloqueios de 08/12.
- [Investigação IED de 08/12](02-sistemas/sincronizacao-ied/investigacao-2026-12-08.md) — Versões, preset, fontes, logs e bloqueios.
- [ADR-0068](03-decisoes/ADR-0068-build-fiel-e-politica-visual-ied.md) — Recompilação fiel e política visual remota separada da identidade local.

- [Entrega V3: segurança e teste](02-sistemas/estacao-artesaos/entrega-v3-seguranca-e-teste.md) — Pacote, integração em cópia limpa, controles e materiais.
- [ADR-0066](03-decisoes/ADR-0066-defesa-bancadas.md) — Defesa em camadas contra fabricação sem bancada e limites de cobertura.

- [ADR-0065](03-decisoes/ADR-0065-meta-xp-profissoes.md) — Meta de progressão profissional até Mestre e condições do modelo.

<!-- ESTACAO-ARTESAOS-V3 -->
- [ADR-0059](03-decisoes/ADR-0059-rebase-ferreiro-gpl.md) — Decisão da Estação dos Artesãos.
- [ADR-0060](03-decisoes/ADR-0060-politica-falha-artesaos.md) — Decisão da Estação dos Artesãos.
- [ADR-0061](03-decisoes/ADR-0061-replay-sim-registro-profissoes.md) — Decisão da Estação dos Artesãos.
- [ADR-0062](03-decisoes/ADR-0062-plugin-esl-profissoes.md) — Decisão da Estação dos Artesãos.
- [ADR-0063](03-decisoes/ADR-0063-materiais-jogo-bancadas.md) — Decisão da Estação dos Artesãos.
- [ADR-0064](03-decisoes/ADR-0064-medidores-faixa-ideal.md) — Decisão da Estação dos Artesãos.

<!-- COMBATE-SYNC-NG-2026-12-06 -->
- [Sincronização de Combate NG](02-sistemas/combate-sync-ng/README.md) — Movimento, animações, golpes, bloqueio, combo determinístico e AMR/TDM entre clientes; duas entregas atrás de flags.
- [Combat Sync NG: entregas e componentes](02-sistemas/combate-sync-ng/entregas-e-componentes.md) — C1–C10, problema atacado, achados e ordem de teste.
- [Diário do Combat Sync NG](02-sistemas/combate-sync-ng/diario.md) — Registro cronológico.
- [ADR-0058](03-decisoes/ADR-0058-sincronizacao-de-combate-ng.md) — Duas entregas cumulativas, protocolo opcional, flags desligadas.
- [Guia da Staff: combate sincronizado](07-guia-da-staff/combate-sincronizado.md) — O que muda na luta, em linguagem simples.

<!-- R42-2026-12-05 -->
- [R42: janela isolada Northstar](02-sistemas/expansao-dos-paineis/correcao-janela-isolada-r42.md) — Corrige editor/nome na view real e atualiza o alcance das provas R41.

<!-- R41-2026-12-05 -->
- [Casas R41: regras atuais](02-sistemas/expansao-dos-paineis/regras-e-integracao-r41.md) — Nove lealdades, jurisdição municipal, comércios comprados, nomes e estandartes.
- [Passo a passo público R41](02-sistemas/expansao-dos-paineis/replicacao-publica-r41.md) — Instalação, contratos, testes, dependências gráficas pendentes e rollback.
- [ADR-0057](03-decisoes/ADR-0057-jurisdicao-e-estandartes-r41.md) — Geografia fiscal, nome cosmético e equipamento.
- [Guia da Staff R41](07-guia-da-staff/casas-territorio-e-iptu-r41.md) — Regras e limites atuais.

<!-- R40-2026-12-05 -->
- `02-sistemas/expansao-dos-paineis/estandartes-e-tema-r40.md` — Aparência, coleção de brasões, editor, permissões e capacidade 3D ainda pendente.
- `02-sistemas/expansao-dos-paineis/replicacao-publica-r40.md` — Instalação, migração de clientes conectados, contrato nativo, desempenho, rollback e homologação pública.
- `03-decisoes/ADR-0056-estandartes-e-identidade-r40.md` — Estado autoritativo, física local e bloqueio sem capacidade nativa validada.
- `07-guia-da-staff/estandartes-das-casas.md` — Regras em linguagem simples e limites do laboratório.

<!-- R39-2026-12-05 -->
- `02-sistemas/guildas/ritual-bilhetes-e-estandartes-r39.md` — Sacramento pela Construção, bilhetes nativos, chamados por login, recusa definitiva e identidade Northstar.
- `02-sistemas/guildas/replicacao-publica-r39.md` — Passo a passo técnico para integrar ao público, dependências, recibos, instalação, rollback e homologação.
- `03-decisoes/ADR-0055-sacramento-bilhetes-e-avisos-nativos.md` — Ritual com bilhete, líder/Ouvinte, avisos nativos e emblemas detalhados.

- `02-sistemas/guildas/sedes-e-visual-r36.md` — Sedes, baús, entradas, E nativo e identidade visual privada.
- `02-sistemas/expansao-dos-paineis/propriedades-unificadas-r36.md` — Residência/comércio no TAB, oferta de teste e provas de compra.
- `03-decisoes/ADR-0054-paineis-propriedades-e-sedes-r36.md` — Unificação visual/privada sem substituir fontes oficiais.

- `02-sistemas/guildas/faccoes-privado-r35-2026-12-04.md` — Onze painéis de gestão no privado, cofre testado com recibos, 196 testes e limites de Sobrenatural/visual.
- `03-decisoes/ADR-0053-faccoes-e-cofre-privado-r35.md` — Separação de filiação e maldição; estoque único e lavagem pelo journal.

- `02-sistemas/guildas/irmandade-nativa-e-ouvinte-2026-12-04.md` — Porta por filiação sem missão, Ouvinte separado, cinco Oradores, HUD nativo, falas variadas e privadas, quatro painéis H1 e limites do reteste.

- `02-sistemas/guildas/mae-noite-voz-contratos-2026-12-04.md` — Voz PT-BR, legendas, chamados privados, caixões e limites da integração.
- `03-decisoes/ADR-0052-mae-noite-dublada-e-chamados.md` — Nova capacidade autorizada para a Mãe Noite, preservando as Portas Negras.

> Mantenha esta lista atualizada a cada commit. Formato: `caminho` — resumo de uma linha.

## 00 — Guia
- `00-guia/como-usar.md` — Como navegar, consultar e contribuir com o acervo.
- `00-guia/glossario.md` — Termos do projeto e do SkyMP.

## 01 — Visão geral
- `01-visao-geral/README.md` — Visão do servidor Aetherius e mapa da arquitetura.
- `01-visao-geral/repositorios.md` — Repositórios do projeto e responsabilidade de cada um.

- [ADR-0066](03-decisoes/ADR-0067-tema-e-janela-do-launcher.md) — Tema externo e janela compacta do launcher.

## 02 — Sistemas
- [Alquimia (Guilda Alquimista, toxicidade e venenos)](02-sistemas/alquimia/README.md) — Bancada, kit, refinos, receitas seladas, pesquisa, toxicidade, venenos e Hearthbrew; resultado decidido no servidor.
- [Diário da Alquimia](02-sistemas/alquimia/diario.md) — Auditoria, correções e Entrega Final.
- [Corrupção Sobrenatural](02-sistemas/corrupcao-sobrenatural/README.md) — Essência da Vida, rastreio de mortes, PD e efeitos de corrupção máxima por hold.
- [Diário da Corrupção Sobrenatural](02-sistemas/corrupcao-sobrenatural/diario.md) — Desenvolvimento e validação.
- [Sistema de Doenças](02-sistemas/doencas/README.md) — Peste do Sangue, Agonia Pestilenta e Praga Louca: contágio jogador → jogador, sintomas, perda de status e cura para SkyMP.
- [Instalação — Doenças](02-sistemas/doencas/instalacao.md) — Passo a passo para o dev instalar o pacote no servidor SkyMP.
- [Guia do dev — Doenças](02-sistemas/doencas/guia-dev.md) — Onde colocar cada arquivo, linha do gamemode, configuração e testes.
- [Diário de Doenças](02-sistemas/doencas/diario.md) — Desenvolvimento e validação.
- [Sistema de Guerras](02-sistemas/guerras/README.md) — Regulamento de RP entre Reinos e Lordes e referências para implementação.
- [Funcionamento das guerras](02-sistemas/guerras/funcionamento.md) — Declaração, mobilização, dois turnos, pontuação, anexação e trégua.
- [Critérios de implementação das guerras](02-sistemas/guerras/criterios-de-implementacao.md) — Estados, prazos, integrações, cenários de aceite e decisões pendentes.
- [Diário do Sistema de Guerras](02-sistemas/guerras/diario.md) — Histórico e revisão da documentação.
- [Launcher Aetherius Roleplay](02-sistemas/launcher/README.md) — Aplicativo Windows e tema do lançamento editável em tempo de execução.
- [Diário do launcher](02-sistemas/launcher/diario.md) — Desenvolvimento e validação.
- `02-sistemas/README.md` — Quadro de status, estrutura de pastas e mapa de dependências dos sistemas.
- `02-sistemas/gameplay-core/README.md` — AetheriusGameplayCore: lógica autoritativa de gameplay, módulos, parâmetros e pendências.
- `02-sistemas/gameplay-core/diario.md` — Diário do GameplayCore (sincronizações SYNC-1102 e SYNC-1114).
- `02-sistemas/gameplay-core/progressao-inimigos.md` — Regras e estado técnico da progressão unleveled de inimigos e dungeons.
- `02-sistemas/gameplay-core/feiticos-por-classe.md` — 164 registros de feitiços por classe, escola e tier; conciliação da planilha e divergências dos JSONs.
- `02-sistemas/gameplay-core/correcoes-de-dano.md` — Correções de dano no servidor: chaves por fase, armadura, resistências, pendências.
- `02-sistemas/gameplay-core/conjuracao.md` — Conjuração separada dos painéis de Guildas, com acompanhamento e duas criaturas confirmada no privado; adaptação v0.38 e homologação oficial pendentes.
- `02-sistemas/profissoes/README.md` — Visão geral das profissões no AetheriusGameplayCore: governador, coleta, artesanato, refino, encantamento e persistência.
- [Entrega da Guarda](02-sistemas/profissoes/entrega-guarda.md) — ZIP de código-fonte, testes locais e estado da integração.
- `02-sistemas/profissoes/diario.md` — Diário cronológico da documentação e sincronizações das profissões.
- `02-sistemas/profissoes/catalogo-e-progressao.md` — Governador `profession-system`, 5 ranks, XP, Vigor Profissional, penalidade abaixo do rank e progressão das profissões.
- `02-sistemas/profissoes/coleta.md` — `gathering-system`: Minerador, Herbalista, Caçador e Fazendeiro, estoques, cooldowns, carcaças, pools e sessões CEF.
- `02-sistemas/profissoes/artesanato.md` — `crafting-system`: bancadas isoladas, workflows tolerantes de Ferreiro/Curtidor, conversões, sets, kits e diretrizes visuais CEF.
- `02-sistemas/profissoes/refino-e-encantamento.md` — `refinement-system` (Tiers I–III por instância, risco/regressão) e `enchantment-system` (fora da release Alpha).
- `02-sistemas/profissoes/housecarl-e-persistencia.md` — Housecarl/`StableFormKey`, política de balanceamento configurável, UI Core e migrations `0013`/`0014`.
- `02-sistemas/estacao-artesaos/README.md` — Estação de Trabalho dos Artesãos: bancadas 3D nativas (SKSE) para Artífice, Cozinheiro, Alfaiate e Curtidor, com servidor autoritativo.
- `02-sistemas/estacao-artesaos/diario.md` — Diário da Estação dos Artesãos.
- `02-sistemas/estacao-artesaos/bancada-artifice.md` — Bancada do Artífice: objetos, regras de falha, fluxos por tipo de item e Animarium.
- `02-sistemas/estacao-artesaos/catalogo-artifice.md` — Catálogo do Artífice v2 (obsoleto; ver catálogos detalhados).
- `02-sistemas/estacao-artesaos/catalogos/README.md` — Índice dos catálogos detalhados das cinco profissões artesanais.
- `02-sistemas/estacao-artesaos/catalogos/alfaiate-adepto.md` — Catálogo detalhado: alfaiate adepto.
- `02-sistemas/estacao-artesaos/catalogos/alfaiate-aprendiz-1.md` — Catálogo detalhado: alfaiate aprendiz 1.
- `02-sistemas/estacao-artesaos/catalogos/alfaiate-aprendiz-2.md` — Catálogo detalhado: alfaiate aprendiz 2.
- `02-sistemas/estacao-artesaos/catalogos/alfaiate-especialista.md` — Catálogo detalhado: alfaiate especialista.
- `02-sistemas/estacao-artesaos/catalogos/alfaiate-mestre.md` — Catálogo detalhado: alfaiate mestre.
- `02-sistemas/estacao-artesaos/catalogos/alfaiate-novato-1.md` — Catálogo detalhado: alfaiate novato 1.
- `02-sistemas/estacao-artesaos/catalogos/alfaiate-novato-2.md` — Catálogo detalhado: alfaiate novato 2.
- `02-sistemas/estacao-artesaos/catalogos/artifice-adepto.md` — Catálogo detalhado: artifice adepto.
- `02-sistemas/estacao-artesaos/catalogos/artifice-aprendiz.md` — Catálogo detalhado: artifice aprendiz.
- `02-sistemas/estacao-artesaos/catalogos/artifice-especialista.md` — Catálogo detalhado: artifice especialista.
- `02-sistemas/estacao-artesaos/catalogos/artifice-mestre.md` — Catálogo detalhado: artifice mestre.
- `02-sistemas/estacao-artesaos/catalogos/artifice-novato.md` — Catálogo detalhado: artifice novato.
- `02-sistemas/estacao-artesaos/catalogos/cozinheiro-adepto.md` — Catálogo detalhado: cozinheiro adepto.
- `02-sistemas/estacao-artesaos/catalogos/cozinheiro-aprendiz.md` — Catálogo detalhado: cozinheiro aprendiz.
- `02-sistemas/estacao-artesaos/catalogos/cozinheiro-especialista.md` — Catálogo detalhado: cozinheiro especialista.
- `02-sistemas/estacao-artesaos/catalogos/cozinheiro-mestre.md` — Catálogo detalhado: cozinheiro mestre.
- `02-sistemas/estacao-artesaos/catalogos/cozinheiro-novato.md` — Catálogo detalhado: cozinheiro novato.
- `02-sistemas/estacao-artesaos/catalogos/curtidor-adepto-1.md` — Catálogo detalhado: curtidor adepto 1.
- `02-sistemas/estacao-artesaos/catalogos/curtidor-adepto-2.md` — Catálogo detalhado: curtidor adepto 2.
- `02-sistemas/estacao-artesaos/catalogos/curtidor-aprendiz.md` — Catálogo detalhado: curtidor aprendiz.
- `02-sistemas/estacao-artesaos/catalogos/curtidor-especialista-1.md` — Catálogo detalhado: curtidor especialista 1.
- `02-sistemas/estacao-artesaos/catalogos/curtidor-especialista-2.md` — Catálogo detalhado: curtidor especialista 2.
- `02-sistemas/estacao-artesaos/catalogos/curtidor-mestre.md` — Catálogo detalhado: curtidor mestre.
- `02-sistemas/estacao-artesaos/catalogos/curtidor-novato.md` — Catálogo detalhado: curtidor novato.
- `02-sistemas/estacao-artesaos/catalogos/ferreiro-adepto-1.md` — Catálogo detalhado: ferreiro adepto 1.
- `02-sistemas/estacao-artesaos/catalogos/ferreiro-adepto-2.md` — Catálogo detalhado: ferreiro adepto 2.
- `02-sistemas/estacao-artesaos/catalogos/ferreiro-aprendiz.md` — Catálogo detalhado: ferreiro aprendiz.
- `02-sistemas/estacao-artesaos/catalogos/ferreiro-especialista.md` — Catálogo detalhado: ferreiro especialista.
- `02-sistemas/estacao-artesaos/catalogos/ferreiro-mestre.md` — Catálogo detalhado: ferreiro mestre.
- `02-sistemas/estacao-artesaos/catalogos/ferreiro-novato.md` — Catálogo detalhado: ferreiro novato.
- `02-sistemas/estacao-artesaos/catalogos/insumos.md` — Insumos dos catálogos, com FormIDs e quem os produz.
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
- `02-sistemas/sobrenatural/demanda-pelagens-lobisomem.md` — Demanda técnica de pelagens individuais, reservas Branca/Meia-Noite, autoridade do servidor e pacote de entrega.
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
- `03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md` — Cinco faixas fixas de inimigos, independentes do nível do jogador, com Muito Difícil restrita aos sacerdotes existentes.
- `03-decisoes/ADR-0078-sacerdotes-dragao-miticos.md` — Atributos dos sacerdotes míticos e autoridade do servidor sobre dano recebido.
- `03-decisoes/ADR-0079-boss-na-sala-do-bau-final.md` — Só o boss fica na sala do baú final.
- `03-decisoes/ADR-0080-perfil-de-poder-dos-inimigos-no-servidor.md` — Perfil de poder dos inimigos decidido no servidor.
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
- `03-decisoes/ADR-0049-pelagens-reservadas-dos-lobisomens.md` — Branca exclusiva da Primeira Besta, Meia-Noite por Alfa de RP e progressão sem cargos de matilha.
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
- [Regulamento e Manual de Guerras — Edição Integral](06-referencias/regulamento-de-guerras.md) — PDF original, autoria, integridade e índice dos 66 itens.
- `06-referencias/README.md` — Resumos de material externo.
- `06-referencias/planilha-classes-efeitos-encantamentos.md` — Planilha de design de classes, leveling, raças, poções, encantamentos e maldições, conferida contra o código.
- `06-referencias/documentacao-das-entregas.md` — Catálogo por revisão dos 123 documentos de origem em cinco repositórios.
- `06-referencias/modulos-sociais.md` — A referência de integração do painel Jarl inclui murais, grupos, negociação, apresentação e acampamentos.
- `06-referencias/estudos-de-integracao.md` — Histórico dos estudos de combate, login, interface e clima e de seus limites de validação.
- `06-referencias/inventario-aetherius.md` — Mapa das entregas preparadas para integração ao servidor oficial e dos estudos e planejamentos que as acompanham.

## 07 — Guia da Staff
- [Essência da Vida e Terras Corrompidas](07-guia-da-staff/sobrenatural/essencia-e-corrupcao.md) — Vidas por personagem, PD, ações da Staff e efeitos dos reinos corrompidos.
- [Como funcionam as doenças](07-guia-da-staff/doencas.md) — As três pragas, contágio, sintomas, perda de status e a cura de cada uma em linguagem simples.
- [Guerras de Reinos e Lordes](07-guia-da-staff/regras-de-roleplay/guerras.md) — Guia de aplicação e fiscalização no RP.
- `07-guia-da-staff/README.md` — Explicações simples de mecânicas do jogo para toda a Staff.
- `07-guia-da-staff/progresso.md` — Painel com a situação atual de cada sistema.
- `07-guia-da-staff/glossario.md` — Termos do jogo em linguagem leiga.
- `07-guia-da-staff/classes/como-funcionam-as-classes.md` — As 18 classes, marcos, troca de classe, Winterhold e ações da Staff.
- `07-guia-da-staff/classes/conjuracao.md` — Criaturas que acompanham o dono, limite de duas no privado e integração oficial ainda em teste.
- `07-guia-da-staff/progressao/nivel-xp-e-atributos.md` — XP, XP em grupo, fadiga diária e pontos de atributo.
- `07-guia-da-staff/dungeons/inimigos-e-masmorras.md` — Categorias, nível dos inimigos, Sacerdotes Dragão, boss e reset das masmorras.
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
- `07-guia-da-staff/profissoes/alquimia.md` — Poções, kit, toxicidade, venenos e o que a Staff pode fazer na Alquimia.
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

## Entrega pública de Guildas — 17/12/2026
- `02-sistemas/guildas/entrega-publica-2026-12-17/README.md` — Entrega das Guildas para o Aetherius RP público: pacote, SHA-256, novidades e ordem de leitura.
- `02-sistemas/guildas/entrega-publica-2026-12-17/00-passo-a-passo-servidor-publico.md` — Roteiro em 10 passos para o dev, com conferência em cada um.
- `02-sistemas/guildas/entrega-publica-2026-12-17/01-instalacao-servidor.md` — Requisitos, dependências, gamemode e arquivos de dados.
- `02-sistemas/guildas/entrega-publica-2026-12-17/02-instalacao-cliente.md` — Arquivos do jogo, mods das sedes e ordem dos plugins.
- `02-sistemas/guildas/entrega-publica-2026-12-17/03-sincronizacao-entre-jogadores.md` — Autoridade do servidor, propriedades, eventos e itens pelo diário.
- `02-sistemas/guildas/entrega-publica-2026-12-17/04-guildas-e-sistemas.md` — Cada guilda e facção, tributos por região, carroça dos Ladrões, Bruxas e Irmandade.
- `02-sistemas/guildas/entrega-publica-2026-12-17/05-configuracao.md` — Chaves de configuração, arquivos de sede e descoberta automática.
- `02-sistemas/guildas/entrega-publica-2026-12-17/06-testes-e-diagnostico.md` — Testes, roteiro com dois jogadores, log e problemas conhecidos.
- `07-guia-da-staff/regras-de-roleplay/guildas.md` — (atualizado 17/12) o que mudou nas guildas em linguagem simples.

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

## Entrega pública da Guarda — 21/12/2026

- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/README.md` — Entrega da Guarda para o Aetherius RP público: pacote, SHA-256, estado e ordem de leitura.
- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/00-passo-a-passo-servidor-publico.md` — Roteiro em 10 passos, com conferência e volta atrás.
- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/01-instalacao-servidor.md` — Arquivos, patches, ordem de carga e dados.
- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/02-instalacao-cliente.md` — Interface, plugins e teclas.
- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/03-sincronizacao-entre-jogadores.md` — Propriedades, eventos, ritmo e limites.
- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/04-transporte-de-tributos.md` — Caminho do pagamento, contrato com Casas e Guildas, falhas e recuperação.
- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/05-configuracao.md` — Variáveis, regras, regiões e arquivos gerados.
- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/06-testes-e-diagnostico.md` — Testes, roteiro com jogadores, log e problemas comuns.
- `02-sistemas/governos/entrega-guarda-publica-2026-12-21/07-pendencia-carroca.md` — O que falta no modelo e na física da carroça e o contrato a manter.

## Casas R23 — 01/12/2026

- `02-sistemas/governos/validacao-paineis-2026-12-01.md` — Testes por perfil, servidor nativo, navegador e limites de aceite no Skyrim/público.
- `02-sistemas/governos/entrega-casas-r23.md` — Pacotes privados/públicos, hashes, instalação, preservação e reversão.
- `03-decisoes/ADR-0047-casas-r23-bancos-e-sucessao.md` — Banco permanente e baú por mandato; regras da candidata e integração pendente.

## IPTU privado R24 — 01/12/2026

- `02-sistemas/governos/iptu-privado-r24.md` — Ponte privada de IPTU, PostgreSQL, inventário do Moeda, testes reais e limites.
- `03-decisoes/ADR-0048-iptu-privado-postgresql-e-moeda.md` — Integração de Casas sem editar Residências, entrega transacional e piloto privado.

## Manutenção dos cabeçalhos — 01/12/2026

- `05-processos/correcao-cabecalhos-2026-12-01.md` — Diagnóstico, 109 correções documentais e preservação do histórico.

Documentos regularizados que ainda não tinham entrada no índice:

- `02-sistemas/sobrenatural/auditoria-clima-horario-21-11-terra.md` — Auditoria de regressão — clima, horário e painel (21/11/2026).
- `02-sistemas/sobrenatural/comparacao-lobisomem-oficial-v0-42.md` — Comparação — Lobisomem oficial v0.42.0, base kdu e Sobrenatural local.
- `02-sistemas/sobrenatural/entrega-19-11-integracao-oficial.md` — Entrega — Sistema Sobrenatural (Maldições) — 19/11/2026.
- `02-sistemas/sobrenatural/entrega-19-11-painel-adm.md` — Painel Administrativo — parte do Sistema Sobrenatural.
- `02-sistemas/sobrenatural/entrega-19-11-rebase-oficial.md` — Rebase do pacote para o oficial de 19/11/2026 (Opus 5.5).
- `02-sistemas/sobrenatural/entrega-integracao-oficial.md` — Entrega — Sistema Sobrenatural (Maldições) — 20/11/2026.
- `02-sistemas/sobrenatural/entrega-painel-adm.md` — Painel Administrativo — parte do Sistema Sobrenatural.
- `02-sistemas/sobrenatural/etapa-1-correcoes.md` — Etapa 1.2b — Correções após revisão cruzada.
- `02-sistemas/sobrenatural/etapa-1-icones-fonte.md` — Etapa 1.3 — Ícones estilizados e fonte Sovngarde.
- `02-sistemas/sobrenatural/etapa-1-redesenho.md` — Etapa 1.4 — Redesenho do lobo, eclipse e apresentação.
- `02-sistemas/sobrenatural/etapa-2-ceu-sincronizado.md` — Etapa 2 — Céu sincronizado pelo relógio visual.
- `02-sistemas/sobrenatural/etapa-2-formas-e-poderes.md` — Etapa 2 — origem dos grants, Bruxaria e poderes vampíricos.
- `02-sistemas/sobrenatural/etapa-2-hud-lua.md` — Etapa 2 — HUD da Lua de Masser (21/11/2026).
- `02-sistemas/sobrenatural/etapa-2-lobisomem.md` — Etapa 2 (parcial) — Lobisomem funcionando no servidor local.
- `02-sistemas/sobrenatural/etapa-2-lua-de-masser.md` — Etapa 2 — Lua de Masser no servidor.
- `02-sistemas/sobrenatural/etapa-2-painel-f7.md` — Etapa 2 — Sobrenatural no painel administrativo F7.
- `02-sistemas/sobrenatural/etapa-2-plugin-e-animacao.md` — Etapa 2 — Plugin AETHERIUS - SOBRENATURAL e animação do lobisomem (Pandora).
- `02-sistemas/sobrenatural/etapa-2-vampirismo.md` — Etapa 2 (parcial) — Vampirismo e Lorde Vampiro no servidor local.
- `02-sistemas/sobrenatural/etapa-3-aparencia-vampiro.md` — Etapa 3 — Aparência vampírica por Reserva de Sangue.
- `02-sistemas/sobrenatural/etapa-3-vampirismo-mecanicas.md` — Etapa 3 — investigação inicial das mecânicas de vampirismo.
- `02-sistemas/sobrenatural/etapa-4-bruxaria-vinculo-do-veu.md` — ETAPA 4 — Bruxaria: Vínculo do Véu e Sobrecarga.
- `02-sistemas/sobrenatural/etapa-4-unificacao-esp.md` — Etapa 4 — Unificação do ESP e da pasta do Sobrenatural.
- `02-sistemas/sobrenatural/instalacao-olhos-miggyluv.md` — Instalação — Miggyluv's Eyes.
- `02-sistemas/sobrenatural/investigacoes/DADOS-HOUSECARL_19-11_ritual.md` — Dados houseCARL — Ritual / runa / áudio (19/11/2026).
- `02-sistemas/sobrenatural/investigacoes/INVESTIGACAO_18-11_enxame-readback.md` — Investigação 18/11 — Cura do Enxame com leitura de HP ausente.
- `02-sistemas/sobrenatural/investigacoes/INVESTIGACAO_18-11_excecoes-hud-ritual-pisos.md` — Investigação 18/11/2026 — Exceções, HUD, Ritual e habilidades.
- `02-sistemas/sobrenatural/investigacoes/INVESTIGACAO_18-11_ritual-poderes-integracao.md` — Investigação 18/11 — Ritual e poderes vampíricos: fronteiras de integração.
- `02-sistemas/sobrenatural/investigacoes/INVESTIGACAO_18-11_transformacoes.md` — INVESTIGAÇÃO 18/11 — L1 (Beast Form) e V6 (Lorde Vampiro) não transformam.
- `02-sistemas/sobrenatural/investigacoes/INVESTIGACAO_19-11_morcego-validacao-movimento.md` — Investigação 19/11 — Morcego, limite de posição e relay.
- `02-sistemas/sobrenatural/investigacoes/INVESTIGACAO_21-11_aparencia-vampiro.md` — Investigação de 21/11/2026 — Aparência vampírica por Reserva de Sangue.
- `02-sistemas/sobrenatural/investigacoes/INVESTIGACAO_21-11_ceu-sincronizado.md` — Investigação 21/11 — Céu sincronizado pelo GameDaysPassed.
- `02-sistemas/sobrenatural/investigacoes/INVESTIGACAO_21-11_fases-da-lua.md` — Investigação 21/11 — Fases da lua e transformação forçada na lua cheia.
- `02-sistemas/sobrenatural/investigacoes/dados-housecarl-19-11-colored-magic-auras.md` — Dados houseCARL — Colored Magic Auras.
- `02-sistemas/sobrenatural/investigacoes/dados-housecarl-19-11-velocidade-fera.md` — Dados houseCARL — velocidade da fera (19/11/2026).
- `02-sistemas/sobrenatural/investigacoes/dados-housecarl-20-11-lorde.md` — Dados houseCARL — Lorde Vampiro (20/11/2026).
- `02-sistemas/sobrenatural/investigacoes/investigacao-15-11-bruxaria-concorrencia-grants.md` — INVESTIGAÇÃO — 15-11 — Bruxaria: concorrência de grants e upgrades.
- `02-sistemas/sobrenatural/investigacoes/investigacao-15-11-f8-painel-teste.md` — Investigação — F8 do painel de teste do Sobrenatural.
- `02-sistemas/sobrenatural/investigacoes/investigacao-15-11-scripts-nao-assinados.md` — Investigação 15/11 — Poderes (Forma da Besta, Lorde Vampiro) e F8 sem efeito no servidor local.
- `02-sistemas/sobrenatural/investigacoes/investigacao-19-11-auras-feral-sobrecarga.md` — Investigação de 19/11 — auras Feral e Sobrecarga.
- `02-sistemas/sobrenatural/investigacoes/investigacao-19-11-compulsao-storage.md` — Investigação T3 — efeitos legados da transformação forçada (19/11/2026).
- `02-sistemas/sobrenatural/investigacoes/investigacao-19-11-maos-uivo-fera.md` — Investigação 19/11 — Velocidade, mãos e uivo na forma de fera (T4–T6).
- `02-sistemas/sobrenatural/investigacoes/investigacao-19-11-morcego-validacao-movimento.md` — Investigação 19/11 — Morcego, limite de posição e relay.
- `02-sistemas/sobrenatural/investigacoes/investigacao-19-11-runa-ritual.md` — Investigação T9 — Runa de Conjuração no Ritual do Véu.
- `02-sistemas/sobrenatural/investigacoes/investigacao-19-11-voz-z-e-dash.md` — Investigação 19/11/2026 — Z da Fera, Lorde e avanço do Morcego (T1/T2/T10).
- `02-sistemas/sobrenatural/proposta-hud-sangue-20-11.md` — Propostas — HUD da Reserva de Sangue · 20/11/2026.
- `02-sistemas/sobrenatural/revisao-3-correcoes-sol.md` — Revisão 3 — correções de origem, custo e transformação.
- `02-sistemas/sobrenatural/revisao-3-origem-bruxa-forcada-terra.md` — Revisão cruzada 3 — origem, Bruxa e transformação forçada.
- `02-sistemas/sobrenatural/revisao-3ab-confirmacao-terra.md` — Revisão R1 — confirmação independente das pendências 3A/3B.
- `02-sistemas/sobrenatural/revisao-3ab-correcoes-sol.md` — Revisão 3 — segunda correção: autoria e intenções canceladas.
- `02-sistemas/sobrenatural/revisao-ambiente-servidor-local.md` — Revisão cruzada — ambiente de servidor local.
- `02-sistemas/sobrenatural/revisao-aparencia-vampiro-neon.md` — Revisão Cruzada — Aparência Vampírica por Estágio (DVA Visuals).
- `02-sistemas/sobrenatural/revisao-botao-fera-neon.md` — Revisão Independente — Botão "Forma da Besta" (TAB Sobrenatural / Lobisomem).
- `02-sistemas/sobrenatural/revisao-bruxa-hud-ritual-neon.md` — Revisão Independente — Lote Sol High #1 (Bruxa / HUD / Ritual / Spawn).
- `02-sistemas/sobrenatural/revisao-ceu-sincronizado-neon.md` — Revisão Cruzada — Opção A (Céu sincronizado sem tocar GameDaysPassed).
- `02-sistemas/sobrenatural/revisao-entrega-21-11-neon.md` — Revisão Cruzada — Pacote Definitivo Entrega_Sobrenatural_21_11.
- `02-sistemas/sobrenatural/revisao-etapa-1-redesenho.md` — Revisão cruzada técnica — Etapa 1.4.
- `02-sistemas/sobrenatural/revisao-etapa-2-painel-f7.md` — Revisão cruzada — Painel Sobrenatural F7.
- `02-sistemas/sobrenatural/revisao-etapa-4-correcoes-neon.md` — Revisão independente: Correções A1, B2, B3 e C1 (Etapa 4 — Vínculo do Véu).
- `02-sistemas/sobrenatural/revisao-etapa-4-opus.md` — Revisão independente: Etapa 4, Bruxaria (Vínculo do Véu + Sobrecarga).
- `02-sistemas/sobrenatural/revisao-hud-calice-neon.md` — Revisão Independente — HUD da Reserva de Sangue "Cálice da Noite".
- `02-sistemas/sobrenatural/revisao-l1-v6-neon.md` — REVISÃO INDEPENDENTE — Correção L1/V6 (7435282, 77ea350 e 850211c).
- `02-sistemas/sobrenatural/revisao-l1-v6-opus-medium.md` — REVISÃO L1/V6 — segundo revisor (Opus 5.5 Medium).
- `02-sistemas/sobrenatural/revisao-lorde-20-11-neon.md` — Revisão Independente — Poderes Vampíricos, P10 e Forma de Lorde Vampiro.
- `02-sistemas/sobrenatural/revisao-lorde-complemento-neon.md` — Revisão Independente — Complemento do Lorde Vampiro (Garra, Ala de Sangue, Asas e Sons da Transformação).
- `02-sistemas/sobrenatural/revisao-lua-masser-neon.md` — Revisão Cruzada — Lua de Masser (Servidor) e HUD da Lua (Cliente).
- `02-sistemas/sobrenatural/revisao-poderes-vampiro-neon.md` — REVISÃO INDEPENDENTE — Poderes do Vampiro (415acde, 827afe4, d8e5c94, 90ec13e).
- `02-sistemas/sobrenatural/revisao-r2-reserva-de-sangue-terra.md` — Revisão R2 — Reserva de Sangue — Terra High.
- `02-sistemas/sobrenatural/revisao-r3-bloqueio-cura-sol.md` — R3 — revisão do bloqueio de cura do vampiro.
- `02-sistemas/sobrenatural/revisao-t1t2t10-neon.md` — Revisão Cruzada — T1/T2/T10 (Instrumentação Diagnóstica de Voz Z e Dash do Morcego).
- `02-sistemas/sobrenatural/revisao-t3-neon.md` — REVISÃO INDEPENDENTE — Correção T3 (632869b e e71771d).
- `02-sistemas/sobrenatural/revisao-t4t6-neon.md` — Revisão Independente — T4 / T5 / T6 (Velocidade, Mãos e Uivo da Fera).
- `02-sistemas/sobrenatural/revisao-t7t8-neon.md` — Revisão Independente — T7/T8 (Auras de Vampiro Feral e Sobrecarga da Bruxa).
- `02-sistemas/sobrenatural/revisao-t9-neon.md` — Revisão Independente — T9 (Runa de Conjuração no Ritual do Véu).
- `02-sistemas/sobrenatural/revisao-unificar-esp-neon.md` — Revisão Cruzada — Unificação do ESP e Pasta do Sobrenatural.
- `02-sistemas/sobrenatural/teste-jogo-18-11.md` — Teste em jogo — 18/11/2026 (dev, perfil AETHERIUS - LOCAL, conta 1).
- `02-sistemas/sobrenatural/teste-jogo-19-11.md` — Teste em jogo — 19/11/2026 (dev, solo, perfil AETHERIUS - LOCAL, conta 1) — PENDÊNCIAS PARA A PRÓXIMA SESSÃO.
- `07-guia-da-staff/classes/README.md` — Classes.
- `07-guia-da-staff/dungeons/README.md` — Dungeons.
- `07-guia-da-staff/economia/README.md` — Economia.
- `07-guia-da-staff/itens/README.md` — Itens.
- `07-guia-da-staff/perguntas-frequentes/README.md` — Perguntas frequentes.
- `07-guia-da-staff/progressao/README.md` — Progressao.
- `07-guia-da-staff/regras-de-roleplay/README.md` — Regras de roleplay.
- `07-guia-da-staff/sobrenatural/README.md` — Sobrenatural.

## Continuidade após remoção do privado — 02/12/2026

- `02-sistemas/governos/guia-completo-reis-lordes-2026-12-02.md` — Guia detalhado em 17 seções dos painéis, economia e integração.
- `02-sistemas/governos/encerramento-privado-e-entrega-2026-12-02.md` — Remoção, ZIP, pendências e solicitação do novo laboratório.
- `03-decisoes/ADR-0050-remocao-do-privado-e-entrega-de-continuidade.md` — Preservação do conhecimento após exclusão e nova autorização de reconstrução.

- `02-sistemas/expansao-dos-paineis/comercios-privado-2026-12-02.md` — Comércios privado 0.3.0: cinco funcionários, IPTU/revenda residencial, cidadania de sete dias e Northstar; homologação humana pendente.

- `03-decisoes/ADR-0051-comercios-privado-derivado-de-residencias.md` — Decisão privada comercial, cinco funcionários; atualização 0.3.0 autoriza paridade fiscal e revenda residencial no laboratório.

- `02-sistemas/guildas/privado-h1-norden-2026-12-03.md` — Conferência H1 privada, paleta Norden, livros e limites do reteste após crash.

- `02-sistemas/governos/correcao-digitacao-banco-2026-12-11.md` — Correção de digitação/foco dos depósitos de conta e tesouro, testes e limites.

- [Auditoria R64 e 12 entregas separadas](02-sistemas/expansao-dos-paineis/auditoria-r64.md) — 1.275 testes, instalação privada conferida e aceite no Skyrim pendente.
- [ADR-0082](03-decisoes/ADR-0082-lua-psicodelica-unificada.md) — Lua Psicodélica unificada entre a Alquimia e os Caçadores.
- [ADR-0081](03-decisoes/ADR-0081-acessos-dominio-tecido-e-construcao-r64.md) - Regras da revisao R64.
- [Correção R65 no privado](02-sistemas/expansao-dos-paineis/correcao-interacoes-r65.md) — Tecla E, trancas, brasões, bandeira dos Vampiros e Construção pelo Tab ou L.
- [Estandartes R66](02-sistemas/expansao-dos-paineis/sujeira-e-retirada-r66.md) — Correção de Envelhecido e Campanha e cinco minutos para retirar o mastro.
