---
titulo: Combate sincronizado (o que muda na luta entre jogadores)
tipo: guia-staff
status: rascunho
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-06
tags: [staff, combate]
fonte_tecnica: [../02-sistemas/combate-sync-ng/README.md]
relacionados: [progresso.md]
---

# Combate sincronizado

## Em uma frase
É uma melhoria para que, numa luta, cada jogador veja o outro fazendo exatamente o que ele está fazendo, e para que o golpe que acerta na tela cause dano de verdade.

## Como funciona
- O jogo passa a enviar movimentos e ataques de forma organizada, sem perder nem embaralhar golpes.
- O outro jogador aparece andando de forma suave, sem "teleportar" nem deslizar.
- O servidor confere o golpe pela posição em que o alvo estava no momento do ataque, compensando a internet.
- Numa segunda etapa, o combo fica igual nas duas telas: se você fizer esquerdo, esquerdo e direito, o outro vê os mesmos três golpes.
- Tudo vem desligado e será ligado aos poucos no servidor, uma parte por vez.

## Exemplo prático
> Um jogador corre de lado com a câmera livre e ataca duas vezes. Antes, quem assistia via o boneco deslizando e às vezes um golpe diferente. Com o sistema ligado, o boneco corre com a passada certa e os dois golpes aparecem iguais.

## Tabela rápida
| Situação | Antes | Depois (quando ligado) |
|---|---|---|
| Jogador "teleportando" no combate | Acontecia | Movimento suave |
| Golpe acerta na tela mas não dá dano | Acontecia | Servidor confere na posição certa |
| Combo diferente em cada tela | Acontecia | Mesmo combo (segunda etapa) |
| Boneco deslizando ao correr de lado | Acontecia | Passada acompanha o movimento |
| NPC que não bloqueia | Acontecia | Bloqueio passa a valer |

## Perguntas comuns de jogadores
- **Já está no servidor?** Ainda não. Está pronto para teste e será ligado por etapas.
- **Vai mudar o dano das armas?** Não. Muda como o golpe é conferido, não quanto ele tira.
- **Vou precisar atualizar algo?** Sim. Quando for ativado, haverá atualização do cliente.

## O que a Staff pode e não pode fazer
- **Pode:** anotar quando e onde aparecem teleportes, golpes sem dano ou combos diferentes durante os testes.
- **Não pode:** ligar ou desligar partes do sistema; isso é feito pelo dev, seguindo o plano de testes.

## Quer o detalhe técnico?
Veja [Sincronização de Combate NG](../02-sistemas/combate-sync-ng/README.md).
