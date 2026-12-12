---
titulo: Catálogo do Artífice v2 (obsoleto)
tipo: referencia
status: obsoleto
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-12
tags: [profissoes, artifice, catalogo]
relacionados: [README.md, diario.md, catalogos/README.md]
---

# Catálogo do Artífice v2 (obsoleto)

> **Obsoleto desde 12/12/2026.** Substituído pelos [catálogos detalhados por profissão e grau](catalogos/README.md). O conteúdo abaixo fica como histórico.

Cópia da documentação local (`artifice/catalogo/NOVATO.md` e `APRENDIZ.md`, 30/11/2026). Substitui partes do [ADR-0040](../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md) — ver [ADR-0045](../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md).

## Catálogo do Artífice — Novato (v2, 30/11/2026)

Status: **FECHADO com o dev (30/11/2026)**; só a tradução de nomes pendente.
Dados: houseCARL, perfil `AETHERIUS - GRAFICO - QUALIDADE`, epoch `e2-24890b09aad55949`. Plugins conferidos no `plugins.txt` do perfil oficial `AETHERIUS - PERFORMANCE`.

### Receitas

| Item | Record (FormKey · EditorID · tipo) | Materiais | Rende | Status |
|---|---|---|---|---|
| Forcado | `Skyrim.esm\|0F5D07` · Pitchfork001 · MISC (o `farmerTool` da Fazenda; alternativo `0F5D08` Pitchfork002) | 2 Lingote de Ferro | 1 | acordado |
| Picareta | `Skyrim.esm\|0E3C16` · weapPickaxe · WEAP (aceita pela Mineração) | 2 Lingote de Ferro | 1 | acordado |
| Tocha | `Skyrim.esm\|01D4EC` · Torch01 · LIGH (equipável) | 1 Lenha, 1 Carvão | 1 | acordado |
| Bolsa do Alquimista | `Alchemist Outfit Variations.esp\|000861` · ARMOAlchSatchelLight · ARMO (o `satchel` do Herbalista) | 1 Couro, 1 Tiras de Couro | 1 | acordado |
| Flechas de Ferro | `Skyrim.esm\|01397D` · IronArrow · AMMO | 1 Lingote de Ferro, 1 Lenha | 20 | acordado |
| Tied Linen Pouch (4 variantes, +25 carga) | `evgnnsmpaccessories.esp` 00086F, 000870, 000DF5, 000DF6 · ARMO | 2 Atadura de Linho | 1 | acordado |
| Máscara facial com lenço (8 cores) | `FaceMasksOfSkyrim.esp` 000803, 00080E, 000813, 000818, 00081D, 000822, 000827, 000854 · ChitinFaceMask_<COR> | 2 Atadura de Linho, 1 Tiras de Couro | 1 | acordado |
| Máscara facial sem lenço (8 cores) | `FaceMasksOfSkyrim.esp` 000829, 00083F–000844, 000855 · ChitinFaceMask_NoScarf_<COR> | 1 Atadura de Linho, 1 Tiras de Couro | 1 | acordado |

### Materiais (records)
- Lingote de Ferro `Skyrim.esm|05ACE4` IngotIron (Mineração/Ferreiro)
- Lenha `Skyrim.esm|06F993` Firewood01
- Carvão `Skyrim.esm|033760` Charcoal "Vara de carvão" (= `coalFormId` 210784 da Mineração)
- Couro `Skyrim.esm|0DB5D2` Leather01 · Tiras de Couro `Skyrim.esm|0800E4` LeatherStrips (Curtidor)
- Atadura de Linho `Skyrim.esm|034CD6` RuinsLinenPile01

### Decisões (dev, 30/11/2026)
- Flecha sem pena: Penas de Falcão só existem hoje no Herbalista **Aprendiz** — incoerente com receita Novato.
- Bolsas: **Nirn Necessities - SMP Accessories** (ver seção abaixo). Capacidade já vem por encantamento no mod.
- Saem do Novato: Máscara de Médico da Peste e Vara de Pesca.

