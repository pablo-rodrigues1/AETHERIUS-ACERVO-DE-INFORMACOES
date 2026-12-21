---
titulo: Proteção da branch main do acervo
tipo: decisao
status: ativo
decisao: aceito
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-21
tags: [governanca, git, revisao]
relacionados: [../REGRAS.md, ../05-processos/integracao-ia.md, ADR-0001-integracao-continua-por-ia.md]
---

# ADR-0087 — Proteção da branch principal

## Resumo

A equipe, os agentes e as automações passam a trabalhar em branches separadas e enviar pull requests para a `main`. Esta decisão altera somente a forma de integrar as entregas do [ADR-0001](ADR-0001-integracao-continua-por-ia.md). A equipe continua registrando decisões e progresso a cada etapa.

## Contexto

O envio direto de documentação poderia substituir conteúdo de outra pessoa antes da validação. As alterações comunitárias e institucionais compartilham a mesma branch principal e precisam passar pelos mesmos testes.

## Decisão

- Crie uma branch de trabalho a partir da `main` atual. Atualize o mesmo PR enquanto estiver trabalhando na mesma entrega.
- Antes de integrar, sincronize a branch com a base, resolva as conversas de revisão e aguarde o GitHub Actions aprovar `validar (22.14.0)` e `validar (24.x)` na revisão atual.
- Preserve o histórico. A política bloqueia excluir a `main`, reescrever seu histórico por force push e enviar commits sem PR. Não há agentes, apps ou administradores na lista de exceções.
- O mantenedor pode integrar o próprio PR após conferir as mudanças e os testes. O GitHub não exige uma segunda pessoa para cada alteração. A revisão editorial interna continua descrita em [REGRAS.md](../REGRAS.md).
- Para desfazer uma entrega, crie uma branch com a reversão e abra outro PR. Mantenha os diagnósticos no PR original.

## Ativação e conferência

O [arquivo de configuração](../.github/rulesets/proteger-main.json) registra a política desejada. **O GitHub só a aplica quando o conjunto de regras estiver ativo nas configurações do repositório.** Para conferir, consulte [as regras da main](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/rules?ref=refs%2Fheads%2Fmain).

Um administrador deve conferir os [conjuntos de regras](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/settings/rules). Se a política já existir, compare os campos e atualize a entrada existente. Se estiver ausente, use **New ruleset → Import a ruleset**, selecione o JSON, confira a branch `main`, os quatro tipos de regra, a lista de exceções vazia e o modo **Active**. Finalize em **Create**. Consulte a [documentação de importação](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository#importing-a-ruleset).

Confirme que o conjunto está ativo, que a branch aparece como protegida e que os dois testes são obrigatórios em um PR comum. Não tente excluir a branch ou forçar um envio para testar. Alterar o JSON localmente não atualiza as regras remotas.

## Consequências

Quando o nome de um job ou a versão da matriz mudar, rode temporariamente os dois contextos de teste, faça os novos aparecerem no GitHub, migre os requisitos ativos e só então remova os antigos. Uma regra que exige um contexto que já não existe pode deixar todos os PRs em espera.
