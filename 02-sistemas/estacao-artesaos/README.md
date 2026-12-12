---
titulo: Estação de Trabalho dos Artesãos (Artífice, Cozinheiro, Alfaiate, Curtidor)
tipo: sistema
status: rascunho
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1]
repositorio: "local: C:\\Code\\Aetherius - Projects\\Professions_Workstation (sem repositório; integração pelo servidor local)"
depende_de: [../profissoes/README.md, ../northstar/README.md]
atualizado: 2026-12-12
tags: [profissoes, artesanato, artifice, cozinheiro, alfaiate, skse, minigame, catalogo]
relacionados: [catalogos/README.md, catalogos/insumos.md, ../../03-decisoes/ADR-0070-hud-passo-a-passo-e-sala-fixa.md, ../../03-decisoes/ADR-0069-regras-de-design-bancadas-v3.md, entrega-v3-seguranca-e-teste.md, ../../03-decisoes/ADR-0066-defesa-bancadas.md, ../../03-decisoes/ADR-0065-meta-xp-profissoes.md,../../03-decisoes/ADR-0059-rebase-ferreiro-gpl.md, ../../03-decisoes/ADR-0060-politica-falha-artesaos.md, ../../03-decisoes/ADR-0061-replay-sim-registro-profissoes.md, ../../03-decisoes/ADR-0062-plugin-esl-profissoes.md, ../../03-decisoes/ADR-0063-materiais-jogo-bancadas.md, ../../03-decisoes/ADR-0064-medidores-faixa-ideal.md, diario.md, bancada-artifice.md, catalogo-artifice.md, ../../03-decisoes/ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md, ../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md, ../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md, ../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md]
---

# Estação de Trabalho dos Artesãos

## Resumo
> **11/12/2026:** a entrega V3 de 07/12 foi reprovada em teste (peças fora do lugar e fluxos confusos). A redistribuição está suspensa até corrigir os achados altos de duas auditorias. Regras e plano estão no [ADR-0069](../../03-decisoes/ADR-0069-regras-de-design-bancadas-v3.md) e no [diário](diario.md). Em 12/12 o [ADR-0070](../../03-decisoes/ADR-0070-hud-passo-a-passo-e-sala-fixa.md) definiu o HUD com passo a passo e as salas fixas conforme os desenhos do dev.

Quatro bancadas 3D nativas V3 atendem Artífice, Cozinheiro, Alfaiate e Curtidor com DLL e sim compartilhados. O menu nativo escolhe a receita e o servidor valida e reproduz ações antes de liquidar insumos, resultado e XP. O pacote passou por testes offline; aceite em Skyrim conectado permanece pendente.

A base visual foi rebaseada no AetheriusForja, derivado do Hearthbrew e GPL-3.0, preservando a autoridade do servidor. Medidores com faixa ideal e avisos são permanentes; o passo a passo é opção de teste.

## Onde está o código
- Desenvolvimento local: `C:\Code\Aetherius - Projects\Professions_Workstation` (`RETOMADA.md`, `PLANO_V3_PRONTO_PARA_INTEGRAR.md`, `artifice/`, `docs/revisoes/`). Testes e integração pelo servidor local do projeto (`Servidor_Local/`), por camada local que não altera os clones oficiais.
- Entrega autossuficiente: `ENTREGA/ESTACOES_V3_07-12-2026/`, com guia de integração, patches, binários, fontes e roteiro. Ver [entrega, segurança e teste](entrega-v3-seguranca-e-teste.md).

## Escopo
- Inclui: menu nativo de escolha de receita, bancada 3D por profissão, minigames, contrato cliente↔servidor, revisão dos catálogos de Artífice/Cozinheiro/Alfaiate/Curtidor, objetos novos (moldes, Animarium).
- Não inclui: coleta, Ferreiro, refino, encantamento; governador da carreira (continua no sistema [Profissões](../profissoes/README.md)).

## Funcionamento e arquitetura
1. Na estação compatível, o menu nativo filtra por profissão e grau; a seleção autorizada abre a bancada sem fabricar pela rota vanilla. O servidor revalida receita, estação, elegibilidade e insumos.
2. O cliente envia ações versionadas; o servidor reproduz o sim em WASM, avalia estado e eventos e decide qualidade, consumo, item e XP. O veto protege as saídas contra craft nativo também fora da sessão.
3. A V3 compartilha DLL, renderer, sim, transporte e slot de cena. PRF1 identifica drivers; faixas de Cozinheiro, Alfaiate e Curtidor começam em 1000, 1100 e 1200. Artífice preserva ART1.
4. Mão queimada ou produto errado/incompleto são falhas terminais de processo; outros desvios podem reduzir qualidade ou ser corrigidos. Cancelamento após compromisso tem cobrança própria. Medidores exibem faixas ideais e avisos; roteiro pode ser habilitado no INI de teste.
5. A conclusão autoritativa usa card e produto giratório. Alt+Tab suspende entrada e recupera o relógio conforme prazo. Validar foco, débito e Frame Generation em jogo.

