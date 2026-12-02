---
titulo: Encerramento privado e entrega de Reis e Lordes
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-02
tags: [governos, entrega, ambiente-privado]
relacionados: [guia-completo-reis-lordes-2026-12-02.md]
---

# Remoção do laboratório privado e entrega de continuidade

## Resumo

O proprietário solicitou remover primeiro as instalações privadas para liberar espaço e preservar o conhecimento em um ZIP, no Acervo e na memória. As duas instalações e as dependências PostgreSQL do laboratório foram removidas, preservando projetos e entregas. Depois da remoção, o proprietário solicitou explicitamente reconstruir um novo laboratório e criar Comércios como derivação do sistema de Residências de Mirak (eksmurf); essa reconstrução é uma nova etapa, ainda não instalada neste registro.

## Remoção confirmada

Servidor privado, cliente/modpack privado, seus backups internos e dependências SQL dedicadas foram excluídos. A etapa medida registrou 289.744 arquivos removidos e aumento de aproximadamente 122 GB no espaço livre. O Skyrim original não foi alvo da operação. Os projetos-fonte e os pacotes de entrega continuaram disponíveis.

Dois atalhos da Área de Trabalho continuaram pendentes: Cliente Privado Skyrim - SkyMP e Servidor Privado Skyrim - SkyMP. A revisão automática recusou sua exclusão inclusive depois da autorização explícita do proprietário, sem apresentar motivo detalhado. Não declarar esses atalhos como removidos.

## Conhecimento preservado

Casas/R24, bancos, Lordes, cidadania, lealdade, guarda, tributos, registros e IPTU estão detalhados no guia entregue. Morte, Party/Trade/apresentação, Roubo, Bag/Inventário, Murais/Livros, Tendas, Guildas, Sync/Conjuração e Transformações permanecem em projetos independentes. A remoção das cópias instaladas não elimina seus fontes, mas invalida a afirmação de que continuam ativos naquele ambiente privado.

O laboratório antigo tinha saves inválidos e 139 transações históricas pendentes. Não houve recuperação desses inventários. Seus dados foram removidos com o ambiente; o ZIP não é um backup do mundo, do cliente ou de assets comerciais. Um laboratório novo precisa de estado novo ou de restauração explicitamente homologada.

## ZIP de Reis e Lordes

Arquivo: **Guia-Completo-Reis-Lordes-2026.12.02.zip**. Tamanho: 22429692 bytes. SHA-256: `16809c0e18db82ea8a65e1ad98ec2f11562a9fe6873a571fce344366de6f1e70`.

O ZIP contém 17 seções de instruções, HTML de leitura, Markdown, referências atuais do Acervo, código da suíte pública de referência com Casas atualizado ao R24 e exemplos privados sem credenciais. Começar por ABRA-PRIMEIRO.html ou 00-GUIA-COMPLETO.md. Contém instalação, permissões por cargo, limites 20/60, finanças, três empréstimos, cidadania, lealdade, baús, IPTU, testes e rollback.

Validação desta entrega: 467 casos, 462 aprovados, zero falhas e cinco pulos opcionais. Os hashes de 485 arquivos e a integridade CRC do ZIP foram conferidos. Isso é validação portátil; não é um novo teste visual no Skyrim ou implantação pública.

## Nova solicitação

O novo laboratório deve priorizar Casas, bancos e Residências e recuperar os demais sistemas disponíveis do escopo. Para Comércios, o usuário confirmou o sistema de Residências de Mirak como base, com funcionários substituindo moradores; manter a implementação residencial original separada. Consultar também o planejamento COMÉRCIO antes de definir impostos ou funcionalidades sem parâmetros aprovados. Não presumir que todo projeto apenas planejado já possui código executável.
