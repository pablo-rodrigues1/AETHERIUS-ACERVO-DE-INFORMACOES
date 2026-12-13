---
titulo: Diário da Alquimia
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1, NaoTemJuju]
atualizado: 2026-12-13
tags: [diario, alquimia]
relacionados: [README.md]
---

# Diário da Alquimia

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-13 (pablo-rodrigues1 / Claude Opus 5.5, GPT-6.3 Astra, GPT-6.2 Sol)
- **Feito:** Entrega Final `ENTREGA_Alquimia_2026-12-13`. É um pacote com 431 arquivos: patches sobre o servidor `149c377e` e o cliente `1bab0471`, os mods `AETHERIUS - ALQUIMIA` e `AETHERIUS - HEARTHBREW`, as fontes, os guias de integração e o manifesto SHA-256.
- **Testes:**
  - A aplicação foi ensaiada em clones limpos.
  - `node --test` passou 69/69, a CEF 10/10, e o TypeScript e o webpack também passaram.
  - A instalação e a retirada passaram num MO2 fictício.
  - No servidor local, o servidor subiu sem erros da alquimia.
  - O teste em jogo **não** foi feito.
- **Feito:** `GuildAlchemy.dll` recompilada com as próprias dependências do vcpkg. O teste da ponte passou.
- **Feito:** auditoria da entrega original do dev, com 18 achados: 1 crítico, 8 altos, 7 médios e 2 baixos. O crítico era a Lua Cristalizada emitir o produto mesmo com débito parcial de ingredientes. Todos os achados foram corrigidos ou mitigados por configuração. A revisão final §4 aprovou, sem crítico ou alto em aberto.
- **Feito:** o módulo de venenos do dev (`Aetherius_Veneno`) foi integrado como executor único no servidor.
- **Próximo:** teste em jogo pelo roteiro da entrega e instalação no servidor oficial.
- **Bloqueios:** nenhum.
- **Decisões:** [ADR-0076](../../03-decisoes/ADR-0076-alquimia-autoridade-do-servidor-e-padroes.md).
