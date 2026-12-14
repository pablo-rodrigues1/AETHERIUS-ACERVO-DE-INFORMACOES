---
titulo: Diagnóstico de inicialização privada R63
tipo: referencia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-13
tags: [guildas, privado, inicializacao, diagnostico]
relacionados: [README.md, ../expansao-dos-paineis/costas-e-varoes-r62.md]
---

# Diagnóstico de inicialização privada R63

## Problema relatado

Após a abertura da R62, o solicitante permaneceu no logo e fechou o Skyrim. A existência do processo não comprova que o jogo entrou no cenário. Também não basta observar a autenticação no servidor: ainda pode haver carregamento local ou interface de espera.

## Evidência localizada

O log do Skyrim Platform registra `Cannot find module 'skyrimPlatform'` durante a carga de scripts. A origem foi localizada no auxiliar antigo `zz-private-guilds-observer-r43.js`, cuja primeira instrução usa uma importação Node para uma API fornecida ao ambiente do plugin como global. O erro foi reproduzido em ambiente isolado antes da retirada do arquivo.

Também havia o auxiliar temporário `zy-private-browser-fix.js`, criado para uma instalação anterior. Ele continuava executando um plano antigo a cada abertura, mas recusou a substituição porque o bundle atual já havia mudado. O registro dessa recusa foi preservado. Não houve evidência de sobrescrita do bundle por esse auxiliar na tentativa analisada.

Esses achados comprovam falhas de inicialização dos auxiliares, mas não estabelecem, isoladamente, a causa única do bloqueio no logo.

## Limpeza privada aplicada

Com o Skyrim fechado pelo solicitante, os dois auxiliares foram movidos para backup fora de `PluginsPrivate`. Não se corrigiu a importação para manter o observador rodando: ele é um diagnóstico antigo, incluindo um canal local de comandos de teste, e não precisa iniciar com o jogo normal.

O bundle principal, configurações do perfil, os cinco arquivos da R62 e os arquivos protegidos foram comparados por hash: 13 arquivos permaneceram iguais. Os quatro scripts JavaScript restantes passaram na verificação de sintaxe. Nenhum inventário, personagem, filiação, recibo ou mundo anterior foi restaurado. O servidor não precisou reiniciar.

## Critério do reteste

Confirmar cenário visível, personagem carregado e ausência da tela de espera. Conferir os controles e os logs novos, distinguindo duração do carregamento e prontidão real. Não anunciar sucesso apenas por processo ativo ou conexão ao servidor.

O tempo de inicialização da instalação com os mods continua sendo medido; esta limpeza não foi apresentada como redução garantida desse tempo.

## Recuperação

Com o cliente fechado, os dois arquivos podem ser recuperados a partir do registro privado de backup, conferindo hashes e destinos. Não restaurar bundles, configurações ou estado de jogador para desfazer essa limpeza. A recuperação dos auxiliares também pode reintroduzir os erros já identificados.

## Resultado

Reteste real em andamento. A limpeza está aplicada; a entrada completa no cenário ainda não foi confirmada nesta revisão.

## Conferencia posterior durante a R64

Consulta somente de leitura confirmou cliente principal conectado e localizado no mundo, alem de requisicoes recentes de snapshot de Casas. Portanto existe sessao posterior ao logo; o processo e posterior ao primeiro reteste, entao nao permite concluir o tempo nem a causa unica daquele loading. A retirada reversivel dos dois auxiliares foi instalada e permanece registrada, sem substituir o bundle. Nao afirmar que isso resolve todos os futuros travamentos.
