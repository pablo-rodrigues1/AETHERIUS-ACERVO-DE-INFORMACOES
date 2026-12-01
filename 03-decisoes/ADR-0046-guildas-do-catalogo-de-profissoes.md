---
titulo: Guildas do catálogo de profissões
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-01
tags: [profissoes, guildas, ferreiro, curtidor, alfaiate, catalogo]
relacionados: [../02-sistemas/profissoes/catalogo-e-progressao.md, ../02-sistemas/profissoes/diario.md, ../02-sistemas/guildas/README.md]
---

# ADR-0046 — Guildas do catálogo de profissões

## Resumo
A lista de itens de guilda passa a ser fechada: Dawnguard, Vigilantes de Stendarr, Guilda dos Ladrões, Companheiros, Colégio de Winterhold, Irmandade Sombria e Mão de Prata. Nightingale fica desativado temporariamente. Itens de guilda ficam no grau do material e exigem filiação. Legião, Stormcloaks, Blades e Thalmor deixam de ser guilda.

## Contexto
O gerador do catálogo (`server/gameplay/professions/scripts/catalogo-itens/regras.mjs`) tratava como guilda nove facções, colocava todos os itens delas no Aprendiz e os desativava com `awaiting-guild-faction-allowlist`. Itens da mesma guilda vindos de outros mods (Sentinel `TH_Wolf*`/`TH_SilverHand*`/`TH_Paladin*`, Mão de Prata do Armor and Weapons Pack) ficavam ativos sem trava. O Ferreiro Aprendiz tinha 110 de 125 receitas desativadas.

O servidor ainda não verifica filiação: `server/gamemode/professions/world.cjs:212` envia `membership: 'unknown'` e `profession-workflows.ts:377-378` recusa a receita com `MEMBERSHIP_UNAVAILABLE`.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Guilda ativa sem checar filiação | Itens disponíveis já | Qualquer jogador fabrica itens de guilda |
| Guilda ativa com verificação `unknown` | Mostra o item | A oficina falha com `MEMBERSHIP_UNAVAILABLE` |
| **Guilda mapeada e desativada até existir verificador** | Nada quebra; mapeamento pronto | Itens de guilda indisponíveis por enquanto |

## Decisão
Decisão do dev em 01/12/2026:

| Guilda | Itens |
|---|---|
| Dawnguard | Equipamento Dawnguard (vanilla e mods) e `DLC1ArmorHunter*` |
| Vigilantes de Stendarr | Stendarr/Vigil (`TH_Paladin*`, `TH_Vigilant*`, `TH_Stendarr*`, `ArmorSteelVigilant*`, Scholar of Stendarr) |
| Guilda dos Ladrões | Thieves Guild e Master Thief |
| Companheiros | Wolf Armor, incluindo Companions Armor Redone |
| Colégio de Winterhold | Robes, botas e capuz do Colégio; o grau é o nível da robe (Novice→Novato … Master→Mestre) |
| Irmandade Sombria | Shrouded (roupas e armaduras) |
| Mão de Prata | Silver Hand |
| Nightingale | Desativado temporariamente |

**Requisito obrigatório (dev, 01/12/2026):** trajes, armaduras e armas de guilda só podem ser fabricados por um personagem que **pertença à mesma guilda do item** (ex.: armadura Dawnguard → só membro da Dawnguard; robe do Colégio → só membro do Colégio de Winterhold). A filiação é verificada **no servidor, no momento da fabricação**; sem filiação ativa a receita é recusada (`MEMBERSHIP_REQUIRED`). Ter o grau da profissão não basta.

- Itens de guilda ficam no **grau do material** (ou no do conjunto, se não tiverem receita) e exigem filiação.
- Legião Imperial, Stormcloaks, Blades, Thalmor e os robes de sacerdote de outros deuses ficam **ativos no grau do material**.
- Enquanto o servidor não verificar filiação, os itens de guilda ficam com `enabled: false` e `disabledReason: awaiting-guild-membership-verifier`.

## Consequências
- (+) O Ferreiro tem 57 receitas liberadas (Legião, Stormcloaks, Blades) e o mapeamento por guilda está completo nos três artesãos de equipamento.
- (+) O Aprendiz do Ferreiro passa a ter só o Ferro Reforçado (15 receitas, todas ativas).
- (−) Itens que estavam ativos (Silver Hand, Wolf/Vigil do Sentinel, robes do Colégio) ficam indisponíveis até haver o verificador de filiação.
- (−) Falta um contrato com Guildas/SkyGuilds para a filiação. Mão de Prata não é guilda do SkyGuilds hoje.
- Ferreiro: 1.174 receitas no total, 1.041 ativas.
