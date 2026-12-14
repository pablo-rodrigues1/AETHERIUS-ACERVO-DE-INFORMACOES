---
titulo: Faixas unleveled de inimigos e dungeons
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-14
tags: [gameplay, inimigos, dungeons, progressao]
relacionados: [../02-sistemas/gameplay-core/progressao-inimigos.md, ../02-sistemas/gameplay-core/README.md]
---

# ADR-0077 — Faixas unleveled de inimigos e dungeons

## Resumo
O nível dos inimigos é independente do nível do jogador e segue cinco categorias fixas de dungeon. Esta decisão substitui as faixas `EASY`, `MEDIUM`, `HARD` e `VERY_HARD` do contrato V2 de progressão e catálogo de inimigos.

## Contexto
Em um teste de 11/12/2026, os mesmos bandidos passaram a aparecer como nível 5 quando o personagem avançou para nível 5. A auditoria encontrou a ponte usando o nível de classe do observador para exibir o nível do inimigo e, em certos casos, o nível do personagem que o derrotou. A resolução e a projeção do inimigo precisam vir de uma fonte autoritativa comum no servidor.

O contrato V2 de referência definia quatro faixas com sobreposições. A curadoria local encontrou 239 perfis técnicos, mas só 19 dungeons com Sacerdote Dragão colocado, quantidade que não alcança 10% sem inventar novos sacerdotes.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Escalar inimigos com o nível do jogador | Acompanha automaticamente o avanço individual | Faz o mesmo encontro mudar para cada jogador e contradiz o mundo unleveled. |
| Usar cinco faixas fixas e independentes | A dificuldade é estável e compartilhada; o servidor pode aplicar o perfil do encontro | A proporção de Muito Difícil fica abaixo da meta por depender de sacerdotes existentes. |
| Criar sacerdotes adicionais para atingir 10% | Aproxima a proporção matemática da meta | Introduz inimigos que não existem no conteúdo curado e não foi autorizado. |

## Decisão
- Usar as cinco faixas abaixo, sem dependência do nível de classe do jogador:

| Categoria | Nível de combate | Meta de dungeons | Resultado em 239 perfis |
|---|---:|---:|---:|
| Muito Fácil | 1–10 | 20% | 49 (20,50%) |
| Fácil | 11–25 | 25% | 61 (25,52%) |
| Médio | 26–50 | 30% | 73 (30,54%) |
| Difícil | 51–60 | 15% | 37 (15,48%) |
| Muito Difícil | 61–100 | 10% | 19 (7,95%) |

- Reservar Muito Difícil exclusivamente às dungeons com Sacerdote Dragão colocado.
- Aceitar 7,95% como resultado final. Não criar Sacerdotes Dragão para completar a meta de 10%.
- O balanceamento de personagens nos níveis 1–4 pertence ao sistema de classes; esta decisão não propõe valores para skills, perks ou armas.

## Revisão de 14/12/2026 (v2.1)
- A categoria de cada dungeon passa a seguir a **família predominante** (contagem por ponto elegível). Mantém-se a categoria atual se a família permitir; senão, vai para a permitida mais próxima. Empates e locais sem família clara mantêm a faixa.
- Famílias: Bandido, Esqueleto e Riekling de Muito Fácil a Médio; Draugr de Fácil a Muito Difícil; Vampiro de Difícil a Muito Difícil; Dwemer de Médio a Muito Difícil, com Centurião só em Difícil e Muito Difícil; Falmer e Chaurus de Médio a Difícil e só em dungeons; Bruxos e Renegados de Muito Fácil a Difícil; Dremora em Difícil; Atronachs, gigantes e bruxas-corvo de Médio a Difícil; fantasmas e trolls de Fácil a Difícil; espectros de gelo e fogos-fátuos em Fácil ou Médio.
- Dragões e Thalmor nunca aparecem como inimigos. Cão da morte continua excluído.
- **Muito Difícil** deixa de ser exclusivo de Sacerdote Dragão: entram também Dreadmere Crypt, Redwater Den, Haemar's Shame, Bloodlet Throne e Movarth's Lair (vampiros).
- Sedes de facções de jogadores não são dungeons e não recebem spawn: Castelo Volkihar (só o castelo), Gallows Rock, Driftshade Sanctuary, Salão dos Vigilantes, Santuário Interior do Vale Esquecido, além da proteção de Companheiros, Colégio, Dawnguard, Irmandade Sombria, Guilda dos Ladrões, Thalmor e Orphan Rock.
- Resultado em 234 perfis: 46 / 59 / 63 / 42 / 24 (19,7 / 25,2 / 26,9 / 17,9 / 10,3%). O Médio caiu porque 15 locais subiram para Difícil pelo piso de Centurião.

## Consequências
- (+) Um inimigo mantém sua progressão independentemente de quem olha, ataca ou o derrota.
- (+) Categoria e nível seguem uma distribuição verificável sobre os perfis disponíveis.
- (−) Muito Difícil permanece em 7,95%, abaixo da meta, porque está limitada a sacerdotes confirmados.
- (−) Doze perfis continuam sem âncora de baú identificada; isso não altera sua categoria, mas impede concluir a colocação do boss nesses casos.
