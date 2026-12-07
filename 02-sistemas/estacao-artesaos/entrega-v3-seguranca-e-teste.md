---
titulo: Entrega V3, segurança e materiais de teste
tipo: referencia
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-07
tags: [estacao-artesaos, entrega, seguranca, testes]
relacionados: [README.md, diario.md, ../../03-decisoes/ADR-0066-defesa-bancadas.md]
---

# Entrega V3, segurança e materiais de teste

## Resumo
A entrega local reúne os componentes das quatro bancadas, código-fonte, instruções e um seed portátil. A integração foi exercitada em cópia limpa dos espelhos oficiais; o aceite com jogadores segue pendente.

## Estrutura
A pasta local ESTACAO_DE_TRABALHO_ARTESAOS/ENTREGA/ESTACOES_V3_07-12-2026 contém cerca de 635 MB e 1.496 hashes no manifesto. Os diretórios 01_MODS_CLIENTE, 02_SERVIDOR, 03_CLIENTE_FONTE, 04_TESTE e 05_DOCUMENTACAO reúnem, respectivamente, três mods, patches/módulos/binário e configuração calibrada, fontes, roteiro e materiais, e guias/referências. O ponto de entrada é 00_LEIA-ME.md; GUIA_INTEGRACAO.md, FUNCIONAMENTO.md e VALIDACAO_INTEGRACAO.md ficam em 05_DOCUMENTACAO.

Os mods são AETHERIUS - ARTIFICE V3, AETHERIUS - PROFISSOES ESL e Update Visual - Comidas e JK Understone Keep. A DLL tem licença GPL-3.0 e créditos; conferir permissões do pacote visual para distribuição pública. O guia usa hashes dos arquivos-base para identificar os espelhos sem metadados Git.

## Validação em cópia limpa
O guia foi aplicado a cópias limpas de servidor e cliente, sem alterar os oficiais. O addon Release foi recompilado em destino separado, carregou e iniciou o servidor com as quatro bancadas e Animarium 5/5; a Água resolveu e plugins opcionais ausentes foram omitidos. A política calibrada de XP foi validada com resolver e persistência em banco descartável.

Passaram 75/75 testes Node de servidor, 19/19 de cliente, 66/66 unitários e 60/60 de contrato do governador; CTest 1/1 da DLL e 4/4 da bridge nos builds associados. A entrega registra 178/116/819/622 receitas habilitadas para Artífice/Cozinheiro/Alfaiate/Curtidor nesse runtime. Nenhuma sessão em jogo foi aberta nesta validação.

## Materiais de teste
O mapeamento curado consolida 147 FormKeys sem duplicatas, com 49.995 unidades recomendadas no total: no mínimo 100 por insumo e, quando maior, três vezes a soma dos custos das receitas consideradas, incluindo combustível e limites de fluxo. Os dados dependem do catálogo e ordem de plugins analisados; não são uma lista de obtenção garantida no jogo.

O seed resolve FormKeys pela ordem local, opera somente sobre JSON indicado com servidor parado, faz backup ao gravar, não reduz quantidades e oferece dry-run. Não escreve diretamente em PostgreSQL ou Mongo. Em runtime descartável, aplicou 147 alvos e um segundo dry-run confirmou idempotência; o smoke contabiliza 148 insumos nas combinações de catálogo, uma métrica diferente do conjunto curado. O relatório do seed registra revisão cruzada pendente.

## Segurança e próximos passos
A revisão independente aprovou as rotas examinadas sem exploit confirmado, com limites no [ADR-0066](../../03-decisoes/ADR-0066-defesa-bancadas.md). A integração em cópia limpa usou addon recompilado; o registro de encerramento informa reinício do TESTE com esse addon. Isso não prova proteção de mutadores externos nem substitui teste em jogo com dois clientes, morte/relogin, alterações concorrentes, console, e recuperação do journal após falha com PostgreSQL.
