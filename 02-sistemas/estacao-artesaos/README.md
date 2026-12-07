---
titulo: Estação de Trabalho dos Artesãos (Artífice, Cozinheiro, Alfaiate, Curtidor)
tipo: sistema
status: rascunho
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1]
repositorio: "local: C:\\Code\\Aetherius - New Systems\\ESTACAO_DE_TRABALHO_ARTESAOS (sem repositório; entrega em pasta autossuficiente)"
depende_de: [../profissoes/README.md, ../northstar/README.md]
atualizado: 2026-12-07
tags: [profissoes, artesanato, artifice, cozinheiro, alfaiate, skse, minigame, catalogo]
relacionados: [../../03-decisoes/ADR-0059-rebase-ferreiro-gpl.md, ../../03-decisoes/ADR-0060-politica-falha-artesaos.md, ../../03-decisoes/ADR-0061-replay-sim-registro-profissoes.md, ../../03-decisoes/ADR-0062-plugin-esl-profissoes.md, ../../03-decisoes/ADR-0063-materiais-jogo-bancadas.md, ../../03-decisoes/ADR-0064-medidores-faixa-ideal.md, diario.md, bancada-artifice.md, catalogo-artifice.md, ../../03-decisoes/ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md, ../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md, ../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md, ../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md]
---

# Estação de Trabalho dos Artesãos

## Resumo
Quatro bancadas 3D nativas V3 atendem Artífice, Cozinheiro, Alfaiate e Curtidor com DLL e sim compartilhados. O menu nativo escolhe a receita e o servidor valida e reproduz ações antes de liquidar insumos, resultado e XP. O pacote passou por testes offline; aceite em Skyrim conectado permanece pendente.

A base visual foi rebaseada no AetheriusForja, derivado do Hearthbrew e GPL-3.0, preservando a autoridade do servidor. Medidores com faixa ideal e avisos são permanentes; o passo a passo é opção de teste.

## Onde está o código
- Desenvolvimento local: `C:\Code\Aetherius - New Systems\ESTACAO_DE_TRABALHO_ARTESAOS` (`AGENTES.md`, `RETOMADA.md`, `artifice/`, `docs/`).
- Ao final: pasta `ENTREGA/` autossuficiente para o dev oficial integrar.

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
| Cozinheiro | Panela, forno, grelha, preparo, fermentador e refinador. O README local registra 35 saídas de bebidas em TESTE, incluindo água e leite; confirmar no próximo boot. |
| Alfaiate | Fiação/tecelagem, tingimento, corte/costura e acabamento. |
| Curtidor | Curtume, costura, forja e montagem; receitas sem insumos mapeados continuam indisponíveis. |

O smoke inicial registrou respectivamente 176, 70, 819 e 647 receitas mapeadas, antes da ampliação das bebidas. Testes offline não confirmam integração no jogo. O plugin compartilhado AETHERIUS - PROFISSOES.esp tem flag ESL e contém Água 000800; o mesmo arquivo e masters devem estar no cliente e servidor.

A entrega prevê o mod Update Visual - Comidas e JK Understone Keep, independente da lógica e do ESL das profissões. Seu ESP ocupa slot; a instrução da entrega é deixar mod e plugin por último. A cópia completa, permissões para distribuição pública e ordem em jogo ainda precisam de verificação.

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
- Confirmar ativação do ESL e das bebidas no próximo boot e validar a ordem da entrega visual.
