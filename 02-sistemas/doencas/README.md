---
titulo: Sistema de Doenças
tipo: sistema
status: ativo
fase: em-teste
responsaveis: [Melekyy]
repositorio: "pacote: Aetherius-Doencas-SkyMP.zip → server/systems/aetherius-doencas"
depende_de: [../sobrenatural/README.md]
atualizado: 2026-12-09
tags: [doencas, skymp, contagio, pocoes, sobrenatural]
relacionados: [guia-dev.md, diario.md, ../../07-guia-da-staff/doencas.md, ../sobrenatural/decisoes.md]
---

# Sistema de Doenças

## Resumo
Três doenças contagiosas do Aetherius RP para o SkyMP, passadas **de jogador sobrenatural para jogador comum** e depois entre jogadores. Cada uma reduz Vida/Magia/Vigor máximos com o tempo, deixa uma regeneração 50% mais lenta e tem um sintoma visível e audível por quem está perto. Cura com Poção de Curar Doença.

| Doença | Fonte | Sintoma (a cada 3 min) | Efeito próprio |
|---|---|---|---|
| **Peste do Sangue** | Vampiro | Tosse | Regeneração de Vida −50% |
| **Agonia Pestilenta** | Lobisomem | Se coçar (`IdleScratching` e variações) | Regeneração de Vigor −50% |
| **Praga Louca** | Bruxa | Risos macabros; o doente ouve ecos alucinados ao redor | Regeneração de Magia −50% |

## Onde está o código
- Pacote: `Aetherius-Doencas-SkyMP.zip` entregue ao dev (pasta `aetherius-doencas`).
- Instalação: `server/systems/aetherius-doencas/`, ligado no `gamemode.js` por `bootstrap.cjs`.
- Pontos de entrada: `src/index.js` (servidor), `src/engine.js` (regras), `src/client.js` (perda de status, regeneração, aviso nativo, sintomas, poção), `src/sounds.js` + `assets/sons/` (gravações livres).
- Passo a passo: [guia-dev.md](guia-dev.md).

## Funcionamento
1. **Contágio (sorteio único no primeiro contato a até 10 m):** jogador sobrenatural → 50% (passa a doença da sua maldição); jogador doente → 30%; jogador doente no Crítico → 50%. Ficar perto não sorteia de novo; afastar e voltar é contato novo (10 min por par). Golpe também sorteia. NPC vampiro/lobisomem/Corvo-Bruxa passa no golpe (50%).
2. **Quem é sobrenatural:** pela keyword só do servidor do [Sobrenatural](../sobrenatural/decisoes.md) (`JogadorVampiro`, `JogadorLobisomem`, `JogadorBruxa`, `JogadorLordeVampiro`) via ponte `mp.__aetheriusSupernatural.keywordOf`; sem a ponte, vampiro pela raça vampírica e lobisomem pelo SkyTransform (`private.skyTransformAllowed`).
3. **Estágios** (só tempo online e vivo): Incubando 0–10 min → Infectado 10–25 min → Grave 25 min–1 h → Crítico 1 h+.
4. **Perda de status:** máximos caem para 75% ao fim da incubação e mais 25% a cada 5 min, piso 40%; no Crítico caem para **20%**. Nunca mata.
5. **Sintoma:** a cada 3 min, animação vanilla + som gravado masculino/feminino, com direção (HRTF), distância, eco e intensidade crescente por estágio.
6. **Aviso:** notificação nativa do Skyrim (canto superior) ao adoecer/piorar e a cada 5 min. Sem HUD fixo.
7. **Cura:** poção com efeito Cure Disease (`000AE723`), conferida no inventário pelo servidor. 30 min de imunidade.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| `contagion.directChance` | 0,5 | Jogador/NPC sobrenatural |
| `contagion.playerChance` | 0,3 | Jogador doente |
| `contagion.critical` | 0,5 / 10 m | Jogador no Crítico |
| `contagion.radiusMeters` / `exposureMs` | 10 m / 0 | Sorteio no primeiro contato |
| `contagion.pairCooldownMs` / `targetCooldownMs` / `hitCooldownMs` | 10 min / 60 s / 60 s | Limites |
| `incubationMs` / `tickMs` | 10 min / 5 min | Ritmo |
| `severeMs` / `criticalMs` | 25 min / 1 h | Estágios |
| Multiplicador | `max(0,4; 0,75^etapas)`; Crítico 0,2 | Máximos de Vida/Magia/Vigor |
| `diseases.*.regen` | 0,5 | Regeneração que sobra |
| `cough.intervalMs` / `notice.intervalMs` | 3 min / 5 min | Sintoma / aviso |
| `cure.immunityMs` | 30 min | Imunidade |

## Dependências
| Depende de | Por quê |
|---|---|
| [Sobrenatural](../sobrenatural/README.md) | Keyword de maldição do jogador (ponte `keywordOf`, só servidor) |
| SkyTransform (privado) | Lobisomem sem a ponte |
| Sistema de Morte (`skymp-aetheriu-death`) | Relógio pausa caído/fantasma; gancho de golpe encadeado |

## Decisões relacionadas
- Uma doença por personagem, sem empilhar.
- 3 doenças, regeneração −50%, Crítico 1 h/20%/50% a 10 m e sorteio no primeiro contato a 10 m: pedidos de Melekyy em 08/12/2026.
- Keyword de maldição nunca vai ao cliente (regra do Sobrenatural); a doença só a lê no servidor.

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Teste com dois jogadores humanos no privado.
- Ponte `keywordOf` no `supernatural-service.js` do servidor oficial (trecho no guia do dev). Sem ela, bruxa não é reconhecida.
- Conferir em jogo se `IdleScratching`, `IdleLaugh` e `IdleCiceroAgitated` tocam em jogadores no SkyMP.
