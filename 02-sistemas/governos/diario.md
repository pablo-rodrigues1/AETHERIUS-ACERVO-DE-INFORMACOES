---
titulo: Diário de Governos, Jarl e castelos
tipo: historico
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-27
tags: [aetherius]
relacionados: []
---

# Diário de Governos, Jarl e castelos

## 2026-12-27 — Bancos com cofre e Mural regional na v0.58.0 (Claude Opus 5.6)

- **Bancos:** o atendimento passa a ser um cofre no mundo, aberto com E. O servidor confere cofre, distância, estado e sessão. A regra de uma escolha por mandato continua ([ADR-0083](../../03-decisoes/ADR-0083-banco-por-mandato-r67.md)). O Rei instala o cofre à sua frente, sobre uma mesinha redonda, em área plana.
- **Markarth e Winterhold:** os pontos antigos mudam uma única vez, para a Casa do Tesouro e para o local escolhido pelo diretor. Contas, mandatos e histórico são preservados.
- **Mural:** visual próprio em cada uma das nove capitais. **Mudança de economia:** a taxa fixa de 5 Septins sai. Um anúncio de 1, 2, 3, 4, 5, 6 ou 7 dias custa 30, 55, 75, 95, 110, 125 ou 135 Septins. Avisos oficiais continuam gratuitos e anúncios antigos não são cobrados de novo.
- **Situação:** no servidor oficial desde a v0.58.0. Falta a staff conferir o cofre de Markarth e o Mural em jogo.

## 2026-12-26 — 113 brasões nos estandartes na v0.56.0 (Claude Opus 5.6)

- Brasões redesenhados e aprovados pelo diretor, com giro de 90° e inversão. Quem já tinha brasão mantém o seu.
- O prazo de cidadania para comprar propriedade pode ser configurado no servidor. O padrão continua sete dias.
- **Situação:** no servidor oficial desde a v0.56.0 (26/12/2026). Falta o teste da staff.

## 2026-12-24 — Lordes e nova tela de Casas na próxima versão (Claude Opus 5.6)

- **Feito:** entrega de Lordes auditada, corrigida e integrada. A aba Lordes · Staff aparece só para quem tem cargo de dono da Staff. São 70 locais, com nomes em português.
- **Decisão do diretor:** Casas Menores continuam podendo jurar a qualquer um dos nove reinos.
- **Interface:** Casas refeita no padrão visual de Classes e do Mensageiro. As regras e as permissões da tela não mudaram.
- **Pendente:** 73 desenhos do editor de estandartes estão sem arquivo. O diretor decide se recupera os originais ou esconde as opções.
- **Situação:** montado no servidor local. Sem teste em jogo e sem publicação.

## 2026-12-21 — Impacto previsto da candidata v0.54.3

