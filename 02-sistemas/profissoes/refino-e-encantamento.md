---
titulo: Refino por Instância e Encantamento
tipo: sistema
status: ativo
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1, mercurius17]
repositorio: https://github.com/pablo-rodrigues1/AetheriusGameplayCore
depende_de: [README.md, catalogo-e-progressao.md]
atualizado: 2026-12-26
tags: [profissoes, refino, encantamento, ferreiro, curtidor, damage-system]
relacionados: [README.md, catalogo-e-progressao.md, artesanato.md, ../gameplay-core/README.md]
---

# Refino por Instância (`refinement-system`) e Encantamento (`enchantment-system`)

## Resumo

O refino melhora uma peça específica, do Tier 0 ao V, e está na v0.56.0, em teste pela staff. O encantamento continua fora da release Alpha, sem definição nem código. Decisão: [ADR-0090](../../03-decisoes/ADR-0090-refino-de-seis-tiers.md).

## 1. Sistema de Refino (`refinement-system`)

### 1.1. Regras

Só **Ferreiro** e **Curtidor** refinam: armas na pedra de amolar, armaduras e escudos na bancada. Os tiers são sequenciais.

| Passagem | Chance | Bônus no novo tier | Lingote ou couro | Tiras de couro | Animação |
|---|---:|---:|---:|---:|---:|
| 0 → I | 50% | +20% | 2 | 2 | 2,5 s |
| I → II | 25% | +35% | 3 | 3 | 4 s |
| II → III | 10% | +50% | 4 | 4 | 6 s |
| III → IV | 5% | +75% | 5 | 5 | 7,5 s |
| IV → V | 1% | +90% | 6 | 6 | 10 s |

- Cada tentativa gasta **10 de Vigor da profissão**, com sucesso ou falha.
- A falha gasta os materiais e **desce um tier**. A peça nunca é destruída.
- O bônus é aplicado uma vez sobre a base do item e não acumula. Uma arma de base 20 fica com 38 no Tier V. Perícia, vantagens, efeitos e manutenção atuam depois.
- O tier pertence à peça: acompanha baú, troca e reconexão, e não se gasta com o uso.

### 1.2. Avisos

- **Tier IV:** anúncio a todos os jogadores. **Tier V:** anúncio com trovão.
- Sucesso de I a III e qualquer falha: mensagem do jogo só para quem está perto, com jogador, item e tier.

### 1.3. Autoridade

O cliente envia a peça e o tier pretendido. O servidor confere profissão, bancada, distância, materiais e Vigor, sorteia o resultado e grava tudo numa única operação. A animação só apresenta um resultado já decidido.

## 2. Sistema de Encantamento (`enchantment-system`)

### 2.1. Estado na Release Alpha

- O `enchantment-system` **ainda não foi conceitualmente definido nem desenvolvido** e **não fará parte da release Alpha**.
- Para a Alpha: módulo desativado, UI apresenta capability como indisponível, nenhuma dependência crítica pode exigi-lo e **é proibido usar enchanting vanilla como fallback**.

### 2.2. Definição conceitual prevista para o Encantador (pós-Alpha)

O `profession-system` mantém apenas a definição conceitual da carreira **Encantador**:

| Rank | Escopo conceitual previsto | Observação |
|---|---|---|
| Novato | Encantar armas/equip. de Ferro e Pele; Anéis | — |
| Aprendiz | Aço e Couro; Colares e Amuletos | — |
| Adepto | Élficos e Steel Plate; Tiaras | — |
| Especialista | Materiais culturais: Dwemer, Nordic e Orcish | — |
| Mestre | Ébano e Stalhrim; conversão Grand White → Black Soul Gem *(ilegal)* | Só trabalha Ebony/Stalhrim se existirem por origem autorizada |

- **Pendências explícitas:** política sobre perks vanilla de Enchanting (potência, elegibilidade, custos, efeitos, progressão), relação com Soul Gems e mods (`Thaumaturgy`, `Grimoire of Sentinel`), workstations e persistência.
