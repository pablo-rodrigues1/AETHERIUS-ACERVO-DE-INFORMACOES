---
titulo: Guildas (SkyGuilds)
tipo: sistema
status: ativo
fase: em-desenvolvimento
responsaveis: [Melekyy, kdu]
repositorio: null
depende_de: [../gameplay-core/README.md]
atualizado: 2026-12-17
tags: [guildas, skyguilds, magos, alquimistas, companions]
relacionados: [escopo.md, integracao-skymp.md, validacao-skymp.md, diario.md, ../ui-core/README.md, ../painel-adm/README.md, ../../03-decisoes/ADR-0021-bau-coletivo-do-colegio.md, ../../03-decisoes/ADR-0022-preparacao-skymp-das-guildas.md, ../../07-guia-da-staff/regras-de-roleplay/guildas.md]
---

# Guildas (SkyGuilds)

## 2026-12-17 — Entrega para o servidor público

**17/12 — [entrega para o dev do Aetherius RP público](entrega-publica-2026-12-17/README.md)** com [passo a passo em 10 etapas](entrega-publica-2026-12-17/00-passo-a-passo-servidor-publico.md), código do servidor, arquivos do cliente e [como cada jogador recebe o estado](entrega-publica-2026-12-17/03-sincronizacao-entre-jogadores.md). É a versão que roda no privado: 14 guildas e facções, portas e baús das sedes achados nos plugins, portas destrancadas abertas a todos (covil das Bruxas só delas), interações por E nos objetos sem avisos flutuantes, tributos por região com débito visível ao líder, aviso nativo da carroça de tributos aos Ladrões, Manuscritos de Namira e poço de sacrifício. 300 testes no privado; ZIP entregue fora do acervo com SHA-256. Integração no público e dois jogadores humanos continuam pendentes. Este guia prevalece sobre as entregas anteriores.

## 2026-12-13 — R61 privada: tecido e mastro

**13/12 — R61 instalada no privado:** tecido tramado, relevo nas bandeiras de chão/cidade e cinco escolhas de rasgos só para mastros. Guildas inteiras e costas preservadas. 47 testes de Casas, 20 de UI de Guildas e conferência estrutural do NIF aprovados; 20 arquivos instalados com backup e hashes, servidor reiniciado com autorização. Vento no Skyrim, desempenho e dois clientes reais ainda pendentes. [Detalhes](../expansao-dos-paineis/tecido-e-mastro-r61.md).

Preservadas as correções recentes de portas, filtro de mundo/célula e ordem dos plugins. Nenhuma alteração fiscal, de inventário, cargos ou sedes. O colisor e os mapas de relevo foram verificados fora do jogo; instalação não equivale a aceite visual. [Decisão](../../03-decisoes/ADR-0074-tecido-e-rasgos-dos-estandartes.md).

<!-- GUILDAS-R43-3-2026-12-07 -->
**07/12 — R43.3 privada (Irmandade):** [portas, Mãe Noite, Sacramento, Tributos, execução furtiva e Manto das Sombras](irmandade-r43-3-2026-12-07.md). Execução furtiva com adaga, agachado e pelas costas, com animação para todos e recarga de 1 hora. Manto das Sombras: invisível por até 5 min, pegadas da Mão Negra que somem em ~5 s, e visão turva e sussurros só para o assassino. 263 testes e confirmação no jogo por um jogador humano; dois humanos e público pendentes. ZIP R43.3 entregue ao dev; aqui só documentação.

<!-- R40-2026-12-05 -->
**R40 — apresentação:** [brasões limpos e tema compartilhado](../expansao-dos-paineis/estandartes-e-tema-r40.md), mantendo R39, filiações, voz e permissões. Referência visual do solicitante substitui ícones inadequados; ordens sem brasão definido usam criação própria. 213 testes aprovados; Thalmors acrescentado como décimo segundo painel e brasões individuais atualizados. Integração física de estandartes e aceite multiplayer pendentes.

<!-- R39-2026-12-05 -->
**05/12 — orientação vigente R39:** [ritual, bilhetes, chamados por login e estandartes](ritual-bilhetes-e-estandartes-r39.md). Líder e Ouvinte recebem lembrete enquanto houver pendência; receber é explícito e recusar é definitivo no livro nativo do caixão. Sem teleporte de assassino ou missão adicional. Avisos comuns no HUD, símbolos detalhados Northstar e funções preservadas. [Passo a passo público](replicacao-publica-r39.md); apenas documentação publicada.

**R36 privada:** [sedes, E nativo e identidade visual](sedes-e-visual-r36.md). 199 testes e regressão de foco aprovados, 290 referências e bots nativos; sem homologação visual/pública.