### Nirn Necessities - SMP Accessories (dados, 30/11/2026)
- Mod: `C:\modOrganizer\mods\Nirn Necessities - SMP Accessories` · Nexus 112481 · versão f1.03 · plugin `evgnnsmpaccessories.esp` · **permissão do autor para redistribuir (dev)** → vai na `ENTREGA/`.
- Requisito do mod: **Faster HDT-SMP** (física) — não está no modpack local nem no oficial. Sem ele os itens aparecem sem física. Existe versão **sem física** (Nexus 133857, por Xtudo) — mais leve para MP.
- ⚠ Mod habilitado no MO2, mas o **plugin não está no load order** (`loadorder.txt`).
- Capacidade já vem por encantamento: Pouch +25 (`Pouch_Carry_25_Ench1` 000874), Satchel +50 (`Satchel_Carry_50_Ench1` 000873), Backpack +75 (000871), Trader's Resource +200 (000872).

| Grupo | Records (`evgnnsmpaccessories.esp`) | Carga | Slot | Receita do mod |
|---|---|---|---|---|
| Tied Linen Pouch (esq./dir., normal/escuro) | 00086F, 000870, 000DF5, 000DF6 | +25 | 52 | 2 Atadura de Linho |
| Sturdy Pouch (esq./dir., normal/escuro) | 000814, 000815, 000DF3, 000DF4 | +25 | 48 | 1 Tiras de Couro, 1 Linho, 1 Barra de Ouro ou Prata Viva |
| Patchwork Satchel (2) | 000803, 00080B | +50 | 47 | — |
| Toothlock Satchel (2) | 000809, 00080A | +50 | 47 | — |
| Reinforced Satchel (2) | 00080D, 000811 | +50 | 47 | — |
| Satchel 1/2 Chain (sem encanto) | 000D63, 000801 | 0 | 47 | — |

Proposta: **Novato = Tied Linen Pouch** (4 variantes, +25). Sturdy Pouch e Satchels (+50) em ranks acima; mochilas (+75/+200) acima das bolsas.

### Decisões (dev, 30/11/2026, cont.)
- Novato = Tied Linen Pouch, receita do próprio mod (2 Atadura de Linho). Sturdy Pouch/Satchels/mochilas ficam para ranks acima.
- **Com física:** Faster HDT-SMP entra como requisito na `ENTREGA/` (cliente). Verificar compatibilidade com o cliente skymp/SkyrimPlatform e custo de performance antes da entrega.
- Plugin `evgnnsmpaccessories.esp` precisa ser ativado no load order (local e oficial).

### Pendências
1. Tradução dos nomes em inglês ("Face Mask (No Scarf - …)", "Iron Arrow", "Alquimista Mochila", itens Nirn).

## Catálogo do Artífice — Aprendiz (PROPOSTA v1, 30/11/2026)

Status: **proposta do orquestrador**, aguardando o dev.
Dados: houseCARL (perfil `AETHERIUS - GRAFICO - QUALIDADE`, epoch `e2-b2440edff5d0b252`) + `artifice/CATALOGO_ATUAL.md`.
Regra do rank: **anéis, brincos, bolsas reforçadas/satchels e Pedra da Alma Lesser**. Mochilas (+75) sobem para o Adepto.

### 1. Pedra da Alma
| Item | Record | Materiais | Rende |
|---|---|---|---|
| Pedra da Alma Lesser (preenchida) | `Skyrim.esm\|02E4E5` SoulGemLesserFilled | 1 Garrafa\*, 2 Sais de Fogo, 2 Sais de Gelo, 2 Sais Nulos | 1 |

Sais: Fogo `Skyrim.esm|03AD5E`, Gelo `|03AD5F`, Nulo `|03AD60` (INGR).
* **Garrafa (dev, 30/11/2026):** Nord Mead ou vinho, **cheia ou vazia**. Grupo aceito (qualquer um conta como 1 garrafa): Nord Mead `Skyrim.esm|034C5D` FoodMead; Nord Mead vazia `DEG_DontEatGlass.esp|00080A`; Vinho Tinto da Vila `Skyrim.esm|03133C`; Vinho Branco da Vila `Skyrim.esm|0C5348`; Garrafas de Vinho Vazias `Skyrim.esm|0F2012`, `0F2013`, `0F2014`, `0F2015`. Excluídas: garrafas únicas de missão (Vinho da Jessica, Mead with Juniper Berry). O servidor precisa aceitar **grupo de itens alternativos** num insumo — conferir no `item-catalog-adapter.cjs`.

**No Novato (a incluir):** Pedra da Alma Petty (preenchida) `Skyrim.esm|02E4E3` — 1 Garrafa, 1 de cada sal → 1.

