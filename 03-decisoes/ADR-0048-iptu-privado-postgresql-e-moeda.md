---
titulo: IPTU privado com PostgreSQL e Responsável da Moeda
tipo: decisao
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-01
tags: [governos, iptu, residencias, privado]
relacionados: [../02-sistemas/governos/iptu-privado-r24.md, ../02-sistemas/residencias/README.md]
decisao: aceito
substitui: null
---

# ADR-0048 — IPTU privado com PostgreSQL e Responsável da Moeda

## Resumo

Conectar no privado a coleta de IPTU de Casas ao módulo original de Residências, com PostgreSQL e entrega ao inventário do Responsável da Moeda. Preservar as fontes externas e distinguir o piloto da homologação pública.

## Contexto

O dev solicitou conferir a coleta, instalar no privado, testar e documentar. A ponte anterior só tinha evidência simulada e estava desconectada. A execução nativa revelou diferenças de grafia dos plugins e pendências antigas do inventário privado.

## Opções consideradas

| Opção | Vantagem | Limite |
|---|---|---|
| Manter apenas o fixture SQL | Pouca instalação | Não prova PostgreSQL ou runtime privado |
| Alterar o sistema externo | Adaptação direta | Contraria a exigência de manter o upstream intacto |
| Host de integração em Casas | Testa o módulo original com SQL e inventário nativo | Exige backend privado próprio e não equivale ao público |

## Decisão

1. Instalar PostgreSQL privado em loopback com autenticação SCRAM e banco isolado; migrações originais e fila de entrega própria de Casas.
2. Manter as fontes upstream de Residências intactas; adaptar grafia dos plugins, identidade e transporte no host privado de Casas.
3. Manter coleta somente para o Responsável da Moeda vigente e da cidade correta. O valor chega ao inventário dele; depósito no tesouro é separado no banco.
4. Financiar a operação residencial original por reserva nativa durável e devolução idempotente. Confirmar coleta e fila na mesma transação SQL, entregando após COMMIT pelo diário nativo.
5. Trancar a autoridade até a transação terminar no processo privado; não copiar esse bootstrap como autoridade distribuída oficial.
6. Usar Breezehome somente como fixture, compras desativadas e personagens em IDs reservados sem histórico. Não reinterpretar ou apagar as 139 transações antigas pendentes.
7. Publicar somente documentação. A entrega não certifica compra, cliente humano, dois jogadores ou instalação pública.

## Consequências

Pagamento e gancho da porta passaram no servidor principal com 500 septims; houve 196 aprovações de Casas, 31 SQL e 13 cenários nativos isolados. Nomeações e dados de Casa anteriores foram conferidos após retirar a função de teste.
O ensaio inicial que reutilizou um slot já inválido foi retirado sem movimentação econômica; o novo ensaio verifica IDs e saves protegidos. Recuperar o personagem antigo continua tarefa separada. O público ainda precisa dos adaptadores oficiais de identidade, economia, autoridade e implantação.
