---
titulo: "Investigação 19/11 — Morcego, limite de posição e relay"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-19
tags: ["sobrenatural","documentacao","investigacao"]
relacionados: ["../README.md"]
metadados_atualizados: 2026-12-01
---

# Investigação 19/11 — Morcego, limite de posição e relay

Autor Sol High. Revisão Gemini 4 Neon em `C:/Code/Aetherius - New Systems/Sobrenatural/docs/REVISAO-PODERES-VAMPIRO_neon.md`. Base bloqueada `827afe4`, correção `09c7767` e `01056e2` em `C:/Code/Aetherius - Servidor Local`.

A base calculava o ponto com Z fixo e chamava `mp.set(ator, 'locationalData', destino)` em `source/server/gamemode/supernatural/powers.js`. `LocationalDataBinding.cpp` aplicava `MpActor::Teleport`, que atualizava a posição no host e enviava a ordem ao dono. O cliente aplicava o teleporte posteriormente. A movimentação normal intermediária podia voltar à posição anterior porque `ActionListener.cpp::OnUpdateMovement` chama `SendToNeighbours` antes da validação padrão e a diferença de 128 unidades ficava abaixo da tolerância de 4.096. Manter a célula/mundo também deixa o ponto final atravessar superfícies internas e não resolve terreno.

A correção remove a escrita e aciona o grafo do jogador com os dois eventos do script original COTV. Só a posição que o cliente produz pelo movimento normal chega ao host. Antes de `SendToNeighbours`, o addon verifica a janela vinculada ao dono e aplica limite do deslocamento à posição de origem, valida o mundo/célula e rejeita ponto não finito. No teste de pacote, o ator parte de X=1, um pacote com X=157 alcança B e X=260 excede o raio de 256 a partir da origem. O pacote excedente fica fora das réplicas e somente A recebe correção para a última posição aceita. Outro pacote com slot de plugin inexistente é descartado sem resolver uma FormDesc a partir da entrada cliente. O teste nativo passou com 11 asserções. O teste foi adicionado em `source/unit/PartOne_MovementTest.cpp`, distribuído no patch 026. O teste Node verifica a chamada a dois snippets, a ausência de uma escrita de coordenadas, as recusas por política/addon/recarga e a ausência de autorização após falha de commit. Ver [Etapa 3](../ETAPA-3_vampirismo-mecanicas.md) para o resultado de build e validação. Root motion, colisão real, alcance e latência seguem para homologação no motor.