**R35 privada — 04/12:** [onze painéis de gestão e cofre dos Ladrões](faccoes-privado-r35-2026-12-04.md). Sete adicionais instalados com backup, 196 testes, 247 referências e teste nativo com três bots. Cliente confirmou versão; inventário e quatro cadastros preservados. Gestão sobrenatural não concede maldição/poder/pelagem. Visual no Skyrim, dois humanos e público pendentes.

**04/12 — em integração privada:** sete painéis adicionais autorizados: Stendarr, Dawnguard, Mão de Prata, Ladrões/cofre e os três grupos sobrenaturais. Gestão de facção e autoridade de maldição permanecem separadas. A existência no catálogo não certifica execução no servidor.

**Correção posterior — 04/12:** falas dubladas da Mãe Noite agora alternam sem repetição imediata. Reforçado o isolamento de áudio/legenda por destinatário e função atual, mantendo apenas líder/Ouvinte autorizados. 190 testes passaram; serviço privado atualizado sem reinício, confirmação no cliente na próxima conexão. [Detalhes](irmandade-nativa-e-ouvinte-2026-12-04.md).

**R34 privada — 04/12:** Orador passa a cargo principal da Irmandade com cinco vagas, limitadas no servidor e na interface. Avisos das Guildas usam a fila nativa no canto superior direito; voz e legenda da Mãe Noite usam som e HUD nativos. 190 testes e preflight de 199 referências aprovados; instalação conferida no servidor ativo, nova apresentação visual ainda pendente com o jogo fechado. [Detalhes e limites](irmandade-nativa-e-ouvinte-2026-12-04.md).

**Orientação mais recente de 04/12:** [Ouvinte separado e condição de filiação na porta](irmandade-nativa-e-ouvinte-2026-12-04.md). Nenhuma missão adicional; a resposta correta depende apenas do vínculo definido no painel. Líder e Ouvinte nomeado ouvem a Mãe Noite. 190 testes e preflight de 199 referências passaram; som nativo e ambos os caixões confirmados no cliente. Alternativas nativas vistas nas duas portas; travessia em reteste após crash. Quatro painéis H1 confirmados no privado.

**04/12 — Mãe Noite no privado:** [voz PT-BR, legendas, fila privada de contratos e caixões verdadeiros nas duas sedes](mae-noite-voz-contratos-2026-12-04.md). 168 testes e preflight nativo passaram; Skyrim em conferência. Portas preservadas. Produtor do ritual e público não são liberados por esta mudança.

## Resumo

**03/12 — privado:** [H1 reaproveitada e visual Norden corrigido](privado-h1-norden-2026-12-03.md). Quatro guildas e livros instalados; testes isolados passaram, mas cliente em reteste após crash nativo. Não confundir código instalado com homologação visual completa.

[Pacote e evidências finais](entrega-dev-2026-11-30/entrega-e-evidencias.md).

**Entrega atual H1 — 30/11:** [guia consolidado para o próximo dev](entrega-dev-2026-11-30/00-leia-primeiro.md). Painéis com kdu, origem Melekyy; quatro guildas na base privada R32 e candidato H1 com Forja própria retirada, ponte para profissões e regras de referência novas. Ladrões, construção L, portais/ritual e tributos têm especificação completa e adapters públicos pendentes. Não é implantação pública homologada. Este guia prevalece sobre descrições históricas abaixo.

**Melekyy** desenvolve Magos, Alquimistas e Companions. A R31 privada integra a sede alquímica em Ghostshelf e reativa livros comuns para membros dos Magos; tomos/classes mágicos são exclusivos dos bibliotecários. Quartos continuam retirados. Inicialização conjunta e reconexão foram aprovadas numa cópia isolada; **integração oficial, visual no Skyrim e dois clientes humanos continuam pendentes.**

- [Escopo completo e permissões atuais](escopo.md)
- [Instalação passo a passo, contratos, sincronização e rollback](integracao-skymp.md)
- [Evidências e limites da validação](validacao-skymp.md)
- [Guia simples da Staff](../../07-guia-da-staff/regras-de-roleplay/guildas.md)
- [Histórico de desenvolvimento](diario.md)

## Painéis de guilda com o kdu — 28/11/2026

Na call de 27/11, Melekyy passou os **painéis de guilda** para o **kdu** e ficou com Casas/Reis/Lords. Entram no escopo: Guilda dos Ladrões (cofre, Contrabandista, marca de roubado), Vigilantes de Stendarr, Dawnguard, "Definir sanções" nas três guildas oficiais e a carroça escoltada das sanções. Detalhes e perguntas em aberto no [diário](diario.md).

## Histórico R32 — 24/11/2026

[Companions/Jorrvaskr](companions-jorrvaskr.md), [Irmandade nas duas sedes](irmandade-sombria.md), [200 falas da Mãe Noite](mae-noite-frases.md). Ensaios nativos e carga conjunta em cópia aprovados em 24/11; registro consolidado na entrega H1. A nomenclatura é apenas apresentação, com cargos personalizados preservados.