Conferir saldos, prazos de empréstimos e previsão de pagamento da Guarda após reabrir Casas. As referências de tempo exibidas passam a usar o minuto em alguns campos. [Teste em jogo pendente, sem implantação](../gameplay-core/README.md#candidata-v0543).

## 2026-12-21 — Guarda segue o contrato de Governos no Servidor Local

- Decisão do dono do projeto: no servidor local, a Guarda segue as regras de Governos (Casas R67 e serviço da Guarda incorporado), e não as da entrega separada de Profissões. As próximas correções partem desse contrato.
- Prévia do painel com o renderizador instalado e um snapshot da ponte sobre uma cópia do estado. O snapshot mostra o posto com 5 septims a cada 15 minutos, a patrulha de Whiterun com três paradas pagas e o transporte de tributos bloqueado enquanto os tributos das Guildas estiverem desligados.
- Regra da patrulha: só começa na capital em que o Guarda serve. Fora dela, continua até ser concluída ou cancelada pelo Guarda. A correção, que libera Interromper e Encerrar turno fora da capital durante a patrulha, passou nos testes isolados e aguarda aplicação e teste no Skyrim. Montar guarda continua só dentro da capital.
- Em aberto: o painel ainda não foi confirmado no Skyrim.

## 2026-12-20 — Impacto a verificar na v0.54.0 (Codex)

- O fechamento da aba incorporada de Guildas mudou na interface compartilhada.
- Próximo passo — Verificar a troca entre Guildas e Casas no ambiente que tenha os dois painéis.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-20 — Reteste de Casas e Guarda no Servidor Local

Passaram 54 casos de Casas, 42 de Guarda e 10 de integração, bancos e estandartes. A interface instalada foi conferida em Chromium, assim como a ponte de consulta de Casas em isolamento. Dois testes antigos de carroça ainda esperam o contrato anterior de montagem. A suíte atual do transporte passou. A abertura da versão corrente no Skyrim, o turno, a patrulha e o transporte com jogadores permanecem em validação física.

## 2026-12-20 — Guarda, bancos e estandartes no Servidor Local

A aba Guarda do painel de Casas ganhou os controles de turno, posto, patrulha e transporte da versão salva. Rei e Mão acompanham o serviço. Guarda e Juramentado executam as ações conforme o vínculo que o servidor valida. O modo de teste do transporte ficou desativado na instalação local.

O cliente local passou a resolver pontos bancários pelo plugin da célula e pela tecla de ativação configurada. O servidor calcula o índice pleno de estandartes pela ordem e pelo cabeçalho dos plugins. Os testes isolados cobriram autenticação, permissões, seleção da agência, continuidade de contas e cofres e encaminhamento do posicionamento do mastro. A homologação física em Skyrim segue pendente. [Integração R67](integracao-skymp-r67.md)

## 2026-12-19 — Rota de Casas no Tab do Servidor Local

A seleção de Casas no Tab chegava ao servidor e retornava indisponibilidade. A camada privada passou a publicar a ponte autenticada da instância salva para a rota já registrada no Northstar. O teste isolado confirmou consulta da Casa de Whiterun e fechamento do painel. O servidor local reiniciou com a ponte ativa. A implantação pública da R67 segue o [guia de integração](integracao-skymp-r67.md).

## 2026-12-11 — Digitação no Banco corrigida e instalada

[Relato e evidências](correcao-digitacao-banco-2026-12-11.md). Restaurado foco/rascunho dos campos de conta e tesouro; consulta periódica Northstar deixa o formulário editável e mutações continuam protegidas. Três regressões reproduzidas, 14 testes aprovados e dois casos de digitação real em navegador com snapshots novos. Seis arquivos privados de apresentação aplicados com backup, jogo/servidor fechados, sem reinício ou alteração de saldos/contratos. Cadastro de Lorde solicitado preparado separadamente, preservando capital/tesouro anteriores. Validação da digitação no Skyrim fica com o dev após reabrir.


## 2026-12-11 — Correção da digitação no Banco iniciada

Pedido explícito de corrigir os campos de depósito pessoal e de tesouro no laboratório privado. Melekyy continua responsável por Governos, fase em teste; continuidade autorizada pelo pedido atual. A inspeção encontrou retorno antecipado da tela bancária sem restaurar foco e o módulo Northstar tornando o formulário inert durante consultas periódicas. Preparar correção de apresentação/foco, testes de atualização com campo ativo e atualização suportada com o Skyrim aberto, sem alterar regras/saldos. Testes em jogo permanecem com o dev.


<!-- R41-2026-12-05 -->
## 2026-12-05 — Casas R41 no laboratório reconstruído

Aplicadas regras de Lordes, nome cosmético, território comercial e coleta fiscal municipal. Novas decisões atualizam a coleta somente por Moeda para permitir líder/Mão/Moeda da própria cidade. [Especificação atual](../expansao-dos-paineis/regras-e-integracao-r41.md). 230 testes de Casas aprovados; UI/controle verificados no cliente. Sem alteração no servidor público; 3D e desenho/hover de mapa pendentes.

<!-- R40-2026-12-05 -->
## 2026-12-05 — Impacto visual R40

Tema compartilhado de painéis arredondados/pretos translúcidos e identidades limpas aplicado somente ao laboratório. Nenhuma fórmula de imposto, cronograma, cidadania, permissão de tesouro ou operação de imóvel foi alterada nesta revisão. [Especificação e limites](../expansao-dos-paineis/estandartes-e-tema-r40.md); integração física de bandeiras e público pendentes.

## Resumo

Histórico documental de Governos, Jarl e castelos, com a base de integração e o próximo passo.

## 2026-12-02 — Ambiente privado anterior removido e nova implantação solicitada

Remoção das instalações privadas confirmada; fontes e entregas preservados. ZIP completo de Reis/Lordes conferido com 462 aprovações e cinco pulos. O proprietário pediu em seguida novo laboratório, com Residências original e Comércios derivado com funcionários. [Registro e limites](encerramento-privado-e-entrega-2026-12-02.md).

## 2026-12-01 — IPTU R24 instalado e testado no privado (Melekyy / Codex)

- Residências original e PostgreSQL real conectados pelo lado de Casas, sem editar o upstream. Corrigida a conciliação da grafia de plugins na ponte privada.
- 196 testes de Casas, 31 testes PostgreSQL originais e 13 cenários nativos/SQL aprovados. No servidor principal, pagamento e gancho da porta confirmaram 500 septims ao Moeda fictício sem duplicação; cargos anteriores conferidos após o teste.
- Backup, 943 arquivos protegidos durante instalação e 39 fontes instaladas conferidas. Worker limpa erro após recuperar uma entrega.
- Primeiro ensaio reutilizou um slot já inválido e foi removido sem movimentar dinheiro; repetição com IDs reservados preservou os saves antigos. As 139 pendências anteriores continuam protegidas, sem restauração de inventário antigo.
- Breezehome é fixture com proprietário fictício; compra desativada, parcela do teste já recolhida. Cliente humano, dois jogadores e público pendentes. ZIPs anteriores não foram atualizados.
- [Validação e continuidade](iptu-privado-r24.md), [ADR-0048](../../03-decisoes/ADR-0048-iptu-privado-postgresql-e-moeda.md).

## 2026-12-01 — Início da homologação de IPTU no privado

- Solicitação do dev: conferir a coleta pelo Responsável da Moeda, instalar no privado e registrar os testes. Continuação do trabalho de Melekyy em Casas; sem alterar as fontes upstream de Residências.
- Diagnóstico inicial: o adaptador de Casas existe, mas Residências e PostgreSQL não estavam conectados no privado. Evidências anteriores eram de contrato com SQL simulado, não coleta real.
- Objetivo: testar pagamento, coleta presencial, entrega única ao inventário, revogação de autoridade e depósito separado no tesouro; instalar uma ponte privada isolada com backup.
- Fase continua em teste; nenhum aceite de jogo ou implantação pública é anunciado nesta entrada.

## 2026-12-01 — Casas R23, sucessão e entrega para continuidade (Melekyy / Codex)

- R23 instalada no privado, SkyPaineis R12 separado para o público; [entrega e hashes](entrega-casas-r23.md). Nenhuma instalação pública nem envio de código ao repositório Jarl.
- Regra do dev: banco fixo após primeira confirmação inclusive após troca de Rei; troca de Lorde libera uma realocação do mesmo baú, sem perda de itens. Renomear não libera; uma reserva com atendimento público/privado, não dois inventários.
- Consolidados: Casa 20, guarda 60; cidadania independente/sete dias; lealdade com 15 dias; taxa local Rei/Mão/Moeda; salários 30 minutos; Cyrodiil 24 horas e tesouro negativo amortizado por receitas; três tributos fixos. [Regras vigentes da candidata](README.md).
- 196 testes de Casas, 462 aprovações na distribuição e cinco pulos opcionais. Servidor nativo isolado e UI de produção: 12 perfis, 123 vistas, nomeações/revogações/saídas e sucessões. [Validação](validacao-paineis-2026-12-01.md).
- SDK Northstar aprovado; contrato Residências 0.5.3 aprovado com SQL simulado, store não modificado. Não há compra residencial externa real.
- O servidor privado iniciou os módulos, mas mantém erros anteriores de ator ausente. A tentativa do cliente Skyrim não concluiu a inicialização; configuração temporária removida, sem aceite visual ou dois humanos.
- Próximo: resolver cliente, testar em jogo e alinhar integrações públicas, incluindo gate ADM de crédito previsto no planejamento separado. [ADR-0047](../../03-decisoes/ADR-0047-casas-r23-bancos-e-sucessao.md).

## 2026-11-28, Melekyy assume Casas/Reis/Lords; regras novas faladas (kdu / Claude)

- **Origem:** call gravada de 27/11/2026 entre Melekyy e kdu. Registro de decisão, sem implementação nesta entrada.
- **Responsável:** Melekyy fica com o painel de Casas/Reis, banco do reino e Lords (continuação do registro de 25/11); os painéis de guilda passam ao kdu ([Guildas](../guildas/diario.md)).
- **Mudanças em relação ao registro de 25/11:**
  - membros da Casa: **40 → 20**; guarda segue 60 e é separada (membro não é guarda);
  - Mão do Rei, Juramentado e Responsável da Moeda são cargos únicos e incompatíveis entre si;
  - septim só no inventário ou no banco (nove bancos fixos, conta por jogador); sem baú de septim;
  - taxa diária sobre saldo bancário vai para o tesouro;
  - **IPTU a cada 15 dias**, recolhido pelo Responsável da Moeda (provisório, segundo o Melekyy);
  - aba Território apenas informativa (Lordes nomeados pelo ADM);
  - **painel do Lorde:** Mão do Lorde, sem guarda, 20 membros, baú público e baú do Lorde; o Responsável da Moeda do Lorde entrega o IPTU da vila ao Lorde;
  - **"Registrar cidadão"** no painel do Rei: ilimitado; após 7 dias o cidadão pode comprar construção no reino.
- **Dependência nova:** o Responsável da Moeda também inicia a missão semanal "Pagar sanções" (carroça escoltada até as sedes de guilda), descrita no diário de Guildas.
- **Próximo:** Melekyy conclui e testa o painel no privado.
- **Bloqueios:** nenhum documental.

## 2026-11-15, impacto do planejamento COMÉRCIO (koy / Codex)

- **Referência:** [empresas, profissões e imposto comercial](../expansao-dos-paineis/comercio-empresas-e-profissoes.md), aprovado pelo usuário após revisão e confirmação de publicação.
- **Impacto em Governos:** O modelo prevê Imposto de Comércio mensal definido pelo Rei da jurisdição e integração futura à arrecadação/tesouro oficiais. Significado de mês, cálculo, limites, vigência e inadimplência ainda serão definidos; não há cobrança implementada nesta publicação.
- **Próximo:** combinar os contratos e responsáveis antes da implementação; esta entrada registra uma dependência de planejamento.
- **Bloqueios:** nenhum para a referência documental; sem alteração da fase de implantação do sistema.

## 2026-11-14

Registrada a entrega **ADM1 / REIS1 / TABFIX1** no acervo. Governos municipais, nomeação de Reis, portas dos castelos e tesouro. A revisão instalada continua a confirmar pela equipe oficial.

Próximo passo: Validar no jogo as 28 passagens e a troca de autoridade do Rei.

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

### R40 — catálogo final, borda e Thalmors

73 símbolos de referência substituem os 33 autorais; 20 cores, ornamento nórdico comum e os quatro brasões de facções enviados. Bruxas usa a última runa. Thalmors é o 12º painel, com gestão genérica e permissões de liderança. Casas: 215 testes; Guildas: 213. Cliente privado confirmou Casas/controles e Thalmors. 100 imagens de prévia; parte física 3D e público permanecem pendentes. [Regras e evidências](../expansao-dos-paineis/estandartes-e-tema-r40.md).

## 2026-12-13 - Inicio da auditoria R64

R64 em desenvolvimento: recuperar abertura apos destrancar portas, revisar cor de dominio/ocupacao e acabamento de estandartes. [Escopo](../expansao-dos-paineis/auditoria-r64.md). Nao homologado em jogo.

## 2026-12-13 - Auditoria R64, resultados e bloqueio de instalacao

1275 testes aprovados; 12 ZIPs locais com CRC/hashes e guias separados. [Resultados e limites](../expansao-dos-paineis/auditoria-r64.md). Alteracoes prontas, nao instaladas com cliente aberto; fechamento solicitado, homologacao no jogo/dois humanos pendente. Doencas/ACS fora desta entrega. Nao anunciar todos os sistemas como prontos para producao.

## 2026-12-13 — Instalação privada da R64

Instalação solicitada pelo usuário e concluída com o cliente fechado e reinício do servidor privado. O servidor voltou a aceitar conexões. Os 18 arquivos instalados, 17 cópias de backup e seis arquivos protegidos passaram na conferência de hashes. Continua pendente a validação das interações dentro do Skyrim. [Evidências e escopo](../expansao-dos-paineis/auditoria-r64.md).

## 2026-12-14 — Correção R65 no privado

A R65 corrigiu o retorno da tecla E ao sair da Construção, a ativação perto de bancos e baús, a atualização das trancas e as cópias antigas da interface. O servidor reiniciou com os dez arquivos conferidos. [Diagnóstico, testes e limites](../expansao-dos-paineis/correcao-interacoes-r65.md).

## 2026-12-14 — Estandartes R66 no privado

A textura das opções Envelhecido e Campanha deixou de produzir pontos brancos em tecido escuro. A retirada do mastro de chão passou para cinco minutos. Foram aprovados 32 testes e conferidos os arquivos instalados após o reinício privado. [Escopo e evidências](../expansao-dos-paineis/sujeira-e-retirada-r66.md).

## 2026-12-14 — Auditoria de governos e serviços SkyMP R67

Melekyy segue como responsável pelo sistema em teste. A rodada cobre as nove capitais, as cidades e vilas cadastradas, bancos, murais conectados e estandartes de chão e de costas. A nova regra permitirá ao Rei fixar o ponto bancário uma vez por mandato. A sucessão libera uma nova escolha e conserva o ponto ativo até a confirmação. Alterações passarão por validação isolada antes da implantação.

## 2026-12-14 — Instalação e entrega integrada R67

Bancos passaram a permitir uma fixação por mandato do Rei. Corrigida a corrida de salvamento do brasão. Foram validados 9 capitais, 34 cidades menores, nove agências e nove murais. 388 testes de origem e 54 portáteis aprovados. A revisão está ativa no privado. Pacote integrado com estandartes, manifesto e guia entregue separadamente, ainda em homologação para o público. [Resultados](validacao-r67.md) · [Integração](integracao-skymp-r67.md).
