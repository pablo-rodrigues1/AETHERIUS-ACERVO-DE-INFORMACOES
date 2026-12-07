---
titulo: Tema externo e janela compacta do launcher
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [Sol]
atualizado: 2026-12-07
tags: [launcher, tauri]
relacionados: [../02-sistemas/launcher/README.md]
---

# ADR-0067 — Tema externo e janela compacta do launcher

## Resumo

A autenticação abre em uma janela compacta de 380 × 420. Após o login, a janela principal centralizada abre em 1280 × 720 e carrega a campanha.

## Contexto

A Staff precisa trocar a campanha sem distribuir um novo executável. O login deve abrir rapidamente com a área de formulário e sem reprodução de música.

## Opções consideradas

| Opção | Prós | Contras |
|---|---|---|
| Mídia sempre embutida | Funciona com um único arquivo | Cada campanha exige recompilação |
| Tema local com fallback embutido | Edição simples e recuperação automática | A mídia personalizada acompanha o executável |

## Decisão

Ler o tema JSON e as mídias validadas em uma pasta ao lado do executável. A imagem e a trilha padrão continuam integradas. A tela autenticada toca a trilha em loop, com controle de silêncio persistente. A janela voltou ao tamanho compacto ao sair da conta.

## Consequências

- A equipe pode editar a campanha e reabrir o aplicativo.
- A aparência personalizada depende de distribuir os arquivos de tema junto à instalação.
