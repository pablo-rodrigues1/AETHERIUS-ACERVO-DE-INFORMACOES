---
titulo: Sistema de Doenças
tipo: sistema
status: ativo
fase: em-teste
responsaveis: [Melekyy, pablo-rodrigues1]
repositorio: "pacote: Aetherius-Doencas-SkyMP.zip → server/systems/aetherius-doencas"
depende_de: [../sobrenatural/README.md]
atualizado: 2026-12-12
tags: [doencas, skymp, contagio, pocoes, sobrenatural]
relacionados: [instalacao.md, guia-dev.md, diario.md, ../../07-guia-da-staff/doencas.md, ../sobrenatural/decisoes.md]
---

# Sistema de Doenças

## Resumo
> **12/12/2026:** auditoria reprovou a entrega 1.0.0 para o oficial; versão 2.0.0 entregue com as correções, conforme o [ADR-0072](../../03-decisoes/ADR-0072-contagio-passivo-um-vinculo-por-alvo.md). O contágio descrito abaixo vai mudar para "um vínculo por alvo" com templos como única zona segura.

Três doenças contagiosas do Aetherius RP para o SkyMP, passadas **de jogador sobrenatural para jogador comum** e depois entre jogadores. Cada uma reduz Vida/Magia/Vigor máximos com o tempo, deixa uma regeneração 50% mais lenta e tem um sintoma visível e audível por quem está perto. Cada doença tem a sua própria cura.

| Doença | Fonte | Sintoma (a cada 3 min) | Efeito próprio | Única cura |
|---|---|---|---|---|
| **Peste do Sangue** | Vampiro | Tosse (`IdleUncontrollableCough`) + som | Regeneração de Vida −50% | Poção de Curar Doença `0AE723` (Skyrim.esm) |
| **Agonia Pestilenta** | Lobisomem | Braços cruzados tremendo (`IdleWarmArms`) + enxame de insetos (`FXSprigganSwarmObject` `09AA42`, 6 s) + som de coceira | Regeneração de Vigor −50% | Goodberry `2844D3` (Triumvirate - Mage Archetypes.esp) |
| **Praga Louca** | Bruxa | Risada de louco (`IdleLaugh`) que todos ouvem; o doente ouve risos sinistros só na cabeça | Regeneração de Magia −50% | Medicina de Sathare `06B758` (Amol Village.esp) |

## Onde está o código
- Pacote: `Aetherius-Doencas-SkyMP.zip` entregue ao dev (pasta `aetherius-doencas`).
- Instalação: `server/systems/aetherius-doencas/`, ligado no `gamemode.js` por `bootstrap.cjs`.
- Pontos de entrada: `src/index.js` (servidor), `src/engine.js` (regras), `src/client.js` (perda de status, regeneração, aviso nativo, sintomas, poção), `src/sounds.js` + `assets/sons/` (gravações livres).
- Instalação passo a passo: [instalacao.md](instalacao.md). Funcionamento interno: [guia-dev.md](guia-dev.md).

## Funcionamento
1. **Contágio (sorteio único no primeiro contato a até 10 m):** jogador sobrenatural → 50% (passa a doença da sua maldição); jogador doente → 30%; jogador doente no Crítico → 50%. Ficar perto não sorteia de novo; afastar e voltar é contato novo (10 min por par). Com várias fontes por perto, cada uma tem o seu sorteio (no máximo um sorteio por alvo a cada 60 s). Golpe também sorteia. NPC vampiro/lobisomem/Corvo-Bruxa passa no golpe (50%). **Máscara:** qualquer máscara vestida pelo saudável ou pelo doente baixa qualquer chance de contágio para **10%** (`masks`; máscara = armadura cujo EditorID ou nome tem "mask", "máscara", "bandana" etc.; lista do load order com `tools/scan-mascaras.cjs`).
2. **Quem é sobrenatural:** pela keyword só do servidor do [Sobrenatural](../sobrenatural/decisoes.md) (`JogadorVampiro`, `JogadorLobisomem`, `JogadorBruxa`, `JogadorLordeVampiro`) via ponte `mp.__aetheriusSupernatural.keywordOf`; sem a ponte, vampiro pela raça vampírica e lobisomem pelo SkyTransform (`private.skyTransformAllowed`).
3. **Morte:** cair, virar fantasma ou renascer não cura e não devolve o status perdido; se o jogo zerar os modificadores ao renascer, o cliente reaplica a perda.
4. **Estágios** (só tempo online e vivo): Incubando 0–10 min → Infectado 10–25 min → Grave 25 min–1 h → Crítico 1 h+.
5. **Perda de status em degraus fixos (`steps`):** Vida/Magia/Vigor máximos caem para **80%** aos 10 min (fim da incubação), **60%** aos 25 min (Grave), **40%** aos 40 min e **20%** com 1 h (Crítico). Poções comuns recuperam Vida/Magia/Vigor normalmente, mas só até o máximo reduzido; o máximo só volta com a cura certa. Nunca mata.
6. **Sintoma:** a cada 3 min, animação vanilla + som gravado masculino/feminino, com direção (HRTF), distância, eco e intensidade crescente por estágio. A risada da Praga usa 4 cortes da voz do Cicero sorteados (masc. e fem.), gerados no próprio servidor a partir do `Skyrim - Voices_en0.bsa` (áudio da Bethesda não vai no pacote); sem eles, usa risadas livres (CC0).
7. **Aviso:** notificação nativa do Skyrim (canto superior) ao adoecer/piorar e a cada 5 min. Sem HUD fixo.
8. **Cura:** só o item da própria doença cura (tabela acima); o servidor confere o consumo pelo inventário. Item errado não cura. **2 dias (48 h, tempo real) de imunidade** depois da cura; passado o prazo, contato com doente volta a sortear normalmente.
9. **Comando ao vivo (só privado/teste):** com o seed de teste ligado, gravar `config/comando-teste.json` infecta, cura, cria bonecos vítimas ou toca um sintoma em ~2 s, sem reiniciar. Detalhes no [guia do dev](guia-dev.md).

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
| `diseases.*.steps` | 10 min → 0,8 · 25 min → 0,6 · 40 min → 0,4 · 1 h → 0,2 | Máximos de Vida/Magia/Vigor |
| `diseases.*.cureItems` | um item por doença | Única cura aceita |
| `diseases.*.regen` | 0,5 | Regeneração que sobra |
| `cough.intervalMs` / `notice.intervalMs` | 3 min / 5 min | Sintoma / aviso |
| `cure.immunityMs` | 48 h | Imunidade após a cura (tempo real) |
| `masks.chance` / `masks.who` | 0,1 / `both` | Contágio com máscara no saudável ou no doente |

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
- Teste com dois jogadores humanos no servidor oficial.
- Ponte `keywordOf` no `supernatural-service.js` do servidor oficial (trecho no guia do dev). Sem ela, bruxa não é reconhecida.
- Colocar Goodberry e Medicina de Sathare à venda ou no mundo (os plugins precisam estar no servidor e nos clientes).

## Limites conhecidos
- Idles que ficam sob `NPCIdleRoot` (como `idle_A_scratch_back` e `idle_A_swat_flies`) não tocam em jogadores no SkyMP; por isso a coceira usa `IdleWarmArms` + enxame.
- Áudio do jogo só toca depois que o jogador interage com a interface (chat), por política do navegador do SkyrimPlatform.
