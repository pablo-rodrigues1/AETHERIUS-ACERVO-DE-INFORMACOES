---
titulo: Diário da Sincronização de NPCs
tipo: historico
status: ativo
responsaveis: [kdu]
atualizado: 2026-12-21
tags: [diario, npc]
relacionados: [README.md]
---

# Diário da Sincronização de NPCs

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-21 — Impacto previsto da candidata v0.54.3

Simular rota bloqueada e troca de hospedeiro. Conferir combate livre após falha e ausência de retorno visível. A correção de descarte do cliente é restrita às cópias de depuração. [Teste em jogo pendente, sem implantação](../gameplay-core/README.md#candidata-v0543).

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- T2 interrompe o retorno com golpe admitido. C1 ignora atores descarregados e protege a reserva da sala vazia. A falha de montaria não comprova a causa da queda de Hjaalmarch.
- Próximo passo — Repetir o trajeto perto de Ustengrav e acompanhar dez ciclos de retorno com dois jogadores.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-06, impacto do Combat Sync NG (pablo-rodrigues1 / Claude)

- **Impacto:** o novo sistema [Sincronização de Combate NG](../combate-sync-ng/README.md) toca o hosting de NPCs: streams de sequência reiniciam na troca de host (C2), o filtro de ataques remotos limpa autorizações na troca de hosting (C4) e o bloqueio passa a valer para NPC hospedado (C7). Não altera a criação/destruição de NPCs investigada aqui. Tudo atrás de flags `aetheriusCombat.syncNG.*`, desligadas por padrão; com elas desligadas, o comportamento atual é preservado.
- **Recomendação:** combinar com pablo-rodrigues1 antes de mexer nos mesmos pontos ou ligar as flags no oficial.
- **Decisão:** [ADR-0058](../../03-decisoes/ADR-0058-sincronizacao-de-combate-ng.md).

## 2026-11-15, impacto do complemento de conjuração (Melekyy / Codex)

- **Impacto:** a [adaptação de conjuração](../gameplay-core/conjuracao.md) limita seus guardas aos modelos autorizados de criaturas conjuradas. Preserva o descarte/estacionamento anterior e a limpeza dos outros NPCs; não declara corrigida a investigação geral de NPCs travando.
- **Evidência:** trecho recuperado do renderer mostrou callback síncrono ignorado antes da atribuição de identidade. O caso foi coberto por teste; a adaptação oficial completa ainda requer a revisão fonte e homologação. Privado com acompanhamento e duas criaturas confirmado pelo usuário.
- **Próximo:** conferir os pontos de criação, host e destruição ao integrar no cliente oficial; manter a investigação de kdu independente.

## 2026-11-14 (kdu / Claude Opus 5.5)
- **Feito:** análise do teste da sala de dano (13/11): inimigos em laço, arqueiro sem reagir, guerreiro só bloqueando. Numa reprodução do Kdu (13/11), o cliente apagou e recriou o mesmo NPC a cada ~5,6 s pelo caminho `formView.destroy`. Cliente do kit de teste v19 instrumentado: grava em `Data\Platform\Logs\aetherius-cliente-logs.txt` o motivo de cada destruição de NPC, as mensagens de hospedagem (`HOST-START`), animações de ataque bloqueadas e pedidos de hospedagem por NPC parado. O script de coleta do kit junta esse arquivo.
- **Descartado:** o NPC de apoio da sala de teste não é a causa (ele foi tirado da sala durante a luta no v19, só para isolar o teste). A sala de teste e o NPC de apoio são só do ambiente de teste local; não vão para o servidor oficial.
- **Próximo:** reproduzir com o v19, ler os motivos no log e corrigir o ponto certo no cliente.
- **Bloqueios:** aguardando reprodução com o cliente instrumentado.