## Pacote e profissões
| Profissão | Fluxos e situação |
|---|---|
| Artífice | Forja, joias, costura e Animarium; propostas de graus superiores ainda exigem confirmação. |
| Cozinheiro | Panela, forno, grelha, preparo, fermentador e refinador. São 35 bebidas aprovadas em TESTE, incluindo Água e Leite, sem recipientes como custo; Energizing Drink permanece desabilitada. |
| Alfaiate | Fiação/tecelagem, tingimento, corte/costura e acabamento. |
| Curtidor | Curtume, costura, forja e montagem; receitas sem insumos mapeados continuam indisponíveis. |

O pacote final de 223 arquivos foi instalado no perfil local do MO2; o plugin compartilhado AETHERIUS - PROFISSOES.esp com flag ESL e Água 000800 está ativo no perfil e na ordem de TESTE. O smoke resolve o registro, mas ainda é preciso iniciar cliente e servidor com a mesma ordem e testar em jogo.

A entrega prevê o mod Update Visual - Comidas e JK Understone Keep, independente da lógica e do ESL das profissões. Seu ESP ocupa slot; a instrução da entrega é deixar mod e plugin por último. A cópia local em `ESTACAO_DE_TRABALHO_ARTESAOS/ENTREGA/` foi conferida por SHA-256 nos 453 arquivos. A ordem em jogo e as permissões para distribuição pública seguem pendentes.

## Entrega e defesa

A entrega V3 inclui os três mods, servidor, fontes e seed portátil de 147 materiais. Integração em cópia limpa iniciou as quatro bancadas com addon recompilado e testes aprovados; aceite em jogo permanece pendente. Os controles contra craft sem bancada e seus limites estão no [ADR-0066](../../03-decisoes/ADR-0066-defesa-bancadas.md). O TESTE foi reiniciado com o addon novo conforme o registro local; mutadores externos, dois clientes e recuperação de banco ainda exigem validação.

## Catálogos e progressão

Os catálogos detalhados de cada profissão e grau estão no [índice de catálogos](catalogos/README.md). Eles trazem insumos, FormIDs, alternativas, rendimento, fluxo da bancada e motivo dos bloqueios, para Artífice, Cozinheiro, Alfaiate, Curtidor e Ferreiro: são 4.278 receitas, das quais 3.874 estão habilitadas. As dez receitas do Ferreiro que ainda não têm custo ficam bloqueadas até a definição dos insumos (B1). O catálogo descreve os dados; quem valida a intenção, a receita, a estação, o grau e o inventário, e decide resultado, consumo, qualidade e XP, é o servidor. O texto abaixo é histórico da auditoria anterior.

A auditoria inicial encontrou entradas sem estação ou insumo e ciclos; após correções, o smoke aceitou 2.427 receitas habilitadas, resolveu 2.417 e não encontrou issues nem ciclos no grafo examinado. As dez coroas restantes dependem de plugin opcional ausente. Foram corrigidas conversões, ferramentas, insumos, margens nominais, coleta e fundição no TESTE; os patches para o oficial estão em ESTACAO_DE_TRABALHO_ARTESAOS/docs/patches_oficial_profissoes/ e ainda não equivalem à implantação oficial. A obtenção efetiva de insumos, preços e bônus requer teste em jogo.

O perfil de XP de TESTE visa aproximadamente 60 dias corridos até Mestre em ritmo máximo sustentável. O modelo e a revisão projetam 59,28–62,58 dias com atividade, sucesso e abastecimento contínuos; não é previsão para jogador típico. Veja [ADR-0065](../../03-decisoes/ADR-0065-meta-xp-profissoes.md) para parâmetros e pré-requisitos de implantação.

## Dependências
| Depende de | Por quê |
|---|---|
| [Profissões](../profissoes/README.md) | governador, catálogos, oficinas, journal/recibos do servidor |
| [Northstar](../northstar/README.md) | menu nativo de criação (ADR-0039) |

## Decisões relacionadas
O histórico está nos [ADRs 0039](../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md), [0044](../../03-decisoes/ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md) e [0045](../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md). Os ADRs 0059–0064 vinculados no cabeçalho registram as decisões posteriores e prevalecem nos pontos alterados.

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Catálogo do Artífice: Adepto, Especialista e Mestre.
- Servidor precisa aceitar **grupo de itens alternativos** num insumo (garrafa do Animarium).
- Faster HDT-SMP (física do Nirn Necessities): verificar compatibilidade com o cliente SkyrimPlatform e custo de performance.
- Aceite conectado das quatro bancadas, foco/Alt+Tab, veto, saldo e XP; confirmar convivência com Ferreiro, Hearthbrew e Frame Generation.
- Testar as 35 bebidas, Água e Leite no cliente e servidor reiniciados; ativar o mod visual e seu plugin por último e validar o resultado em jogo.
