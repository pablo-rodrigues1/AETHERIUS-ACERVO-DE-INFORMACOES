---
titulo: Diário de Expansão dos painéis
tipo: historico
status: ativo
responsaveis: [koy]
atualizado: 2026-12-21
tags: [aetherius]
relacionados: []
---

# Diário de Expansão dos painéis

## 2026-12-21 — Impacto previsto da candidata v0.54.3

Conferir o mapa ao mudar uma zona e ao reconectar. Verificar se a interface de Casas recupera o foco e se a textura original permanece quando falta a base de pintura. [Teste em jogo pendente, sem implantação](../gameplay-core/README.md#candidata-v0543).

## 2026-12-20 — Impacto a verificar na v0.54.0 (Codex)

- Ajustes de foco e fechamento na interface compartilhada podem afetar a navegação entre abas.
- Próximo passo — Testar saída da aba de Guildas e abertura de outro painel sem captura indevida do teclado.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-20 — Integração local de Comércios

O painel Propriedades reúne os controles de comércios e residências. A operação de estoque de funcionário foi conferida no navegador com dados de teste. A oferta presencial exige a entrada que abriu o painel e uma sessão autenticada vigente. [Registro de Propriedades](../residencias/diario.md)

<!-- R42-2026-12-05 -->
## 2026-12-05 — Correção do caminho real R42

Auditoria após reclamação do solicitante confirmou que a view isolada não recebia o patch do documento pai. Corrigidos catálogo no contexto CEF, manifesto e carregamento interno, com editor/nome/brasões demonstrados no cliente real. [Evidência e escopo](correcao-janela-isolada-r42.md). Casas: 234 testes. O trabalho continua na parte física e no mapa; não declarar tudo concluído.

<!-- R41-2026-12-05 -->
## 2026-12-05 — R41, jurisdição e entrega documentada

Concluídas/aplicadas no laboratório as nove escolhas de lealdade, nome visual alterável uma vez, listagem comercial autoritativa por cidade e coleta por líder/Mão/Responsável da Moeda com bloqueio de outras cidades. Criados contratos de costas de 30 minutos, retirada do chão por E de dez segundos e zona local colorida. Casas 230, Guildas 213, Construção 136 testes aprovados; cliente confirmou painel/controles e inventário preservado. [Regras e limites](regras-e-integracao-r41.md), [guia público](replicacao-publica-r41.md) e [ADR-0057](../../03-decisoes/ADR-0057-jurisdicao-e-estandartes-r41.md). Física 3D e desenho/hover nativo ainda pendentes; não são anunciados como concluídos.

<!-- R40-2026-12-05 -->
## 2026-12-05 — R40 visual e estandartes

Solicitante confirmou líder/Mão como editores. Implementados catálogo com mais de 20 escolhas por fator, 33 brasões autorais, nove símbolos de Hold vetoriais segundo a referência fornecida, padrão preto das Menores, tema compartilhado e entrega à Construção existente. Casas: 213 testes, navegador em quatro larguras e cliente com CSS/revisão 40 confirmados; inventário/cadastros/saldos preservados. Contrato de rede e posicionamento implementado/testado, mas capacidade 3D permanece falsa sem renderizador/NIF/XML homologados. Galeria de 99 imagens distingue telas, diagramas e dois conceitos 3D. [Especificação](estandartes-e-tema-r40.md) e [guia público](replicacao-publica-r40.md). Apenas documentação publicada; sem implantação pública.

<!-- R39-2026-12-05 -->
## 2026-12-05 — Identidade, portas e Sacramento R39

Rei, Lorde, Banco, Propriedades, Compra e Construção receberam símbolos próprios sobre a base Northstar, preservando funções. Trancar/Destrancar explicita o acesso público anterior de imóveis. Ensaio fiscal preparou IPTU de 100 pago por dono fictício para coleta manual pelo Responsável da Moeda, sem coleta automática ou regra pública nova. [R39 e limites](../guildas/ritual-bilhetes-e-estandartes-r39.md), [replicação pública](../guildas/replicacao-publica-r39.md). Casas: 204 testes aprovados; aceite humano e público pendentes.

## 2026-12-05 — Propriedades e oferta R36 concluídas no laboratório

TAB/Propriedades reúne residência e comércio com uma vaga independente para cada. Controladores preservados, consultas serializadas, confirmação protegida e visual Northstar de Rei/Lorde/Banco/compra. Casa de Addvar ofertada por 3.000; teste de botões de produção com backend nativo/SQL confirmou cobrança única, cancelamento e cidadania. 204 testes de Casas e verificações visuais passaram. Cliente fechado, público pendente. [Detalhes](propriedades-unificadas-r36.md).


## 2026-12-04 — Propriedades unificado e nova aparência privada em execução

Solicitado um imóvel residencial e um comercial por jogador (limites já independentes no servidor), Comércio também dentro de TAB/Propriedades, aparência própria para Propriedades/compra, Rei/Lorde/Banco e facções, mantendo funções. Pedido de casa de teste à venda por 3.000 septins foi esclarecido como a residência mais próxima ao banco de Solitude; identificação pelo catálogo e validação em andamento. Não alterar o planejamento comercial oficial de koy nem fontes de Mirak; somente os adaptadores e temas privados. Testes e implantação ainda não concluídos.

## Resumo

Histórico documental de Expansão dos painéis, com a base de integração e o próximo passo.

## 2026-11-15, portas do Colégio instaladas no privado (Melekyy / Codex)

- **Registro:** Guildas R22 permite ao líder/professores trancar as passagens do Colégio nos dois sentidos para todos, inclusive o operador; catálogo privado e prova nativa isolada conferidos. Professor e bibliotecário não acumulam funções. Travessia humana e oficial pendentes.
- **Impacto:** é uma política específica dos Magos. A proposta de portões municipais conserva sua regra própria de saída e não foi implementada ou modificada nesta entrega. Portas de castelos, Classes e contrato de filiação Companion no ritual continuam intactos.
- **Próximo:** validar cada catálogo e autoridade no sistema responsável, sem presumir que o controle do Colégio substitui os portões municipais ou dos castelos.

## 2026-11-15, escolas e insígnias da Guilda dos Magos (Melekyy / Codex)

- **Registro:** painel R21 dos Magos restringe bancada a bibliotecários e oferece escolha de membro/escola a líder e professores. Insígnias vinculadas e proteção na morte foram ativadas no privado; o servidor confirmou a entrega e persistência de uma unidade no personagem de teste. Homologação oficial continua pendente.
- **Impacto:** escola e insígnia não substituem a prova de classe/profissão exigida pelo ritual. A filiação Companion e os contratos do ritual continuam intactos.
- **Próximo:** manter as validações autoritativas planejadas e a separação entre teste privado e oficial.

## 2026-11-15, permanência e remoção de membros de Guildas (Melekyy / Codex)

- **Registro:** o dev confirmou que não existe saída voluntária; o líder remove o membro e a ação é registrada.
- **Impacto:** a filiação Companion continua vindo do cadastro autoritativo de Guildas. A regra não conecta o ritual nem permite usar seu histórico como prova de filiação atual.
- **Próximo:** manter a revalidação da participação prevista no planejamento.

## 2026-11-15, impacto dos registros R20 de Guildas (Melekyy / Codex)

- **Registro:** [Guildas R20](../guildas/diario.md) detalha o histórico administrativo com nomes, IDs e mudanças preservados no momento da ação.
- **Impacto:** não altera filiação Companion, permissões ou o contrato de participação do ritual de coleta. O histórico de Guildas não substitui a validação autoritativa do ritual.
- **Próximo:** preservar os contratos planejados e seguir a integração própria do ritual.

## 2026-11-15, impacto da Biblioteca R19 de Guildas (Melekyy / Codex)

- **Registro:** [Guildas R19](../guildas/diario.md) permite vários bibliotecários, fabricação com duração e tradução da Biblioteca no painel privado.
- **Impacto:** nenhum contrato de filiação ou participação Companion do ritual foi alterado. Integrantes fictícios são exclusivos do teste privado.
- **Próximo:** manter a validação real de vínculo na integração do ritual. Requisitos e homologação continuam pendentes.

## 2026-11-15, impacto do refinamento visual de Guildas (Melekyy / Codex)

- **Registro:** [Guildas R18](../guildas/diario.md) recebeu acabamento visual inspirado em Grupo e Reis, sem alterar o código desses sistemas.
- **Impacto:** nenhum contrato de filiação, classe, jurisdição ou participação do ritual de coleta foi modificado.
- **Próximo:** preservar a validação autoritativa prevista no planejamento do ritual.
- **Bloqueios:** requisitos e integração do ritual continuam pendentes.

## 2026-11-15, continuidade da navegação de Guildas (Melekyy / Codex)

- **Registro:** Biblioteca R17 organiza a consulta primeiro por classe e depois por tomo; [ADR-0007](../../03-decisoes/ADR-0007-biblioteca-primeiro-a-classe.md).
- **Impacto:** nenhum contrato de elegibilidade, classe ou clã do ritual de coleta mudou; a escolha na interface não é prova de participação.
- **Próximo:** manter a validação autoritativa prevista no planejamento do ritual.
- **Bloqueios:** requisitos e integração do ritual continuam pendentes.

## 2026-11-15, impacto da Biblioteca de Guildas (Melekyy / Codex)

- **Registro:** Guildas atualizou a Biblioteca dos Magos no privado para indicar classes, categorias e efeitos dos tomos; ver [diário de Guildas](../guildas/diario.md) e [ADR-0006](../../03-decisoes/ADR-0006-biblioteca-e-indicacoes-de-magias.md).
- **Impacto no dependente:** nenhum contrato do ritual de coleta foi alterado. Os textos da Biblioteca não comprovam classe nem filiação ao clã Companion; a participação no ritual continua exigindo a validação autoritativa planejada.
- **Próximo:** manter a integração do ritual separada desta apresentação de catálogo.
- **Bloqueios:** permanecem as definições e integrações já registradas para o ritual.

## 2026-11-15, COMÉRCIO aprovado para documentação (koy / Codex)

- **Autorização:** o usuário revisou o texto, pediu trocar o nome do sistema de referência de Casas para Residência e confirmou expressamente a publicação no Acervo.
- **Feito:** publicado o [texto completo aprovado](comercio-empresas-e-profissoes.md), com aquisição, empresas, contratação de profissionais, salários negociados e Imposto de Comércio mensal definido pelo Rei. Incluídas consequências possíveis para sindicatos, Casas Maiores/Menores, concorrência, abastecimento e política fiscal.
- **Decisão:** [ADR-0005](../../03-decisoes/ADR-0005-comercio-empresas-e-profissoes.md); pontos indefinidos preservados como pendências. koy consta como responsável pelo planejamento; implementação e responsáveis técnicos ainda a definir.
- **Dependentes:** vinculados cadastro, hospedagem, Residência, Governos e profissões/GameplayCore; impacto documental registrado nos diários pertinentes. Guias, índices, quadros e changelog atualizados.
- **Validação:** arquivos Markdown, links internos e preservação do texto aprovado; sem alteração de código ou implantação. Publicação pela conexão GitHub com releitura da main e condição pelo SHA atual, pois o git local não dispõe de acesso de rede nesta sessão.
- **Próximo:** definir aquisição/arrendamento, preços/limites, calendário do mês, cálculo e vigência do imposto, salários, vínculos, acessos e inadimplência antes da implementação.
- **Bloqueios:** nenhum para documentação; requisitos operacionais continuam pendentes.

## 2026-11-14

Registrada a especificação **revisão 3 de 13/11** no acervo. Cinco projetos para bancos, comércios, quartos, portões e ritual de coleta. A revisão instalada continua a confirmar pela equipe oficial.

Próximo passo: Definir as políticas de crédito e aluguel e os parâmetros do ritual.

[Documentação do sistema](README.md)

## 2026-12-02 — Reconstrução privada e Comércios (Melekyy / Codex)

- Autorizada pelo usuário a nova instalação privada após a remoção anterior. Original Steam/Aetherius preservado.
- Comércios usará como base Residências 0.5.3 de Mirak (eksmurf), em cópia independente, com funcionários. Planejamento de koy/ADR-0005 preservado.
- Iniciada recuperação dos módulos disponíveis. Loja e Painel ADM retornam acesso indisponível; não há comprovação de restauração integral ou de teste humano nesta etapa.
- Regras comerciais ainda indefinidas não herdarão automaticamente o IPTU residencial.

## 2026-12-02 — Laboratório reconstruído e Comércios inicial (Melekyy / Codex)

- Novo servidor isolado iniciado com Casas/Bancos, Residências e Comércios; morte, social, roubo, bolsa, murais, Tendas, Guildas, transformações e sincronização carregados no primeiro boot completo. Isso não altera o servidor público.
- Comércios deriva de Residências 0.5.3 de Mirak/eksmurf, com cinco funcionários e acesso individual ao estoque. Imposto/salário automático desativados por confirmação do usuário. Sete testes comerciais e 31 testes SQL residenciais aprovados; fonte residencial intacta.
- Preparadas Casa de Solitude, Casa Menor de Dragon Bridge, Breezehome e Bannered Mare como cadastros independentes.
- Criado inicializador privado. Cliente abriu a tela de carregamento, mas caiu em AnimatedInteractions.dll; componente opcional desativado apenas no privado, nova abertura em andamento. Não declarar homologação em jogo ou com dois jogadores.
- Loja e Painel ADM indisponíveis nos repositórios consultados. GameplayCore consultado; sua implantação completa depende dos contratos nativos do fork oficial, não comprovados neste laboratório.
- Detalhes: [Comércios privado](../expansao-dos-paineis/comercios-privado-2026-12-02.md).


## 2026-12-03 — Comércios privado 0.3.0 e apresentação Northstar

Paridade comercial com IPTU/15 dias, revenda e inadimplência residencial; cinco funcionários e estoque individual. Sete dias de cidadania na capital exigidos nas três modalidades de compra. Seletor servidor Residência/Comércio pronto para o ADM externo, ainda sem conexão. Novos visuais dos cinco painéis instalados no privado, sem alterar core. Testes isolados aprovados; cliente humano/público pendentes. [Estado atual e evidências](comercios-privado-2026-12-02.md). Planejamento oficial de koy preservado.


## 2026-12-03 — correção da paleta e boot isento

Paleta verde retirada em favor de Norden branco/preto/cinza, modelo mantido. Boot comercial agora aceita isenção com data legada sem inventar IPTU; prazo configurado antigo continua bloqueado. Onze testes SQL passaram. [Guildas e reteste privado](../guildas/privado-h1-norden-2026-12-03.md).

### R40 — catálogo final, borda e Thalmors

73 símbolos de referência substituem os 33 autorais; 20 cores, ornamento nórdico comum e os quatro brasões de facções enviados. Bruxas usa a última runa. Thalmors é o 12º painel, com gestão genérica e permissões de liderança. Casas: 215 testes; Guildas: 213. Cliente privado confirmou Casas/controles e Thalmors. 100 imagens de prévia; parte física 3D e público permanecem pendentes. [Regras e evidências](../expansao-dos-paineis/estandartes-e-tema-r40.md).

## 2026-12-13 — Retomada dos estandartes privados

**13/12 — estandartes R61 em preparação:** retomada autorizada do trabalho privado de Casas/Guildas: tecido tramado, correção da interseção com o mastro e rasgos opcionais apenas no mastro de chão. Base instalada tem correções posteriores às fontes; serão preservadas. Skyrim aberto, sem instalação/reinício nesta etapa; aceite em jogo e dois clientes pendentes.

Responsabilidades mantidas: koy no planejamento da expansão; Melekyy e kdu no laboratório. Solicitante confirmou a continuação após recuperação do contexto. Guildas mantém bandeiras inteiras; costas sem envelhecimento. Sem mudanças fiscais, de inventário ou permissões.

## 2026-12-13 — R61 privada: tecido e mastro

**13/12 — R61 instalada no privado:** tecido tramado, relevo nas bandeiras de chão/cidade e cinco escolhas de rasgos só para mastros. Guildas inteiras e costas preservadas. 47 testes de Casas, 20 de UI de Guildas e conferência estrutural do NIF aprovados; 20 arquivos instalados com backup e hashes, servidor reiniciado com autorização. Vento no Skyrim, desempenho e dois clientes reais ainda pendentes. [Detalhes](tecido-e-mastro-r61.md).

Preservadas as correções recentes de portas, filtro de mundo/célula e ordem dos plugins. Nenhuma alteração fiscal, de inventário, cargos ou sedes. O colisor e os mapas de relevo foram verificados fora do jogo; instalação não equivale a aceite visual. [Decisão](../../03-decisoes/ADR-0074-tecido-e-rasgos-dos-estandartes.md).

**13/12 — reteste real R61:** Skyrim abriu e conectou o personagem principal. O cliente aplicou as texturas R5 ao mastro e às bandeiras urbanas. A leitura dos ossos em movimento identificou que a DLL procedural `AetheriusStandardWind` desloca também a coluna central, embora o XML a marque como fixa. O código nativo confirma escrita direta das posições, fora da resolução de colisão FSMP. A R61 não fica homologada para interseção: preparar correção na DLL para fixar a costura central e limitar o pano ao semiplano dianteiro do mastro. Instalação da DLL exige jogo fechado; não substituir arquivo em uso. Teste da aba Rasgos no CEF real ainda em andamento.

**13/12 — R61.1 instalada e retestada:** corrigida a DLL de vento, com backup e troca após fechamento do Skyrim autorizado pelo solicitante. Servidor permaneceu ativo. Build nativo aprovado em 25 verificações e 5.702.400 posições calculadas. No cliente real reconectado, 10 amostras/240 posições de ossos confirmaram costura central fixa, limite dianteiro e movimento das laterais. Texturas R5 foram aplicadas ao mastro e às bandeiras próximas. Sem crash observado no intervalo. Cliques da aba Rasgos no Skyrim continuam pendentes: ferramenta de Windows interrompida por entrada física/janela minimizada; não confundir com aprovação dos testes de navegador. Dois clientes e desempenho prolongado também pendentes.

**13/12 — R62 em preparação:** solicitante pediu o acabamento dos mastros nos estandartes das costas e relatou varão oco/estranho. Conferir orientação das faces e fechamento de mastro/travessa nos NIF reais. Unificar trama, desgaste e relevo do tecido nas costas; esta nova orientação substitui a exceção anterior de costas sem envelhecimento. Rasgos continuam limitados ao mastro de chão, pois não houve pedido específico para perfurar o acessório. Preservar dimensões, fixação e física do acessório, correção de vento R61.1, portas e ordem de plugins. Skyrim aberto; preparar e testar em pasta separada antes da instalação fria.

**13/12 — R62 instalada no privado:** textura das costas recebe trama, desgaste e relevo dos mastros; corrigidas faces invertidas e pontas abertas dos varões. 36 testes e verificações dos NIF aprovados. Cinco arquivos instalados com backup e hashes; seis arquivos protegidos preservados, incluindo vento R61.1 e física. Servidor reiniciado com autorização; aparência no Skyrim após reabrir e dois clientes ainda pendentes.

**13/12 — diagnóstico de inicialização privada:** solicitante informou bloqueio no logo após abrir a R62. O processo chegou a conectar ao servidor, sem comprovar cenário ou controles disponíveis. Log do Skyrim Platform registra `Cannot find module skyrimPlatform`; origem localizada no auxiliar antigo `zz-private-guilds-observer-r43.js`. Outro auxiliar, `zy-private-browser-fix.js`, ainda tenta executar plano de instalação antigo e recusa o bundle atual. Preparar retirada reversível desses dois arquivos da carga automática, com cliente fechado e hashes dos sistemas preservados. Não afirmar que esta limpeza resolve o bloqueio sem novo reteste real. Servidor permanece ativo; sem mudanças de inventário ou estado de jogador.

## 2026-12-13 - Inicio da auditoria R64

Auditoria R64 iniciada a pedido do solicitante: portas, dominio real/ocupacao por mastro, textura/sujeira e Construcao inspirada no video. [Escopo e limites](auditoria-r64.md). Em desenvolvimento; sem instalacao com o cliente aberto.

## 2026-12-13 - Auditoria R64, resultados e bloqueio de instalacao

1275 testes aprovados; 12 ZIPs locais com CRC/hashes e guias separados. [Resultados e limites](../expansao-dos-paineis/auditoria-r64.md). Alteracoes prontas, nao instaladas com cliente aberto; fechamento solicitado, homologacao no jogo/dois humanos pendente. Doencas/ACS fora desta entrega. Nao anunciar todos os sistemas como prontos para producao.

## 2026-12-13 — Instalação privada da R64

Instalação solicitada pelo usuário e concluída com o cliente fechado e reinício do servidor privado. O servidor voltou a aceitar conexões. Os 18 arquivos instalados, 17 cópias de backup e seis arquivos protegidos passaram na conferência de hashes. Continua pendente a validação das interações dentro do Skyrim. [Evidências e escopo](../expansao-dos-paineis/auditoria-r64.md).

## 2026-12-14 — Correção R65 no privado

A R65 corrigiu o retorno da tecla E ao sair da Construção, a ativação perto de bancos e baús, a atualização das trancas e as cópias antigas da interface. O servidor reiniciou com os dez arquivos conferidos. [Diagnóstico, testes e limites](../expansao-dos-paineis/correcao-interacoes-r65.md).

## 2026-12-14 — Estandartes R66 no privado

A textura das opções Envelhecido e Campanha deixou de produzir pontos brancos em tecido escuro. A retirada do mastro de chão passou para cinco minutos. Foram aprovados 32 testes e conferidos os arquivos instalados após o reinício privado. [Escopo e evidências](../expansao-dos-paineis/sujeira-e-retirada-r66.md).
