---
titulo: Sacramento com bilhete, chamados por login e apresentação Northstar
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [guildas, ritual, avisos, northstar]
relacionados: [ADR-0052-mae-noite-dublada-e-chamados.md, ADR-0054-paineis-propriedades-e-sedes-r36.md, ../02-sistemas/guildas/ritual-bilhetes-e-estandartes-r39.md]
---

# ADR-0055 — Sacramento, bilhetes e avisos nativos

## Resumo

Pedidos explícitos posteriores do dev definem o ritual como produtor de um bilhete para o caixão, com chamado privado ao líder/Ouvinte. O destinatário pode receber ou recusar; enquanto estiver pendente, cada login deve lembrá-lo. A apresentação Northstar muda sem retirar funções existentes.

## Contexto

O planejamento anterior incluía invocar um assassino, tela escura e outras consequências do ritual. O pedido atual é montar pelo catálogo de Construção, escrever e assinar um bilhete e recebê-lo no caixão. O dev também corrigiu os emblemas para seguir os originais detalhados do jogo/TAB e pediu avisos comuns nativos para todos os painéis, exceto a voz da Mãe Noite.

## Decisão

1. Qualquer jogador monta o ritual pessoal com cinco ingredientes consumidos e adaga preservada; débito com journal/recibos, assinatura real, chaves idempotentes e recuperação para a frente.
2. Líder e Ouvinte atuais são os únicos destinatários de áudio/legenda e leitura. Orador não herda essa permissão. Chamado por conexão autenticada enquanto houver pendência, inclusive offline e logins subsequentes; sem lembrete após receber ou recusar.
3. Usar E/Book Menu nativos no caixão: ler não recebe automaticamente; receber é explícito e recusa exige confirmação. Recusado não volta às listas nem pode ser recriado pelo mesmo produtor; conservar apenas tombstone/auditoria.
4. Não implementar nesta revisão missão, teleporte de assassino, tela escura, assassinato ou recompensa automáticos. Esta definição prevalece sobre propostas históricas incompatíveis do ritual.
5. Estandartes desenrolam ao abrir/trocar facção, não a cada refresh. Emblemas detalhados seguem o recurso Northstar licenciado local; seis identidades institucionais próprias. Paleta principal preto/branco/cinza e secundária discreta.
6. Avisos operacionais vão à fila nativa superior direita. Manter confirmações, instruções e voz/legenda em seus canais. Portas Negras conservam condição nativa por filiação, sem missão adicional.
7. Aplicar somente ao privado autorizado e publicar só Markdown com instruções públicas. Não publicar recursos extraídos, código, pacotes ou dados de jogadores.

## Consequências

É necessário integrar construção, journal nativo, leitor de livros e ready autenticado no host público. Teste de navegador não comprova clique/som no Skyrim. Publicação documental e testes privados não certificam implantação pública. Detalhes e evidências ficam no [documento do sistema](../02-sistemas/guildas/ritual-bilhetes-e-estandartes-r39.md) e no [guia de replicação](../02-sistemas/guildas/replicacao-publica-r39.md).
