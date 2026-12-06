---
titulo: Sincronização de combate NG em duas entregas atrás de flags
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-06
tags: [combate, sincronizacao, rede, protocolo]
relacionados: [../02-sistemas/combate-sync-ng/README.md, ../02-sistemas/gameplay-core/correcoes-de-dano.md]
---

# ADR-0058 — Sincronização de combate NG em duas entregas atrás de flags

## Resumo
O combate multiplayer passa a ter uma camada de sincronização NG em duas entregas testáveis separadamente: a Entrega 1 (C1–C8) e a Entrega 2, cumulativa, que acrescenta C9 (combo determinístico) e C10 (AMR/TDM). Os campos de protocolo são opcionais e todas as flags vêm desligadas.

## Contexto
Sintomas: teleportes durante o combate, golpes visuais sem dano, combos diferentes entre clientes e deslize de jogadores com True Directional Movement. A investigação mostrou causas distintas: pacotes UNRELIABLE sem ordem, sobrescrita de eventos, extrapolação agressiva, validação em posição atrasada, `CanHit` descontínuo e o graph da réplica decidindo o combo. Não é possível testar localmente; a validação acontece no servidor.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Patch único, tudo ligado | Simples de integrar | Sem rollback granular; difícil isolar regressões |
| Duas entregas atrás de flags, protocolo opcional | Ativação gradual, compatível com clientes antigos, rollback imediato | Mais código e documentação |
| Replicar o estado completo do graph | Fidelidade máxima | Custo e risco altos; depende de mods nativos |

## Decisão
Duas entregas, com a segunda cumulativa e testada só se a primeira for insuficiente. Campos novos vão no fim das mensagens, como opcionais, com `MpClientPlugin.dll` recompilada. Cada componente tem flag própria, desligada por padrão; com tudo desligado, o comportamento é idêntico ao atual. A referência é apenas o código oficial do servidor e do cliente: os repositórios externos AetheriusGameplayCore, AetheriusDamageSystem e SkyMP upstream/fork não são fonte desta demanda. A DLL `AetheriusSyncTap` é opcional na Entrega 1 e necessária para C9 e C10.

## Consequências
- (+) Ativação e rollback por componente; diagnóstico por telemetria antes de mudar regras.
- (+) Clientes antigos continuam funcionando com o servidor novo.
- (−) Exige distribuir a `MpClientPlugin.dll` nova e, na Entrega 2, a DLL SKSE, o overlay OAR e o behavior regenerado.
- (−) Toda validação depende de teste no servidor; ainda não há resultado em execução.
