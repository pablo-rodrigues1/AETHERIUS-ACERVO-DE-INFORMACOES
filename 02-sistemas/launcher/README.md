---
titulo: Launcher Aetherius Roleplay
tipo: sistema
status: ativo
fase: em-teste
responsaveis: [Sol]
repositorio: https://github.com/AetheriusRP/aetherius-launcher
depende_de: []
atualizado: 2026-12-07
tags: [launcher, tauri, windows]
relacionados: [../northstar/README.md]
---

# Launcher Aetherius Roleplay

## Resumo

O aplicativo Windows autentica a conta do Aetherius, prepara a instalação do Skyrim e inicia o jogo. A tela inicial passa a apresentar o tema do evento de lançamento.

## Onde está o código

- [Repositório do launcher](https://github.com/AetheriusRP/aetherius-launcher).
- Redesign preparado em cópia local isolada. Entradas em src/App.tsx, src/Components/Home.tsx e src-tauri/src/lib.rs.

## Escopo e funcionamento

A campanha “Um novo amanhecer” tem fundo estático ou em vídeo e trilha em loop. Ao abrir, o launcher procura tema/tema.json ao lado do executável. O JSON aponta para mídias locais e define título, subtítulo, comunicados e volume. A mídia ausente volta ao recurso integrado. Os comandos atuais de login, disco, verificação e execução continuam ligados ao aplicativo.

Configurações compartilha a barra lateral e o rodapé da janela principal. Perfis, INIs, voz, jogo, acessibilidade, manutenção e atalhos usam os mesmos comandos, com controles Northstar e escurecimento do tema na página.

O painel deixa a linha de status vazia e reservada nas duas telas. O componente ServerStatus recebe dados opcionais e não faz consulta. O responsável pelo servidor fará a integração.

Ao clicar em Jogar, a tela de carregamento reutiliza o rodapé e o fundo do tema com um véu escuro. Temas em vídeo usam o pôster integrado durante a abertura do jogo. A trilha fica pausada até a transição existente, baseada no evento game-window-ready.

## Dependências

Tauri 2, WebView2, API de autenticação do Aetherius, releases do launcher e dos mods e instalação do Skyrim Special Edition. A camada visual segue os mockups de lançamento e as [diretrizes Northstar](https://github.com/pablo-rodrigues1/AetheriusUI_Northstar/blob/main/docs/DESIGN.md).

## Decisões relacionadas

- [ADR-0067 sobre tema e janela](../../03-decisoes/ADR-0067-tema-e-janela-do-launcher.md).

## Diário

Ver [diário de desenvolvimento](diario.md).

## Pendências conhecidas

- Integrar os dados do servidor ao componente ServerStatus quando o responsável disponibilizar a conexão.
- Homologar autenticação, downloads privados e execução do Skyrim com a configuração oficial.
