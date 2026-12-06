---
titulo: Combat Sync NG — entregas e componentes
tipo: sistema
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-06
tags: [combate, sincronizacao, componentes]
relacionados: [README.md, diario.md]
---

# Combat Sync NG — entregas e componentes

## Resumo
Lista dos componentes C1–C10, o problema que cada um resolve e onde atua. C1–C8 formam a Entrega 1; C9 e C10 entram na Entrega 2, que é cumulativa.

## Componentes

| # | Nome | Problema atacado | Onde |
|---|---|---|---|
| C1 | Telemetria e linha temporal | Faltava série temporal de movimento e trace no cliente | Cliente (JSONL), servidor (CombatProbe), relógio calibrado |
| C2 | Sequência e horário | Pacotes atrasados aplicados como novos (`numChanges` comparado por igualdade) | `UpdateMovement`/`UpdateAnimation` ganham `seq`, `seqEpoch`, `clientTimeMs` |
| C3 | Fila de eventos de animação | Só o último evento do frame era enviado; perda em UNRELIABLE | Lote com redundância; canal confiável para eventos críticos |
| C4 | Filtro de ataques remotos | Autorização sem contagem nem validade; filtro só por "attack" no nome | Padrões configuráveis (vanilla, BFCO NG, For Honor, SCAR) |
| C5 | Movimento suavizado | Extrapolação de 200 ms e velocidade crescente com o erro | Buffer de interpolação, teto de velocidade, sem extrapolar em ataque |
| C6 | Validação de hit | Alcance medido na posição atrasada; `CanHit` descontínuo; power attack rebaixado | Compensação de lag, `swingId`, evidência configurável, Papyrus `OnHit` depois da validação |
| C7 | Defesa | NPC hospedado nunca bloqueia; escudo = qualquer ARMO | `BlockStateNG`, escudo por tipo |
| C8 | Vida no observador | Suavização fixa de 25% por pacote | Fator configurável |
| C9 | Combo determinístico | Mesmo input gera combos diferentes entre telas | Descritor por golpe, manifesto de 4.198 entradas, condição OAR, bloqueio do SCAR nas réplicas, patch Pandora |
| C10 | AMR e TDM | Deslize do TDM (360°, sprint 360°) e briga entre AMR e correção de rede | Bloco `motionNG`, snapshot único, escritor único de pose, modos AMR `residual`/`network` |

## Causa do deslize do TDM (C10)
O TDM gira o corpo e alimenta o graph com "andar para a frente". A réplica recebia só posição, yaw, velocidade escalar e modo; a passada vinha do graph dela, e o estado de sprint era aplicado antes da posição atrasada do buffer. Resultado: passada frontal ou parada enquanto a réplica é deslocada de lado. O C10 envia velocidade X/Y e variáveis do graph e aplica tudo no mesmo instante de render.

## Achados relevantes
- O hook de `sendAnimationEvent` vê pedidos de ataque, power, bash e bloqueio, mas não as annotations internas (`BFCO_NextIsAttack*`, `SCAR_ComboStart`).
- `MovementValidation` só recusa saltos de 4.096 u ou mais e troca de célula; não explica saltos curtos de combate.
- O Papyrus `OnHit` disparava antes de qualquer validação.
- Há 169 configs OAR com variantes aleatórias nos addons NPC do For Honor Reforged.
- Quase todos os golpes For Honor/BFCO têm deslocamento AMR (mediana de ~122 u, p95 de 320 u).
- `sprintbehavior.hkx` do perfil PERFORMANCE só tem clips frontais.

## Ordem de teste recomendada
1. Entrega 1, ligando C1 → C2 → C3/C4 → C5 → C6 → C7/C8, uma flag por vez.
2. Se os combos continuarem divergentes ou houver deslize: Entrega 2, conforme o plano de testes dela (C10 para o deslize, C9 para o combo).
