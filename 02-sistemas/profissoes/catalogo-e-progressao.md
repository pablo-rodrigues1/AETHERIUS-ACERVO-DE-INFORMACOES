---
titulo: Catálogo e Progressão das Profissões (ProfessionSystem)
tipo: sistema
status: ativo
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1, mercurius17]
repositorio: https://github.com/pablo-rodrigues1/AetheriusGameplayCore
depende_de: [README.md]
atualizado: 2026-12-26
tags: [profissoes, progressao, vigor, xp, catalogo]
relacionados: [README.md, coleta.md, artesanato.md, refino-e-encantamento.md, housecarl-e-persistencia.md, ../../03-decisoes/ADR-0031-pools-do-fazendeiro-por-posse.md, ../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md, ../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md, ../northstar/decisoes-de-gameplay.md]
---

# Catálogo e Progressão das Profissões (`profession-system`)

## Resumo

Especificação do governador canônico das profissões (`profession-system`) no `AetheriusGameplayCore`: especialização única, escala de 5 ranks, XP, Vigor Profissional, penalidade econômica para artesãos abaixo do rank, matriz de dependência, progressão de cada ofício e contratos públicos com os módulos executores.

## 1. Princípios e Ownership

- **Especialização única:** cada personagem possui **somente 1 profissão especializada** persistente. Troca ou reset futuro exige comando administrativo ou regra econômica explícita, nunca escolha livre pelo cliente.
- **Coleta Novato universal:** todo personagem tem acesso básico em nível **Novato** às 4 coletas (`Minerador`, `Herbalista`, `Fazendeiro`, `Caçador`) quando atende aos requisitos físicos. Contudo, **apenas a profissão selecionada ganha XP, avança de rank e desbloqueia tiers de Aprendiz em diante**.
- **Autoridade server-side:** o cliente envia intenção; os módulos executores validam mecânicas; o `profession-system` é o único writer de `selectedProfession`, `professionXp`, `professionRank`, `professionVigor`, `lastProfessionActivityAt`, `professionProgressionRevision`, `pendingPromotion/globalRankGateState` e do ledger idempotente de atividades.

## 2. Escala de Ranks, XP e Vigor

### 2.1. Ranks e limiares de XP (configuráveis)

Escala única para todas as profissões: `Novato → Aprendiz → Adepto → Especialista → Mestre`.

| Rank | XP acumulado sugerido | XP base por atividade (multiplicador) | Anti-powerlevel (XP concedido) |
|---|---:|---|---|
| Novato | 0 | 10 (`x2.0`) | Mesmo rank: **100%** |
| Aprendiz | 500 | 12 (`x2.5`) | 1 rank abaixo: **50%** |
| Adepto | 1.500 | 15 (`x3.0`) | 2+ ranks abaixo: **10%** |
| Especialista | 3.500 | 17 (`x3.5`) | Coleta Novato fora da profissão: **0%** |
| Mestre | 6.000 | 20 (`x4.0`) | — |

XP profissional é totalmente separado de `totalXp` e `characterLevel` do `leveling-system`.

### 2.2. Vigor Profissional e penalidade por defasagem de rank

Recurso econômico separado da Stamina do Skyrim. Defaults configuráveis:

| Parâmetro | Default | Regra |
|---|---:|---|
| Máximo / Custo básico | `100%` / `5%` | Vale para a coleta: 20 ações com a barra cheia |
| Custo dos artesãos | `10%` | Fabricação de Ferreiro, Curtidor, Alfaiate, Cozinheiro e Artífice (`vigor.artisanActionCost`, desde a v0.56.0) |
| Alquimia / Refino | `1%` / `10%` | Custo próprio por operação ou tentativa |
| Atraso / Taxa de regeneração | `60 s` / `1% por minuto` | Calculada por timestamp (`lastProfessionActivityAt`); bloqueada durante atividade |
| Consumo | Pós-sucesso | Atividade recusada, alvo esgotado ou falta de item não consome Vigor |