Na etapa de 24/11, Melekyy era o responsável; os painéis passaram ao kdu na call posterior. Escopo daquela etapa: Companions apenas em Jorrvaskr/Whiterun, portas, baús e fabricação especial da Skyforge para membros; novo painel da Irmandade Sombria em Falkreath/Dawnstar, portas por filiação, baús e Mãe Noite exclusiva do Ouvinte com 200 falas originais. Sem livros nessas duas guildas. Registros, permissões e sincronização serão ensaiados antes da entrega privada.

## Revisão R31 — 24/11/2026

Sede dos Alquimistas em Ghostshelf: 13 passagens/16 referências, ponte controlada pelo Mestre e baús físico coletivo/da liderança, com histórico separado. [Sede e permissões](alquimistas-ghostshelf.md), [ADR-0032](../../03-decisoes/ADR-0032-sede-alquimica-em-ghostshelf.md).

Nos Magos, todos os membros usam a Biblioteca da bancada para fabricar livros em branco; só bibliotecários recebem classes/tomos mágicos, inclusive excluindo o Arquimago sem essa função. Livros comuns usam o editor nativo, assinatura definitiva e cópia por bibliotecário. [ADR-0033](../../03-decisoes/ADR-0033-livros-comuns-e-catalogo-dos-bibliotecarios.md).

Instalação privada aplicada com backup. 151 testes do workspace e ensaio nativo com quatro bots aprovados. Inicialização dos oito serviços e reconexão do personagem copiado aprovadas, com 954 arquivos originais preservados. Falha do carregador BSA corrigida sem remover texturas, plugins ou alterar o addon. Servidor principal e Skyrim permanecem fechados. [Validação e limites](validacao-skymp.md), [ADR-0034](../../03-decisoes/ADR-0034-fontes-de-scripts-bsa-e-inicializacao-segura.md).

## Histórico R30 — 17/11/2026

O dev retirou o sistema de quartos: não há aba, atribuições, donos, acesso por aluno/professor, nomes ou bloqueio de septins ligado aos quartos. Preservados membros, cargos, escolas/insígnias, Biblioteca, cronograma, registros e demais guildas. **Portas do Colégio permanece exclusiva do Arquimago**, conforme esclarecimento explícito, com as 68 passagens e políticas anteriores. O mesmo baú físico do Arquimago foi reposicionado na lateral da sala; conteúdos dos dois baús e dos antigos compartimentos preservados.

125 testes locais sem navegador passaram. Conferência da instalação compara fontes, cadastro da guilda e 18 inventários; não controla o Skyrim. A inspeção visual e os testes em jogo ficam com o dev. [ADR-0025](../../03-decisoes/ADR-0025-retirada-dos-quartos-e-preservacao-das-portas.md).

## Histórico de recuperação da entrada — R29

A primeira correção da lista de plugins não resolveu sozinha. O transporte também interrompia um lote de pacotes ao receber propriedade de ator fora do streaming; agora ignora esse pacote sem criar ator falso nem interromper os seguintes. A R29 retira callbacks antigos exclusivamente das Guildas, preservando os outros painéis. Após carga fria, **Guildas e Casas foram observados abertos no Skyrim privado**, e o cliente confirmou R29. Convites agora mostram **ID do jogador**; nesta instalação a identidade pública foi conferida igual ao identificador persistente, sem migrar as chaves.

A suíte passou em 150 testes; depois, 19 testes de interface com os quatro perfis e 108 testes da própria distribuição R29 também passaram. Ensaios nativos atuais aprovaram cargos, escolas, insígnias, receitas, cronograma, portas, dez quartos e baús coletivo/exclusivo. O dev voltou a relatar painel e porta sem abrir. O diagnóstico antigo de renderização que causava erro periódico de IDs estáticos foi retirado com o cliente fechado, backup e oito arquivos protegidos preservados. Abertura de painéis/portas e depósitos de itens aguardam os testes do próprio dev; não houve nova confirmação. A restrição de septins e toda a gestão de quartos dessa etapa foram retiradas na R30. **Não declarar todos os fluxos recuperados enquanto esses retestes estiverem pendentes.** [ADR-0023](../../03-decisoes/ADR-0023-recuperacao-de-entrada-e-callbacks-das-guildas.md).

## Onde está o código

Projeto local `Sistema de Guildas 2`, pacote CommonJS `sky-guilds` 1.2.0. Entrada recomendada: `bootstrap.cjs`; implementação em `src/`; presets `config/skymp-panel.example.json` e `config/skymp-full.example.json`. A URL de repositório do código ainda não foi informada/configurada. Preencher `repositorio` somente quando existir URL real. O preset básico não ativa sede/livros; a instalação privada usa configuração própria e adaptador nativo já existente.

