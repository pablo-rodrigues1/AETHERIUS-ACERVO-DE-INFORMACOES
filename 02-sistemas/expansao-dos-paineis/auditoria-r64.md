---
titulo: Auditoria R64 - portas, dominio, tecido e Construcao
tipo: entrega
status: em-teste
responsaveis: [Melekyy]
atualizado: 2026-12-13
tags: [guildas, casas, construcao, auditoria]
relacionados: [../guildas/README.md, ../governos/README.md, ../../03-decisoes/ADR-0057-jurisdicao-e-estandartes-r41.md]
---

# Auditoria R64

Em 14/12, a [correção R65](correcao-interacoes-r65.md) tratou as falhas encontradas no primeiro teste em jogo desta instalação privada.

Pedido autorizado pelo solicitante: corrigir portas que deixam de abrir apos trancar/destrancar, entradas e ponte das guildas; permitir textura/sujeira dos estandartes, sem instalar Ennead Banners nem alterar brasoes; tecido dos Vampiros preto; adaptar a Construcao ao video fornecido, preservando a identidade visual e com diferencas de interacao.

Melekyy atua em Guildas/Casas no laboratorio privado. A integracao de paineis de kdu e o planejamento de expansao de koy permanecem identificados em seus documentos. Esta revisao nao modifica Doencas/ACS nem os inclui na entrega.

## Estado inicial e evidencia

Servidor consultado em funcionamento, personagem principal conectado, sem bloqueio do journal; nove sedes registradas e sem erros de referencias no servidor. Isso nao prova ativacao nativa nem colisao da ponte. Preservada a correcao instalada das portas de carregamento (gen 4), ausente da copia antiga do projeto. Cliente aberto preservado; sem troca de bundle/NIF/DDS, reinicio ou teleporte online.

## Contrato da revisao

- Rei/Lorde atual mantem o controle existente; destrancar tambem restaura a interacao nativa. Portas comuns espelham a abertura escolhida para o servidor nao reaplicar um fechado antigo. Teleporte continua sob autoridade do SkyMP.
- Controles da ponte e portas de carregamento recebem intencao explicita autenticada, com validacao de membro/lider, area, distancia, estado e ocupacao do personagem; repeticao do mesmo clique nao pode inverter a ponte duas vezes.
- Somente Casa com governante realmente nomeado colore seu dominio cadastrado; lealdade nao equivale a propriedade. Mastro sobre o local ocupa temporariamente; em sobreposicao vale o mais recente. Retirada revela o anterior ou o dono permanente, sem transferir automaticamente impostos, propriedades ou administracao.
- Textura e sujeira sao escolhas fechadas e persistidas pelo servidor, com defaults para desenhos antigos. Material original procedural inspirado no acabamento de tecido gasto; sem copiar imagens do mod e sem mudar os vetores dos brasoes.
- Video observado: 25-29 s previa no mundo com mira/roda/grade; 100 s menu de objeto; 120 s recolhimento. Adaptacao usa etapas Escolher/Posicionar/Revisar, cartao de materiais e menu contextual, mantendo altura/camera/atalhos existentes. Nao importa progressao de atributos/habilidades mostrada no restante do video.

## Entrega e aceite

Em desenvolvimento e testes. Preparar ZIP separado por modulo, sem saves, jogadores, credenciais ou assets comerciais. O Acervo recebe somente Markdown. Testes automatizados, inicializacao, teste visual com um cliente e homologacao com duas pessoas devem ser informados separadamente. Nao anunciar todo o servidor como homologado por mera presenca dos modulos. A publicacao final de cada entrega depende do resultado da auditoria.

## Resultado da auditoria e entregas separadas

1275 testes aprovados, zero falhas nas suites executadas. Bolsa passou por smoke de registro, autorizacao e serializacao. Adaptadores Northstar e renderers compilam; a suite completa do host publico nao foi executada. Todos os 12 ZIPs passaram em CRC, SHA-256 de cada arquivo e varredura de caminhos privados/chaves privadas. Nenhum ZIP, codigo, credencial, save ou perfil de jogador foi enviado ao Acervo.

