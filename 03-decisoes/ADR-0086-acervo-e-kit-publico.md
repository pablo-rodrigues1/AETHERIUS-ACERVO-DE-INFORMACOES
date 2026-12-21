---
titulo: Acervo institucional e kit público de desenvolvimento
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-21
tags: [acervo, comunidade, licenciamento]
relacionados: [../REGRAS.md, ../LICENSING.md, ../tools/README.pt-BR.md]
---

# ADR-0086 — Acervo institucional e kit público de desenvolvimento

## Resumo

Os guias do Aetherius e o material para servidores independentes compartilham a navegação. Cada área tem escopo de licença e regras editoriais próprias.

## Contexto

A equipe precisa preservar a documentação do servidor e oferecer exemplos verificáveis que terceiros possam levar para seus projetos. O formato exclusivamente documental da parte institucional continua útil para a staff. Uma licença indiscriminada alcançaria material que não foi autorizado para reutilização.

## Opções consideradas

| Opção | Benefício | Custo |
|---|---|---|
| Repositório independente | Separação física | Manter duas origens e sincronizar guias |
| Diretórios separados e exportação | Uma origem, rotas específicas para cada leitor | Conferir caminhos e licenças a cada inclusão |

## Decisão

Adotar diretórios separados, guias 08–20 em dois idiomas e programas originais com dados sintéticos. Delimitar MIT ao software novo e CC BY 4.0 ao texto comunitário original indicado em [LICENSING.md](../LICENSING.md). Manter os direitos sobre material anterior. A integração do [ADR-0001](ADR-0001-integracao-continua-por-ia.md) continua restrita ao trabalho institucional autorizado. Contribuições públicas seguem [CONTRIBUTING.md](../CONTRIBUTING.md).

## Consequências

- Exportar apenas a seleção aprovada no Git e conferir os testes da cópia.
- Revisar a separação entre exemplos e conteúdo do servidor em cada alteração.
- Preservar o histórico técnico e o painel de progresso do jogo. Uma versão do kit não altera o servidor em produção.
