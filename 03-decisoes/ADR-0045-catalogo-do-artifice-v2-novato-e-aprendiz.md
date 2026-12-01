---
titulo: Catálogo do Artífice v2 — Novato e Aprendiz
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-11-30
tags: [profissoes, artifice, alfaiate, catalogo, pedra-da-alma, nirn-necessities]
relacionados: [ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md, ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md, ../02-sistemas/estacao-artesaos/catalogo-artifice.md]
---

# ADR-0045 — Catálogo do Artífice v2: Novato e Aprendiz

## Resumo
O catálogo do Artífice está sendo refeito rank a rank. Novato fechado; Aprendiz com as decisões principais tomadas. Revoga os itens 2, 3 e 4 (receitas de forcado, bolsa e tochas) do [ADR-0040](ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md); o restante do ADR-0040 segue válido.

## Contexto
O catálogo oficial tinha 233 receitas com 17 sem materiais (Mestre vazio), 85 receitas do Adepto com custo idêntico (preenchimento automático), joias feitas só de couro, nomes misturados e itens únicos fabricáveis.

## Decisão
**Novato:**
| Item | Materiais | Rende |
|---|---|---|
| Forcado `Skyrim.esm\|0F5D07` | 2 Lingote de Ferro | 1 |
| Picareta `Skyrim.esm\|0E3C16` | 2 Lingote de Ferro | 1 |
| Tocha `Skyrim.esm\|01D4EC` | 1 Lenha, 1 Carvão | 1 |
| Bolsa do Alquimista `Alchemist Outfit Variations.esp\|000861` | 1 Couro, 1 Tiras de Couro | 1 |
| Flechas de Ferro `Skyrim.esm\|01397D` | 1 Lingote de Ferro, 1 Lenha | 20 |
| Tied Linen Pouch (Nirn, 4 variantes, +25 carga) | 2 Atadura de Linho | 1 |
| Máscaras Face Masks of Skyrim (16) | com lenço: 2 Linho + 1 Tiras; sem lenço: 1 Linho + 1 Tiras | 1 |
| Pedra da Alma Petty preenchida | 1 garrafa, 1 sal de cada | 1 |

Saem do Novato: Máscara de Médico da Peste e Vara de Pesca. Penas de Falcão não entram (só existem no Herbalista Aprendiz).

**Aprendiz:** Pedra da Alma Lesser (1 garrafa, 2 de cada sal); Sturdy Pouch (+25) e Satchels (+50) do Nirn Necessities; anéis vanilla com metal + gema coerentes; brincos Apachii ganham receitas; máscaras do Nirn (Rugged Mask, Loose Neck Gaiter) ficam no Artífice. **Removidos:** anéis únicos de missão/NPC (Calcelmo, Durmia, Muiri, Viola, Madesi, Fjola ×2, Hircine). **Mantos e golas** (14, Armor and Weapons Pack) passam ao **Alfaiate**. Mochilas sobem para o Adepto (proposta).

**Garrafa do Animarium:** Nord Mead ou vinho, cheia ou vazia (grupo de itens aceitos).

**Mods novos na entrega:** Nirn Necessities - SMP Accessories (permissão do autor) e Faster HDT-SMP (com física).

## Consequências
- (+) Receitas coerentes e ligadas às outras profissões (lingote, lenha, carvão, couro, linho, sais).
- (−) Servidor precisa aceitar grupo de itens alternativos num insumo.
- (−) Dois mods novos na load order do cliente e do servidor; física SMP precisa de teste de compatibilidade e performance no MP.