### 2. Bolsas (Nirn Necessities, `evgnnsmpaccessories.esp`)
| Item | Records | Carga | Materiais | Rende |
|---|---|---|---|---|
| Sturdy Pouch (esq./dir., normal/escuro) | 000814, 000815, 000DF3, 000DF4 | +25 | 1 Couro, 1 Tiras de Couro, 1 Lingote de Ferro (fivela) | 1 |
| Patchwork Satchel (2) | 000803, 00080B | +50 | 2 Atadura de Linho, 2 Tiras de Couro, 1 Couro | 1 |
| Toothlock Satchel (2) | 000809, 00080A | +50 | 2 Couro, 2 Tiras de Couro, 1 Lingote de Ferro | 1 |
| Reinforced Satchel (2) | 00080D, 000811 | +50 | 2 Couro, 2 Tiras de Couro, 2 Lingote de Ferro | 1 |

(Receita original da Sturdy Pouch usava Barra de Ouro/Prata Viva — caro demais para uma bolsa de +25.)

### 3. Anéis (vanilla) — metal + gema coerentes
| Item | Materiais | Muda? |
|---|---|---|
| Anel de Prata | 1 Barra de Prata | igual |
| Anel de Ouro | 1 Barra de Ouro | igual |
| Anel de Prata com Ametista | 1 Barra de Prata, 1 Ametista | igual |
| Anel de Prata com Granada | 1 Barra de Prata, 1 Granada | igual |
| Anel de Prata com Rubi | 1 Barra de Prata, 1 Rubi | igual |
| Anel de Diamante de Ouro | 1 Barra de Ouro, 1 Diamante | igual |
| Anel de Esmeralda de Ouro | 1 Barra de Ouro, 1 Esmeralda | igual |
| Anel de Safira de Ouro | 1 Barra de Ouro, 1 Safira | igual |
| Anel de Gavião de Osso | 1 Barra de Prata, 1 Tiras de Couro, 3 Garras de Gavião de Osso | igual |

**Removidos (dev, 30/11/2026):** anéis únicos de missão/NPC — Calcelmo, Durmia, Muiri, Viola, Madesi, Fjola (×2), Anel Amaldiçoado de Hircine.

### 4. Brincos (Apachii Divine Elegance) — hoje sem material
| Item | Materiais propostos |
|---|---|
| Earring Loop Cross Gold / Earrings Cross Gold | 1 Barra de Ouro |
| Earring Loop Cross Silver / Earrings Cross Silver | 1 Barra de Prata |
| Freja Earring Gold + (Ametista/Esmeralda/Rubi/Safira) | 1 Barra de Ouro, 1 gema correspondente |
| Freja Earring Silver + (Ametista/Esmeralda/Rubi/Safira) | 1 Barra de Prata, 1 gema correspondente |
| Freja Earring Amber | 1 Barra de Ouro, 1 Âmbar (record a confirmar) |

### 5. Saem do Aprendiz (dev, 30/11/2026)
- **7 mochilas** (Eli ×6 e Mochila da Bruxa Consagrada) → **Adepto**, acima das satchels (proposta).
- **14 mantos/golas** (`AETHERIUS - Armor and Weapons Pack.esp`) → **Alfaiate** (decidido). Lista em `alfaiate/catalogo/RECEBIDOS_DO_ARTIFICE.md`.

### 6. Máscaras do Nirn Necessities (ficam no Artífice — dev)
| Item | Records (`evgnnsmpaccessories.esp`) | Materiais propostos | Rende |
|---|---|---|---|
| Rugged Mask (5 cores) | 00087B, 000880, 000881, 000896, 000897 | 2 Atadura de Linho, 1 Tiras de Couro | 1 |
| Loose Neck Gaiter (3 cores) | 000E26, 000E2B, 000E2C | 2 Atadura de Linho | 1 |

Cachecóis, capas e mantéus do Nirn (tecido) → sugeridos para o **Alfaiate**.

### Pendências
1. ~~Garrafa~~ → resolvida (grupo acima).
2. ~~Anéis únicos~~ → removidos. 3. ~~Mantos/golas~~ → Alfaiate.
4. Máscaras Nirn: receitas propostas (seção 6). Cachecóis/capas/mantéus Nirn → Alfaiate?
5. Âmbar: confirmar record. Nomes "DE …" em inglês: tradução na entrega.
