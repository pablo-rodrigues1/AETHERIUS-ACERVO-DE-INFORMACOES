---
titulo: Sincronização de Combate NG (Combat Sync NG)
tipo: sistema
status: ativo
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1]
repositorio: "Local (sem repositório): pasta ENTREGA_AetheriusCombatSystemNG_2026-12-06, patches sobre aetherius-server e aetherius-client oficiais (revisão ATUALIZADO)"
depende_de: [../gameplay-core/correcoes-de-dano.md, ../sincronizacao-de-npcs/README.md]
atualizado: 2026-12-06
tags: [combate, sincronizacao, rede, bfco, scar, oar, precision, amr, tdm, servidor, cliente]
relacionados: [diario.md, entregas-e-componentes.md, ../../03-decisoes/ADR-0058-sincronizacao-de-combate-ng.md, ../../07-guia-da-staff/combate-sincronizado.md, ../gameplay-core/correcoes-de-dano.md, ../sincronizacao-de-npcs/README.md]
---

# Sincronização de Combate NG (Combat Sync NG)

## Resumo
Camada nova de sincronização de combate entre clientes e servidor: movimento, animações de ataque, golpes, bloqueio e vida exibida de jogadores e NPCs remotos. Ataca os teleportes aparentes, os golpes visuais sem dano, os combos diferentes entre telas e o deslize causado pelo True Directional Movement. Tudo fica atrás de flags desligadas por padrão. **Nada foi testado em execução**: a validação será feita no servidor pelo dev integrador.

## Onde está o código
- Pasta de entrega local `ENTREGA_AetheriusCombatSystemNG_2026-12-06/`, com duas entregas autossuficientes: código editado, patches, manifesto com SHA-256, configuração, testes, binários Release de referência e documentação de integração, compilação, testes no servidor, telemetria, correções e rollback.
- Base: código oficial do servidor e do cliente (revisão `ATUALIZADO`). Não usar os repositórios externos AetheriusGameplayCore, AetheriusDamageSystem nem SkyMP upstream/fork como referência desta demanda.
- Pontos de entrada:
  - cliente: `client/src/syncng/`;
  - servidor: `server/cpp/server_guest_lib/aetherius_combat/syncng/`;
  - mensagens: `server/cpp/messages/` (exigem recompilar `MpClientPlugin.dll`);
  - DLL SKSE: `AetheriusSyncTap` (opcional na Entrega 1, necessária para C9 e C10).
- Detalhes por componente: [entregas-e-componentes.md](entregas-e-componentes.md).

## Escopo
- **Inclui:** entrega de eventos e pacotes (sequência, ordem, perda), movimento suavizado da réplica, filtro de ataques remotos, validação de hit com compensação de latência e cooldown por golpe, bloqueio de NPC hospedado, vida exibida, combo determinístico (mesmo HKX nas duas telas) e coordenação com AMR e TDM.
- **Não inclui:** alterar a instalação de mods (BFCO NG, SCAR, OAR, Precision, AMR, TDM), mudar fórmulas de dano ou publicar em produção.

## Funcionamento

```mermaid
flowchart LR
  A[Cliente atacante] -- "UpdateMovement / UpdateAnimation com seq, clientTimeMs, ng, comboNG, motionNG" --> S[Servidor]
  S -- repasse --> O[Cliente observador]
  A -- "OnHit com swingId" --> S
  S -- "alcance retroativo, swing, bloqueio" --> D[Dano]
  O -- "buffer C5, filtro C4, replay C9 e C10" --> R[Réplica na tela]
```

| Entrega | Componentes | Quando testar |
|---|---|---|
| Entrega 1 — SyncNG | C1–C8 | Primeiro |
| Entrega 2 — Combo Determinístico | C1–C8, C9 (combo) e C10 (AMR/TDM); cumulativa | Só se a Entrega 1 for insuficiente |

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| `aetheriusCombat.syncNG.*` (servidor) | todos `false` | Uma flag por componente; ausente equivale a desligado. |
| `combat-sync-ng.json` (cliente) | todos `false` | Espelha as flags no cliente. |
| `CanHit` legado | `0,605 / s` se s ≤ 0,75; `0,77 / s` se s > 0,75 | `s` = velocidade WEAP, resultado em segundos. Salto de +220 ms logo acima de 0,75. Substituído por cooldown por golpe quando há `swingId`. |
| Meta de deslize (C10) | erro angular da passada p95 ≤ 15°; erro de velocidade ≤ 20% | Critério de aceitação medido pela telemetria. |
| Meta de combo (C9) | 100% dos golpes com o mesmo HKX | Paridade de sequência por par atacante/observador. |

## Dependências
| Depende de | Por quê |
|---|---|
| [Correções de dano](../gameplay-core/correcoes-de-dano.md) | C6 lê e estende `aetheriusCombatFixes` (`powerAttackEvidence`, `meleeReach` etc.) e a cadeia de validação de hit. |
| [Sincronização de NPCs](../sincronizacao-de-npcs/README.md) | C4 e C7 dependem do hosting de NPC; a troca de host reinicia os streams de sequência. |
| `MpClientPlugin.dll` | Campos novos só trafegam com a DLL recompilada junto do cliente. |

## Decisões relacionadas
- [ADR-0058 — Sincronização de combate NG](../../03-decisoes/ADR-0058-sincronizacao-de-combate-ng.md)

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Teste em execução no servidor, com ativação gradual por flag seguindo o plano de testes de cada entrega.
- Confirmar no servidor: `BFCO.dll` do NG, eventos do For Honor, keyword de escudo, resolução de `Date.now()`, ABI da DLL com OAR 3.1.6 e SCAR 2.0.1, passadas disponíveis no graph das réplicas.
- Sprint lateral ou traseiro com target lock não tem clip no perfil PERFORMANCE (só frontal); é recusado com fallback documentado.
- Compilar `AetheriusSyncTap.dll` (CommonLibSSE-NG e headers OAR/SCAR) e o patch do Pandora no ambiente oficial.
