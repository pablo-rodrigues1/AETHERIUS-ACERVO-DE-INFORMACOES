---
titulo: Estação de Trabalho dos Artesãos (Artífice, Cozinheiro, Alfaiate, Curtidor)
tipo: sistema
status: rascunho
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1]
repositorio: "local: C:\\Code\\Aetherius - New Systems\\ESTACAO_DE_TRABALHO_ARTESAOS (sem repositório; entrega em pasta autossuficiente)"
depende_de: [../profissoes/README.md, ../northstar/README.md]
atualizado: 2026-12-06
tags: [profissoes, artesanato, artifice, cozinheiro, alfaiate, skse, minigame, catalogo]
relacionados: [diario.md, bancada-artifice.md, catalogo-artifice.md, ../../03-decisoes/ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md, ../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md, ../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md, ../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md]
---

# Estação de Trabalho dos Artesãos

## Resumo
Reconstrução das profissões de artesanato **Artífice, Cozinheiro, Alfaiate e Curtidor** como estações de trabalho jogáveis: uma cena 3D nativa (SKSE, sem CEF) em que o jogador executa cada etapa da fabricação, sem nenhuma instrução na tela. O servidor continua autoritativo sobre materiais, resultado, XP e persistência. Estudo de referência: os mods Hearthbrew e Hearthcooking (evodube), que **não** entram no modpack; o código é próprio.

A rodada de 06/12 acrescenta o Curtidor à mesma DLL do Artífice V3. O jogador executa curtume, costura, forja curta e montagem conforme a receita. O servidor reproduz os gestos e liquida os insumos; os medidores indicam a faixa ideal, e desvios recuperáveis reduzem a qualidade. O passo a passo é configurável no pacote de teste.

## Onde está o código
- Desenvolvimento local: `C:\Code\Aetherius - New Systems\ESTACAO_DE_TRABALHO_ARTESAOS` (`AGENTES.md`, `RETOMADA.md`, `artifice/`, `docs/`).
- Ao final: pasta `ENTREGA/` autossuficiente para o dev oficial integrar.

## Escopo
- Inclui: menu nativo de escolha de receita, bancada 3D por profissão, minigames, contrato cliente↔servidor, revisão dos catálogos de Artífice/Cozinheiro/Alfaiate/Curtidor, objetos novos (moldes, Animarium).
- Não inclui: coleta, Ferreiro, refino, encantamento; governador da carreira (continua no sistema [Profissões](../profissoes/README.md)).

## Funcionamento (resumo)
1. Jogador Artífice interage com a **Forja** (interceptada) → **menu nativo** com o catálogo da profissão → confirma o item.
2. Abre a **bancada** 3D com layout fixo (forja com fole, carvão, bigorna, martelo, pinça, lingotes, fundição, balde, espaço de trabalho, mini curtume, estante de moldes, Animarium). Detalhes em [bancada-artifice.md](bancada-artifice.md).
3. **Sem hand holding:** nada indica a sequência. Ordem errada não é bloqueada: a fabricação **falha no fim**, os materiais são perdidos e surge uma **dica misteriosa**.
4. Sucesso mostra o desempenho; **perfeito** dá **20%** de chance de não consumir os materiais. Sem níveis de qualidade no item.
5. A sequência correta de cada tipo de item existe **só no servidor**; o cliente envia o registro de ações e o servidor avalia.
6. Controles: WASD, Espaço, mouse e atalhos; **ESC sai**; na bancada as teclas não acionam outras funções.
7. Durante a bancada o jogador fica "trabalhando"; **dano ou afastamento cancela** sem perda de material.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| Chance de não consumir (perfeito) | 20% | só com desempenho perfeito, que deve ser bem difícil |
| Falha | perde 100% dos materiais | exceto excesso de sais no Animarium (ver bancada) |
| Pedra da alma por rank | Petty, Lesser, Common, Greater, Grand | Novato → Mestre |
| Sais por tamanho | N de cada (fogo, gelo, nulo) | 1 = Petty … 5 = Grand |

## Dependências
| Depende de | Por quê |
|---|---|
| [Profissões](../profissoes/README.md) | governador, catálogos, oficinas, journal/recibos do servidor |
| [Northstar](../northstar/README.md) | menu nativo de criação (ADR-0039) |

## Decisões relacionadas
- [ADR-0044](../../03-decisoes/ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md) — estações nativas SKSE substituem a oficina CEF nas três profissões.
- [ADR-0045](../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md) — catálogo do Artífice v2 (Novato e Aprendiz).

## Cozinheiro

O catálogo de TESTE já tem receitas selecionáveis para panela, forno, grelha e preparo simples. Fermentação e refinamento têm cinco propostas de bebida ativadas apenas na configuração de TESTE e validadas em replay. As demais bebidas sem receita executável ficam indisponíveis. A entrega local usa a DLL e o protocolo V3 compartilhados e aguarda pacote integrado e validação em Skyrim.

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Catálogo do Artífice: Adepto, Especialista e Mestre.
- Servidor precisa aceitar **grupo de itens alternativos** num insumo (garrafa do Animarium).
- Faster HDT-SMP (física do Nirn Necessities): verificar compatibilidade com o cliente SkyrimPlatform e custo de performance.
- Design detalhado dos minigames, contrato de rede e objetos novos (moldes, Animarium).