**Proteção econômica para artesãos (`artisan`):** produzir receitas com `activityRank` abaixo do rank atual do artesão consome progressivamente mais Vigor, mesmo quando XP já não importa (ex.: no rank Mestre). Não aumenta a dificuldade do minigame; Vigor insuficiente bloqueia a ação antes de reservar materiais.

| Diferença (`artisanRank - activityRank`) | Multiplicador de Vigor | Exemplo (custo-base 10%) |
|---|---:|---:|
| Mesmo rank (0) | `1,00x` | 10% (10 crafts) |
| 1 rank abaixo | `1,50x` | 15% |
| 2 ranks abaixo | `2,00x` | 20% |
| 3 ranks abaixo | `3,00x` | 30% |
| 4 ranks abaixo | `4,00x` | 40% (2 crafts) |

### 2.3. Gate global de Mestre

Um personagem pode atingir o XP de Mestre sem ser promovido se o tier estiver bloqueado pela staff. O estado distingue `masterImplemented`, `masterGloballyEnabled`, `masterCatalogReady` e `masterExternalCapabilityReady`, exibindo o motivo na UI.

## 3. Progressão dos Coletores

| Profissão | Ferramenta | Novato | Aprendiz | Adepto | Especialista | Mestre |
|---|---|---|---|---|---|---|
| **Fazendeiro** | Forcado (`Pitchfork001/002`) | 1 item aleatório | 2 itens aleatórios | 3 itens aleatórios | 3 rolls (10% duplicar cada) | 3 rolls (20% duplicar cada) |
| **Minerador** | Picareta | Ferro (`1 Iron Ore + 1 Coal`) | +1% gema comum | Libera Corundum e Silver; 2% gema comum | Libera Gold e Moonstone (Pedra Lunar); 3% gema comum | Orichalcum, Quicksilver, Dwemer controlado; 20% duplicar; 1% gema perfeita (gate bloqueável) |
| **Caçador** | Nenhuma adicional | 1 carne da espécie | +1 pele/hide | +1 ingrediente alquímico | 2 unidades de cada categoria liberada | Mantém Especialista + 20% duplicar |
| **Herbalista** | Bolsa (`Satchel`) | 1 recurso-base | 2 recurso-base | +10% ingrediente alquímico aleatório (pool total autorizada) | +20% ingrediente aleatório | Mantém + 20% duplicar resultado |

## 4. Progressão dos Artesãos

| Profissão | Novato | Aprendiz | Adepto | Especialista | Mestre |
|---|---|---|---|---|---|
| **Cozinheiro** *(inclui ex-Cervejeiro)* | Refeições simples / carnes grelhadas; fermentados simples | Ensopados de vegetais; vinhos e hidroméis elaborados | Ensopados de carne; destilados e bebidas especiais | Demais receitas; bebidas premium/envelhecidas; 20% preservar ingrediente comum | Receitas raras e **Skooma ilegal** *(sem bônus de preservação/duplicação)*; 20% duplicar output |
| **Artífice** | Forcados, Picaretas *(também no Ferreiro)*, Lanternas, Tochas, Bandanas/Máscaras, Bolsas/Satchels | Mochilas, Anéis, Utensílios, Soul Gems preenchidas Petty/Lesser | Colares, Amuletos, Brasões/Insígnias, Soul Gems Common/Greater | Tiaras, Soul Gems Grand | 20% preservar um ingrediente |
| **Ferreiro** | Armas/equip./flechas de Ferro, Picaretas *(também no Artífice)*, Kit de Ferro | Ferro Reforçado; 10% preservar material | Armas/equip./flechas de Aço + Kit de Aço | Armas/equip. Steel Plate + Kit Steel Plate *(teto regular)* | Culturais Nordic, Dwemer, Orcish + kits; Picareta Nórdica *(+3 lingotes de ébano; vale na mineração)* *(gate bloqueável)* |
| **Curtidor** | Equip. Pele de Animal + Kit correspondente | 10% preservar material | Equip. de Couro + Kit de Couro | Equip./flechas Élficas + Kit Élfico | Culturais Nordic, Dwemer, Orcish conforme mapping |
| **Alfaiate** | Roupas simples vanilla; Atadura de Linho *(1 couro → 2)* | Capas, acessórios de pele, capuzes | Roupas elaboradas / nobres aplicáveis | Roupas nobres avançadas | 20% preservar um material |
| **Encantador** *(fora da Alpha)* | Armas/equip. Ferro e Pele; Anéis | Aço e Couro; Colares e Amuletos | Élficos e Steel Plate; Tiaras | Dwemer, Nordic, Orcish | Ébano e Stalhrim *(se existir fonte autorizada)*; Grand White → Black Soul Gem *(ilegal)* |
| **Alquimista** | *Pendente* | *Pendente* | *Pendente* | *Pendente* | *Pendente (aguarda definição do sistema externo)* |