Os pacotes de desenvolvedor R28 e R29 permanecem locais; somente Markdown é publicado neste acervo. Não se publicam código, ZIP, binários, backups ou dados de jogadores.

## Funcionalidades

| Área | Comportamento atual |
|---|---|
| Três guildas | Magos azul/Arquimago; Alquimistas verde musgo/Mestre Alquimista; Companions marrom escuro/Chefe Mercenário |
| Gestão | Staff nomeia líder; líder convida/remove, administra cargos e funções. Convite exige aceite; não há saída voluntária |
| Funções | Cinco professores canônicos e vários bibliotecários nos Magos; professores alquímicos diversos; instrutores e um Forjador Mestre nos Companions |
| Exclusividade | Professor/bibliotecário dos Magos não acumulam liderança, outros cargos ou outra função; escola pessoal permanece separada |
| Classes | Três permissões virtuais de filiação, com consulta no servidor; integração real de Classes deve conectar os requisitos |
| Biblioteca | Bancada para todos os membros; só bibliotecários veem classes/tomos mágicos, inclusive excluindo o Arquimago sem essa função |
| Fabricação | 5 papéis + 1 pedra da alma por tomo, 3 segundos por lote, progresso/animação, cancelamento e cobrança validada pelo servidor |
| Livros comuns | 5 papéis + 1 carvão; leitura/escrita no próprio livro, título e assinatura definitiva; cópia assinada só por bibliotecário, por 5 papéis + 2 septins |
| Escolas | Uma por membro, definida por professor/Arquimago; só Arquimago retira; insígnia Elemental Vision II protegida e revogada ao encerrar vínculo |
| Portas | Arquimago: Colégio, 68 passagens/86 referências; Mestre: Ghostshelf, 13 passagens/16 referências, mais ponte; controle exclusivo dos líderes |
| Pertences | Cada sede tem coletivo dos membros e baú físico da liderança atual; conteúdos permanecem ao trocar o líder |
| Cronograma | Escola, dia semanal/data e horário de Brasília; só Arquimago altera, membros consultam |
| Registros | Apenas líder; nomes/IDs, mudanças detalhadas e depósitos/retiradas confirmados do coletivo; 100 exibidos por guilda/5.000 retidos globalmente |

## Contratos e estado de integração

A versão completa exige journal SkySocial, extensão nativa de recibos, adaptador de morte das insígnias, autoridade Staff real, plugins/recursos e referências de mundo. O bootstrap recusa recursos ausentes antes de registrar/gravar. O perfil de painel básico não certifica a instalação completa. O SkyMP padrão da revisão auditada não contém o contrato adicional de recibos.

Modelos de painel são owner-only; ações autenticadas pelo ator/sessão e permissões revalidadas no servidor. Fabricação publica animação para vizinhos. Portas/nomes reaplicam após streaming sem reter handles nativos; estoque físico usa inventário/transporte SkyMP. Persistência exige JSON de Guildas e mundo/journal nativos consistentes.

Referência de API: SkyMP commit `2849e676fe008925384b26f34476e382a30bd877`, sem presumir compatibilidade universal ou versão mais recente. Preflight privado conferiu 115 plugins; checagem do host aprovou 151 referências e 104 tomos. Ensaio nativo com três bots confirmou estoque coletivo, permissões e logs de duas transferências. Testes simulados/nativos não substituem dois Skyrims humanos; ver matriz completa.

## Fora do módulo ativo

[Conjuração](../gameplay-core/conjuracao.md) continua independente. Quartos de alunos seguem retirados. Bancos, Casas, impostos, murais e seus operadores ficam fora do código de Guildas; sua inicialização está sendo conferida junto ao servidor, sem reinstalar seus sistemas.

## Próximo passo

O dev do servidor conecta os adaptadores reais de Staff/Classes/inventário/morte, confere mods e ordem nos clientes, executa o guia em homologação e o checklist com dois clientes. Só após isso liberar no oficial. O acervo documenta o escopo atual; não declara implantação oficial.

**13/12 — R61.1 instalada e retestada:** corrigida a DLL de vento, com backup e troca após fechamento do Skyrim autorizado pelo solicitante. Servidor permaneceu ativo. Build nativo aprovado em 25 verificações e 5.702.400 posições calculadas. No cliente real reconectado, 10 amostras/240 posições de ossos confirmaram costura central fixa, limite dianteiro e movimento das laterais. Texturas R5 foram aplicadas ao mastro e às bandeiras próximas. Sem crash observado no intervalo. Cliques da aba Rasgos no Skyrim continuam pendentes: ferramenta de Windows interrompida por entrada física/janela minimizada; não confundir com aprovação dos testes de navegador. Dois clientes e desempenho prolongado também pendentes.