| Pacote | Verificacao automatizada | Aceite restante |
|---|---|---|
| [01 - Morte](entregas-r64/01-skymp-aetheriu-death.md) | 95/95 | Jogo e dois humanos pendentes |
| [02 - Grupo-Trocas-Apresentacao](entregas-r64/02-skymp-party-trade.md) | 98/98 | Jogo e dois humanos pendentes |
| [03 - Roubo](entregas-r64/03-skymp-robbery.md) | 20/20 | Jogo e dois humanos pendentes |
| [04 - Casas-Bancos-Estandartes](entregas-r64/04-sky-houses.md) | 315/315 | Jogo e dois humanos pendentes |
| [05 - Bolsa-Inventario](entregas-r64/05-sky-inventory.md) | Estrutural/smoke | Jogo e dois humanos pendentes |
| [06 - Murais](entregas-r64/06-sky-notices.md) | 72/72 | Jogo e dois humanos pendentes |
| [07 - Construcao-Acampamentos](entregas-r64/07-sky-tents.md) | 145/145 | Jogo e dois humanos pendentes |
| [08 - Transformacoes](entregas-r64/08-sky-transform.md) | 95/95 | Jogo e dois humanos pendentes |
| [09 - Sincronizacao](entregas-r64/09-sky-sync.md) | 135/135 | Jogo e dois humanos pendentes |
| [10 - Guildas](entregas-r64/10-sky-guilds.md) | 289/289 | Jogo e dois humanos pendentes |
| [11 - Comercios](entregas-r64/11-aetherius-commerces.md) | 11/11 | Jogo e dois humanos pendentes |
| [12 - Interface-Northstar-Adaptadores](entregas-r64/12-northstar-private.md) | Estrutural/smoke | Jogo e dois humanos pendentes |

### Correcoes testadas e limites

- Guildas: 289 testes, incluindo envio de intencao para ponte/portas de carregamento, duplicidade de clique e primeiro clique valido apos destrancar. Membro sem vinculo recebe bloqueio de ativacao no cliente e o servidor revalida o acesso.
- Casas: 315 testes. Novos testes verificam trancar/destrancar nativo, streaming, escolhas fechadas de textura/sujeira, desenho antigo e Casa sem governante. Oito testes focados adicionais passaram apos a ultima guarda de zonas de mastros.
- Construcao: 145 testes. Navegador em 1280x720/1920x1080 e smoke novo: revisao nao publica sozinha, clique final funciona, inventario insuficiente bloqueia confirmacao, menu do objeto recebe clique, Esc volta a editar e previa esconde catalogo. O cartao de materiais foi colocado no fluxo do catalogo para evitar sobreposicao.
- Grupo: 98 testes. Uma assercao antiga exigia controles de acampamento retirados do Grupo pela integracao atual. Atualizado somente o teste para o contrato vigente; codigo de Grupo preservado.
- Comercios: 11 testes PostgreSQL em schema temporario isolado, removido no final. Nao criados atores/perfis de teste no mundo vivo.
- Demais: Morte 95, Roubo 20, Transformacoes 95, Murais 72, Sincronizacao 135.
- Limites de callbacks de 100 KiB, nomes globais reais dos renderers, 16 combinacoes de textura/sujeira e hash dos brasoes inalterado aprovados. A ordem de plugins foi comparada sem alteracoes, sem lacunas reportadas.

### Instalação privada concluída em 13/12/2026

O Skyrim privado encerrou normalmente após o pedido de instalação. A R64 foi aplicada em janela fria e o servidor voltou a ouvir nas portas de jogo e de recursos. Foram conferidos por SHA-256 os 18 arquivos instalados, as 17 cópias dos arquivos anteriores e os seis arquivos protegidos. Um arquivo era novo. O relatório do novo processo registrou o carregamento de Guildas, Casas e Tendas, além das integrações Northstar e PostgreSQL no log de inicialização. As interações no Skyrim e o aceite entre dois jogadores continuam pendentes.

### Proximo desenvolvedor

Usar cada LEIA-PRIMEIRO/VALIDACAO/SHA256 do ZIP correspondente. Fontes de adaptadores nativos proprios e patches vao junto quando disponiveis; dependencias licenciadas, terreno gerado e configuracoes reais devem vir do ambiente do publico. Testes mantem fixtures/imports do workspace fonte: adaptar layout de testes antes de executa-los a partir do ZIP. Fazer janela fria no privado, conferir portas nos dois sentidos e colisao da ponte, depois homologacao entre dois humanos antes da comunidade.

### Fechamento da preparacao

Suíte final de Casas repetida após a regressão da Retomada, com 315 de 315 testes aprovados. A contagem total foi de 1.275 testes. O teste de navegador confirmou seleção de Textura e Sujeira, salvamento com revisão e preservação do brasão. O tecido dos Vampiros foi conferido em RGB 3/3/3. Os renderizadores do projeto e da distribuição foram sincronizados antes da instalação privada.

Entradas de modulo adicionadas aos onze pacotes executaveis, com main apontando para o arquivo real; todos os onze carregaram via require em processo isolado, sem instalar nem criar mundo. Northstar permanece referencia de adaptadores, depende do host oficial. Exemplo de configuracao completa de Guildas inclui lista administrativa vazia. ZIPs finais refeitos e CRC/hashes reconferidos.
