---
titulo: Sistema de Doenças
tipo: sistema
status: ativo
fase: em-teste
responsaveis: [Melekyy]
repositorio: "pacote: Aetherius-Doencas-SkyMP.zip → server/systems/aetherius-doencas"
depende_de: [../sobrenatural/README.md]
atualizado: 2026-12-08
tags: [doencas, skymp, contagio, pocoes, sobrenatural]
relacionados: [guia-dev.md, diario.md, ../../07-guia-da-staff/doencas.md]
---

# Sistema de Doenças

## Resumo
Doença contagiosa do Aetherius RP para o SkyMP: pega por golpe de vampiro ou lobisomem (50%) e entre jogadores (30%), reduz Vida/Magia/Vigor com o tempo, faz o doente tossir a cada 3 minutos para todos ouvirem e é curada com poção. Substitui a parte de doença do candidato ACS, sem depender de adaptadores que não existiam no servidor.

## Onde está o código
- Pacote: `Aetherius-Doencas-SkyMP.zip` entregue ao dev (pasta `aetherius-doencas`).
- Instalação: `server/systems/aetherius-doencas/`, ligado no `gamemode.js` por `bootstrap.cjs`.
- Pontos de entrada: `src/index.js` (servidor), `src/engine.js` (regras), `src/client.js` (perda de status, HUD, tosse, poção).
- Passo a passo: [guia-dev.md](guia-dev.md).

## Escopo
- Inclui: contágio direto e entre jogadores, estágios, perda de status persistente, cura por poção com imunidade, tosse masculina e feminina, API de admin e seed de teste do privado.
- Não inclui: influência territorial, rituais e purificação do ACS; concessão de maldições (é do Sobrenatural).

## Funcionamento
1. **Contágio direto (50%)**: golpe de NPC com keyword `Vampire` ou raça de lobisomem/Lorde Vampiro, ou de jogador com keyword privada `JogadorVampiro`, `JogadorLobisomem` ou `JogadorLordeVampiro` (via `mp.__aetheriusSupernatural`).
2. **Entre jogadores (30%)**: 15 s seguidos a até 3 m de um infectado, ou golpe de um infectado. Só depois da incubação.
3. **Estágios** contam só tempo online e vivo: Incubando (0–10 min) → Infectado (10–25) → Grave (25–40) → Crítico.
4. **Perda de status**: −25% dos máximos ao fim da incubação e de novo a cada 5 min, com piso de 40%. Persistente em logout, morte e reinício. Nunca mata: cura o mesmo valor antes de reduzir o máximo.
5. **Tosse**: a cada 3 min de doença ativa. Todos os clientes com o doente carregado tocam o idle vanilla `IdleUncontrollableCough` e uma tosse grave (masculino) ou aguda (feminino), mais baixa com a distância.
6. **Cura**: poção com efeito Cure Disease (Poção de Curar Doença, `000AE723`). O servidor confere o inventário. Dá 30 min de imunidade.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| `contagion.directChance` | 0,5 | Golpe de vampiro/lobisomem |
| `contagion.playerChance` | 0,3 | Entre jogadores |
| `contagion.radiusMeters` | 3 m (70 unidades/m) | Alcance da proximidade |
| `contagion.exposureMs` | 15 s | Exposição para rolar |
| `contagion.hitCooldownMs` | 60 s | Uma rolagem por golpe por vítima |
| `contagion.pairCooldownMs` / `targetCooldownMs` | 10 min / 60 s | Limites da proximidade |
| `incubationMs` / `tickMs` | 10 min / 5 min | Ritmo |
| Multiplicador | `max(0,4; 0,75^etapas)` | Máximos de Vida/Magia/Vigor |
| `cure.immunityMs` | 30 min | Imunidade após cura |
| `cough.intervalMs` | 3 min | Tosse |

## Dependências
| Depende de | Por quê |
|---|---|
| [Sobrenatural](../sobrenatural/README.md) | Keywords privadas de jogador vampiro/lobisomem (opcional; sem a ponte, só NPCs e infectados transmitem) |
| Sistema de Morte (`skymp-aetheriu-death`) | Relógio pausa caído/fantasma; gancho de golpe encadeado |

## Decisões relacionadas
- Uma doença por personagem, sem empilhar; bruxas não são fonte (herdado do ACS).
- Chances 50%/30% pedidas por Melekyy em 08/12/2026 (o ACS propunha 70%/30%).

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Teste com dois jogadores humanos no privado.
- Som de tosse gravado: os masters do Skyrim não têm tosse humana; hoje é sintetizada no navegador do SkyMP.
- Ponte do Sobrenatural (`keywordOf`) ainda não carregada no privado.
