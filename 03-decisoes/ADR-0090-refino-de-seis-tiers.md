---
titulo: Refino de seis tiers para Ferreiro e Curtidor
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-26
tags: [profissoes, refino, ferreiro, curtidor, economia]
relacionados: [../02-sistemas/profissoes/refino-e-encantamento.md, ../02-sistemas/profissoes/catalogo-e-progressao.md]
---

# ADR-0090 — Refino de seis tiers

## Resumo

O refino vai do Tier 0 ao V, com chance decrescente e bônus sobre a base do item. A falha gasta os materiais e desce um tier, sem destruir a peça. Publicado na v0.56.0.

## Contexto

O desenho anterior tinha três tiers, moldes e um minigame, e a tela em uso não completava nenhuma tentativa. A direção queria um risco claro, uma cena marcante e tiers altos muito raros.

## Opções consideradas

| Opção | Vantagem | Limitação |
|---|---|---|
| Três tiers (25/50/75%) com minigame | Mais simples de equilibrar | O topo seria comum em pouco tempo |
| Seis tiers (0 a V) com sorteio no servidor | Topo raro e regra fácil de entender | Exige muito material e Vigor |

## Decisão

- Só Ferreiro e Curtidor refinam. Chance: 50, 25, 10, 5 e 1%. Bônus: 20, 35, 50, 75 e 90% sobre a base do item, sem somar os tiers.
- Cada tentativa gasta 10 de Vigor da profissão e de 2 a 6 unidades de cada um dos dois materiais.
- Falha: perde os materiais e desce um tier.
- Sucesso nos tiers IV e V é anunciado a todos os jogadores, o V com trovão. Os outros resultados aparecem só para quem está perto.
- O servidor sorteia, cobra e grava. O cliente envia apenas a peça e o tier pretendido.

## Consequências

- O Tier III passa de +75% para +50%.
- Quem assiste a uma tentativa fica sabendo do resultado, o que impede fingir uma falha ou um sucesso.
- As chances e os custos precisam ser acompanhados durante os testes da staff.
