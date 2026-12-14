---
titulo: Auditoria R64 - portas, dominio, tecido e Construcao
tipo: entrega
status: em-desenvolvimento
responsaveis: [Melekyy]
atualizado: 2026-12-13
tags: [guildas, casas, construcao, auditoria]
relacionados: [../guildas/README.md, ../governos/README.md, ../../03-decisoes/ADR-0057-jurisdicao-e-estandartes-r41.md]
---

# Auditoria R64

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
