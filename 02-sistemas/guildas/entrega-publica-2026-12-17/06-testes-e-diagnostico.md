---
titulo: Guildas — testes e diagnóstico
tipo: processo
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-17
tags: [guildas, skymp, servidor-publico, entrega]
relacionados: [README.md, ../README.md, ../diario.md]
---

# 6. Testes e diagnóstico

## Resumo

Testes automáticos (300 no privado), ferramentas, roteiro de teste com dois jogadores, mensagens do log e problemas conhecidos com solução. Parte da [entrega pública de 17/12/2026](README.md).


## Testes automáticos

Na pasta `servidor/systems/sky-guilds`:

```powershell
node --test tests/
```

São 300 testes. Eles usam um `mp` simulado (`tests/helpers`), não precisam do servidor ligado e não tocam no `data/` real.

No servidor privado, todos os 300 passam. Dentro do pacote, 2 dependem de arquivos do servidor privado e falham fora dele (resultado do pacote: 296 aprovados, 2 esperados). Isso é esperado:

| Teste | Por quê |
|---|---|
| `medallion-death.test.js` | Importa o sistema de Morte privado (`skymp-aetheriu-death`) por caminho relativo |
| `every permitted installed tome has a Portuguese title...` | Lê o catálogo de tomos instalado no servidor privado |

Antes de mudar código, rode os testes. Depois de mudar `src/ui.js` ou `src/ui-r44.js`, refaça o painel:
- `node tools/build-ui.cjs` gera `src/ui-compiled.json`.
- Monte de novo `dist-client/guilds-render.js`, que contém `window.skyGuildsR44=` (o `ui-r44.js` minificado) seguido de `window.AetheriusGuildsRender=` (o `ui-compiled.json`).

## Ferramentas (`tools/`)

| Ferramenta | Uso |
|---|---|
| `catalog.cjs <servidor>` | Gera o catálogo de tomos a partir dos plugins carregados |
| `preflight.cjs` | Confere configuração, plugins e referências antes de subir |
| `native-receipt-check.cjs`, `native-shared-check.cjs` | Testam o addon de recibos e o baú compartilhado num servidor temporário |
| `discover-*.cjs`, `build-*.cjs` | Geradores das configs das sedes, portas, falas e plugins. Normalmente não precisa rodar: a descoberta automática já faz isso na subida. |
| `build-ui.cjs` | Compila o painel |

As ferramentas que só serviam ao servidor privado de origem (instalação, entregas de teste e empacotamento) foram retiradas deste pacote. Algumas das que ficaram trazem caminhos do privado como exemplo (`C:/SkyrimPrivate-SkyMP/...`): passe os caminhos do seu servidor nos argumentos.

## Teste no jogo com dois jogadores

Faça com dois personagens: um líder (A) e um não membro (B).

1. A (Staff) nomeia A líder de uma guilda; A abre o painel (Y) e convida B; B aceita. Os dois veem B na aba Membros em menos de 1 segundo.
2. A tranca as portas da sede. B tenta passar e é bloqueado; A também. A destranca, e B passa.
3. B, depois de removido, ainda passa pela porta destrancada, mas não abre o Baú do Líder nem os coletivos.
4. A e B (membro) abrem o mesmo baú coletivo ao mesmo tempo. O que um põe, o outro vê; a aba Registros mostra quem fez.
5. Covil das Bruxas: quem não é Bruxa fica bloqueado mesmo com a porta destrancada.
6. Tributos: o líder define Whiterun 3000. Uma semana depois, aparece "Whiterun em débito".

## Mensagens do log

| Mensagem | Significado |
|---|---|
| `[SkyGuilds] portas da sede X: N portas em M passagens (a achadas agora, s sumiram, u ajustadas)` | Descoberta de portas na subida |
| `[SkyGuilds] baús coletivos da sede X: N (...)` | Descoberta de baús |
| `SKYGUILDS_INCOMPATIBLE` | Falta plugin, referência ou dependência. A mensagem diz qual. |
| `[SkyGuilds] poço de sacrifício: <ator> morreu e virou fantasma` | Poço das Bruxas |
| `[SkyGuilds] ativar ...`, `porta da sede ...`, `sede recusou ...` | Diagnóstico de ativação. São mensagens de depuração e podem ser removidas. |

## Problemas conhecidos e soluções

| Sintoma | Causa | Solução |
|---|---|---|
| Jogador entra em célula errada; porta leva para outro lugar | Ordem de plugins diferente entre servidor e jogo | Alinhar `loadOrder` do `server-settings.json` com o `loadorder.txt` |
| Abas Tributos, Gazuas e Manuscritos não aparecem | `guilds-render.js` velho no jogo | Copiar `dist-client/guilds-render.js` para `Data/Platform/UI/aetheriusui/modules/guilds/` |
| Portas e objetos do covil das Bruxas não respondem | `HAG - Occult Orphan Rock.esp` com flag ESL | Tirar a flag e carregar como plugin cheio |
| "Inventário ocupado" | Jogador em troca, roubo ou outra transação | Terminar a outra ação; o diário libera sozinho |
| Passagem Midden ↔ Exterior do Colégio fica bloqueada | A porta `58244` vem desativada no plugin (initiallyDisabled) | Comportamento correto do plugin; não é das Guildas |
| Porta da sede abre só no jogo e o servidor "perde" o jogador | Porta de carregamento sem `teleport:true` | A descoberta marca sozinha; em config manual, use `teleport:true` |
