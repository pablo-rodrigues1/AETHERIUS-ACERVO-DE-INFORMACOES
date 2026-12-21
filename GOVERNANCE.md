# Governance · Governança

## English

All updates to `main` go through a pull request, including automated updates. Keep the branch current, resolve review threads and wait for both GitHub Actions checks, `validar (22.14.0)` and `validar (24.x)`. Do not force push or delete the default branch. The [ruleset file](.github/rulesets/proteger-main.json) records the intended configuration. Enforcement depends on the active repository settings.

The repository owner, [pablo-rodrigues1](https://github.com/pablo-rodrigues1), is responsible for scope, review decisions, merges and release authorization. Contributors propose changes through the [community workflow](CONTRIBUTING.md). The staff archive uses [its own process](REGRAS.md).

For a change that affects existing users, describe the trade-offs, migration steps and rollback plan in the pull request. Review considers reproducibility, safety, compatibility, maintenance cost and licensing. Explain unresolved objections in the same thread. The maintainer records the decision and may revisit it when new evidence appears. A merged change does not automatically publish a package or deploy a game update.

## Português

Toda mudança na `main`, inclusive automatizada, passa por pull request. Atualize a branch, resolva as conversas da revisão e aguarde a aprovação de `validar (22.14.0)` e `validar (24.x)` no GitHub Actions. Não force o histórico nem exclua a branch principal. Veja o [procedimento de ativação e conferência](03-decisoes/ADR-0087-protecao-da-main.md).

O proprietário do repositório, [pablo-rodrigues1](https://github.com/pablo-rodrigues1), responde pelo escopo, pelas decisões de revisão, pela integração de alterações e pela autorização de lançamentos. Colaboradores apresentam propostas pelo [fluxo comunitário](CONTRIBUTING.md). O acervo da staff segue [processo próprio](REGRAS.md).

Se uma mudança afetar usuários atuais, descreva vantagens, limitações, migração e reversão no pull request. A revisão considera reprodutibilidade, segurança, compatibilidade, custo de manutenção e licenciamento. Registre objeções pendentes na mesma conversa. O mantenedor documenta a decisão e pode reavaliá-la diante de novas evidências. A integração de uma mudança não publica pacotes nem atualiza automaticamente o jogo.