> [!NOTE]
> **Ajustes de 28 e 29/11/2026 (servidor local de teste, oficial pendente):** o Fazendeiro usa forcado e não enxada ([ADR-0031](../../03-decisoes/ADR-0031-pools-do-fazendeiro-por-posse.md)); picaretas são exceção e saem em Ferreiro e Artífice; a Picareta Nórdica é só do Ferreiro Mestre; a Atadura de Linho é receita do Alfaiate Novato com exceção de preparo ([ADR-0040](../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md)). As 64 receitas de Cozinheiro sem estação seguem indisponíveis ([ADR-0039](../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md)).

> [!NOTE]
> **Serviços:** `Guarda` e `Mensageiro` têm a categoria `service` reservada no governador, mas estão fora do escopo desta rodada documental.

## 5. Matriz de dependência econômica e Perks Vanilla

| Coletor | Profissões alimentadas (design econômico) |
|---|---|
| Fazendeiro | Cozinheiro, Alfaiate |
| Caçador | Cozinheiro, Alfaiate, Curtidor, Alquimista |
| Herbalista | Alquimista, Cozinheiro |
| Minerador | Ferreiro, Curtidor, Artífice, Cozinheiro |

- **Perks vanilla:** com exceção de **Alquimista** e **Encantador** (política em aberto), **nenhuma profissão usa perks vanilla** de Smithing, Light Armor ou outras árvores para autorizar crafting, refino, workstation, yields ou progressão.
- **Guildas:** receitas de guilda consultam o owner de membership por contrato; o `profession-system` fornece apenas o rank.
- **Guildas do catálogo (dev, 01/12/2026, [ADR-0046](../../03-decisoes/ADR-0046-guildas-do-catalogo-de-profissoes.md)):** Dawnguard, Vigilantes de Stendarr, Guilda dos Ladrões, Companheiros, Colégio de Winterhold, Irmandade Sombria e Mão de Prata. Só pode fabricar o item quem **pertence à mesma guilda** (verificado no servidor na fabricação; sem filiação a receita é recusada). O item de guilda fica no **grau do material** (no Colégio, o nível da robe) e exige filiação; enquanto o servidor não a verifica, fica desativado. Nightingale está desativado temporariamente. Legião, Stormcloaks, Blades e Thalmor não são guilda.

## 6. Contratos públicos e Fluxo de Liquidação

Módulos externos consomem um port (`ProfessionGovernorPort`) com `authorizeActivity(input)`, `settleCompletedActivity(input)` e `getProfessionState(actorKey)`. Nunca escrevem diretamente em XP/rank/Vigor.

```mermaid
flowchart TD
  A[Módulo Externo: authorizeActivity] --> B{Profissão, rank, gate global e Vigor OK?}
  B -- Não --> C[Recusa sem consumir Vigor/materiais]
  B -- Sim --> D[Módulo Externo valida mundo/receita/inventário]
  D --> E[Commit autoritativo externo]
  E --> F[ProfessionSystem: completeActivity com operationId]
  F --> G[UnitOfWork: dedupe ledger + consome Vigor + XP + anti-powerlevel + promoção + bump revision]
  G --> H[Atualiza ProfessionReadModel na UI Core]
```

**IDs canônicos de profissão (`ProfessionId`):** `alchemist`, `blacksmith`, `cook`, `enchanter`, `tanner`, `tailor`, `artificer`, `miner`, `herbalist`, `farmer`, `hunter` (`brewer` foi removido e absorvido em `cook`).
