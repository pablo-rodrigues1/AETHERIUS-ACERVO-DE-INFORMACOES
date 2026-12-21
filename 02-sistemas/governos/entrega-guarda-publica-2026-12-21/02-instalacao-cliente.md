---
titulo: Guarda — instalação no cliente
tipo: guia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, governos, skymp, servidor-publico, entrega]
relacionados: [README.md, 01-instalacao-servidor.md, 07-pendencia-carroca.md]
---


# Instalação da Guarda no cliente

## Resumo

O cliente recebe um arquivo de interface alterado. O restante do código da Guarda é enviado pelo servidor quando o jogador conecta. Parte da [entrega de 21/12/2026](README.md).

## Interface

| Arquivo em `aetherius-client` | Alteração |
|---|---|
| `client/ui-core/modules/house/house-render.js` | Mostra o serviço na aba Guarda e o renderizador `AetheriusGuardDutyRender` |

O `house-module.js` e o `aetheriusUiSystem.ts` não mudam. A rota de Casas já leva o modelo e as ações.

Publique pelo processo normal de versão e manifesto. Um cliente antigo continua abrindo Casas, sem os botões do serviço.

## Plugins

| Plugin | Situação |
|---|---|
| `Skyrim.esm` | Obrigatório; tem a carroça provisória, o baú e o cavalo |
| `EnemyModsGhostshelfKeep.esp` | Porta dos Alquimistas; sem ele, o servidor avisa e o destino não existe no mundo |

A Guarda não traz plugin próprio. O modelo final da carroça pode exigir um, conforme a [pendência](07-pendencia-carroca.md).

A pose de segurar o baú usa `OffsetCarryMQ201DrinkTray`, e a do posto usa `IdleHandsBehindBack`. As duas precisam funcionar no conjunto de animações distribuído aos jogadores.

## Teclas

| Tecla | Quando | O que faz |
|---|---|---|
| E (Ativar do jogo) | Banco, porta, baú ou carroça | Interage |
| X | Com o baú na mão | Solta o baú |
| G, por padrão | Guarda perto e de frente | Algema ou solta |
| W, S, A, D e Shift | Conduzindo | Dirige a carroça |

As teclas são ignoradas com um painel aberto.

### Conflito da tecla G

No público, G também abre o grupo do SkySocial. A Guarda lê o código da tecla em `sp.storage.aetheriusKeybinds.cuff` e, sem esse valor, usa 34 (G).

O dev precisa escolher uma das opções antes de abrir aos jogadores:

1. Acrescentar `cuff` às teclas do launcher com outro padrão. É a opção recomendada, porque preserva o costume do grupo.
2. Manter G nas algemas e mudar o padrão da tecla do grupo.

### Tecla E perto de jogadores

O SkySocial também usa E para interagir com pessoas. Teste E na carroça com outro jogador ao lado, porque os dois sistemas podem responder.
