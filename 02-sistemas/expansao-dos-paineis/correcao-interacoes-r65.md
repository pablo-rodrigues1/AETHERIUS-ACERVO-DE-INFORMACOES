---
titulo: Correção de interações, brasões e Construção R65
tipo: entrega
status: em-teste
responsaveis: [Melekyy]
atualizado: 2026-12-14
tags: [guildas, casas, northstar, construcao, estandartes]
relacionados: [auditoria-r64.md, correcao-janela-isolada-r42.md]
---

# Correção de interações, brasões e Construção R65

Em 14/12, o jogador reportou que o editor de brasões, a cor da bandeira dos Vampiros, as trancas e a Construção continuavam com problemas após a instalação da R64. Também informou falha ao pressionar E em interações nativas.

O diagnóstico em jogo encontrou a ativação nativa desabilitada enquanto o personagem podia se mover e estava sem menus abertos. Com a sessão limpa no servidor, uma recuperação dirigida habilitou apenas a ativação e o cliente confirmou a mudança. O editor de Construção tratava objetos vazios do armazenamento do Skyrim Platform como bloqueios de outras interações. A saída agora reconhece os estados válidos e restaura os controles que o editor capturou. Se outro sistema ainda estiver com os controles, a restauração espera pelo fim dessa interação.

O filtro de ativação de Casas descartava cliques em objetos comuns próximos a um banco ou baú de serviço. Esses pontos continuam recebendo sua ação de proximidade. Quando a mira tem um alvo nativo, a ação segue pelo caminho do objeto. As trancas aplicam o bloqueio da ativação após atualizar o cadeado nativo. A proximidade de sedes compara os descritores de área sem distinguir maiúsculas de minúsculas.

O mod privado RESTORED ainda fornecia JavaScript antigo para o editor e para a bandeira. O catálogo antigo rejeitava os campos de tecido e sujeira enviados pelo servidor. As cópias da interface foram sincronizadas, preservando os símbolos e deixando preto o tecido dos Vampiros. A Construção mantém o caminho do Tab e volta a abrir também por **L** durante o jogo. O atalho é ignorado ao digitar e em menus nativos que competem pelo foco.

A instalação privada conferiu dez arquivos, dez cópias de backup e seis arquivos protegidos por SHA-256. O servidor voltou a ouvir nas portas de jogo e de recursos. Os testes de Construção, Casas, bancos, trancas e salões somaram 82 casos aprovados. As checagens em navegador passaram. O diagnóstico do E foi feito na sessão anterior ao reinício. As interações completas, a aparência no cliente e a homologação com dois jogadores continuam pendentes.
