---
titulo: Launcher Aetherius Roleplay
tipo: sistema
status: ativo
fase: em-teste
responsaveis: [Sol]
repositorio: https://github.com/AetheriusRP/aetherius-launcher
depende_de: []
atualizado: 2026-12-23
tags: [launcher, tauri, windows]
relacionados: [../northstar/README.md]
---

# Launcher Aetherius Roleplay

## Resumo

O aplicativo Windows autentica a conta do Aetherius, prepara a instalação do Skyrim e inicia o jogo. A tela inicial passa a apresentar o tema do evento de lançamento.

## Em teste local

ENB no perfil Qualidade e opções de resolução, janela, geração de quadros, câmera e campo de visão. Ainda não publicado. Detalhes no [diário](diario.md).

## Distribuição da v0.54.0

Em 20/12, G1 atualizou os perfis do jogo. Qualidade recebe Open Shaders 2.28.0 com Rudy Effects11 e xLODGen. Performance deixa esses componentes desligados. Ambos usam Obsidian, LOD Refresh 1.0.4, câmera SmoothCam Page e FOV Padrão 1.0.0 com 90 no mundo e 105 em primeira pessoa após carregar. A câmera pessoal em overwrite tem prioridade.

Bottled Shaders, Horizon Fix e o cache antigo saíram dos perfis. O manifesto aceita temporariamente 14 hashes legados de 20 caminhos. A comparação por hash não impõe o caminho nem a expiração. Antes da versão seguinte, retirar as 14 permissões também da herança cumulativa e verificar resíduos. Marcar como retirado não revoga a aceitação. O CEF dessa versão usa conferência de tamanho e SHA-256, sem assinatura Authenticode.

## Remoção de arquivos antigos solicitada pela direção

Pedido L1 §10, pendente de implementação. A distribuição atual não apaga automaticamente os resíduos.

1. Registrar por mod cada caminho, tamanho e SHA-256 instalado. Comparar com a versão seguinte, inclusive quando o mod inteiro sair. Uma lista de remoções assinada pode cobrir renomeações e instalações sem registro local.
2. Com jogo e MO2 fechados, baixar, validar e extrair a nova versão. Resolver o caminho dentro de mods sem seguir links, junções ou segmentos de subida.
3. Mover para a lixeira do launcher apenas arquivos de origem oficial comprovada. Preservar saves, preferências, câmera pessoal e configurações editadas. Arquivar conflitos com aviso. Nunca limpar overwrite por inteiro.
4. Retomar a operação após interrupção, executar a varredura de segurança e só então esvaziar a lixeira se a validação passar.
5. Testar atualização de 0.53.10 para 0.54.0 com e sem registro local, retirada de arquivo e de mod, colisão com nome pessoal, interrupção e segunda execução sem alterações.

L2 registrou as falhas de foco da janela. O ajuste F1 aguarda homologação com Skyrim no Windows, inclusive na saída manual. Nenhuma versão nova do launcher foi publicada por L2.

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
