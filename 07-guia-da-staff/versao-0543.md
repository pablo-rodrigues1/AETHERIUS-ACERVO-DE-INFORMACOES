---
titulo: Teste de desempenho da candidata v0.54.3
tipo: guia-staff
status: rascunho
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-21
tags: [staff, desempenho, inventario, inimigos]
fonte_tecnica: [../02-sistemas/gameplay-core/README.md]
relacionados: [progresso.md, glossario.md]
---

# ⚠️ Candidata v0.54.3 — MEDIDOR DE FPS LIGADO PARA TODOS NO TESTE

> **Atenção! A versão já está publicada. Aguarde a atualização do servidor e a liberação do teste.** O medidor pode deixar a imagem menos fluida. Ele grava os registros no seu computador e não envia nada automaticamente. A equipe prevê desligá-lo na versão seguinte.

## Em uma frase

Quando o teste for liberado, a equipe vai precisar de dois arquivos da mesma partida e de um relato curto para investigar as travadas.

## Como funciona

1. Confirme que está usando a v0.54.3 de teste. Jogue normalmente por cerca de 10 minutos.
2. Anote onde estava, o que fazia e se o jogo ficou **melhor, igual ou pior** que na versão anterior.
3. Feche o jogo. Procure os dois arquivos da tabela abaixo.
4. Confira se os registros contêm dados pessoais. Oculte esses dados antes de enviar os dois arquivos e o relato à Staff por um canal privado de atendimento.

## Exemplo prático

> “Passei pelo portão de Whiterun e abri o inventário. A imagem travou na entrada da cidade. Ficou pior que na versão anterior.”

## Tabela rápida

| Arquivo para enviar | Onde procurar |
|---|---|
| `aetherius-frame-watchdog.jsonl` | Na pasta do Mod Organizer, abra `overwrite\Platform\Logs` |
| `HitchHunter_Report_With_Fixes.log` | Abra `Documentos\My Games\Skyrim Special Edition\SKSE` |

## Perguntas comuns de jogadores

- **O que é FPS?** É a quantidade de imagens exibidas por segundo. Quando ela cai, os movimentos podem parecer entrecortados.
- **E se faltar um arquivo?** Avise a Staff de qual faltou e informe a pasta em que procurou.
- **As travadas já foram resolvidas?** A causa ainda está em investigação. Falta medir o efeito das mudanças em jogo.
- **Por que o inventário fechou ao destruir um item?** O jogo tenta fechar a lista antes de enviar o pedido. Se ela continuar aberta por três segundos, o pedido é cancelado. Aguarde a resposta e confira a quantidade antes de tentar de novo.

## O que a Staff pode e não pode fazer

- No teste, use itens descartáveis. Confira a quantidade após entrar de novo e registre se o jogo fechar sozinho.
- Com dois jogadores, confira se quem chegou depois vê a aura do chefe. Ao mirar, procure o nome e o nível uma única vez. No corpo deve ficar só o nome.
- Observe se coelhos, raposas e cervos fogem e se cabras, alces, mamutes, horkers e gigantes raros só atacam após provocação.
- Registre se um inimigo preso volta a lutar ou muda de lugar de repente diante de alguém. Se o Titã estiver ativo, confira a reação ao primeiro golpe.
- Não publique os arquivos em canais abertos nem peça a pasta inteira. Evite prometer ganho de FPS ou garantir que o jogo deixou de fechar sozinho.

## Quer o detalhe técnico?

Veja o [registro da candidata no GameplayCore](../02-sistemas/gameplay-core/README.md#candidata-v0543).
