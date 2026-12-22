---
titulo: Diário da Alquimia
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1, NaoTemJuju]
atualizado: 2026-12-21
tags: [diario, alquimia]
relacionados: [README.md]
---

# Diário da Alquimia

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-21 — Impacto previsto da candidata v0.54.3

Testar poções com nomes distintos que usam a mesma base. Conferir se o atalho de uso é bloqueado durante a destruição pendente e se só a pilha escolhida muda. [Teste em jogo pendente, sem implantação](../gameplay-core/README.md#candidata-v0543).

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- B3 publicado. O Elixir confirmado restaura os olhos alterados pela Lua até novo consumo. Usos e penalidades da Lua persistem. Ressaca visível em P durante a Debilidade, sem duplicar atributos.
- Próximo passo — Conferir reconexão após purificação, nova dose e retirada do marcador no fim do prazo.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-20 — Elixir e Ressaca da Lua
- Após confirmar o consumo do Elixir de Purificação, o servidor devolve o olho anterior. A próxima Lua pode alterar os olhos novamente.
- A Ressaca da Lua aparece em Efeitos Ativos em P durante a janela definida pelo servidor. Se houver Debilidade ao mesmo tempo, a penalidade maior continua prevalecendo. O marcador é visual.
- A correção usa dois registros do ESP existente dos Caçadores. Aceite em jogo pendente.

## 2026-12-14 (pablo-rodrigues1 / Claude Opus 5.5, GPT-6.3 Astra, GPT-6.2 Sol)
- **Decisão:** Lua Psicodélica unificada ([ADR-0082](../../03-decisoes/ADR-0082-lua-psicodelica-unificada.md)).
  - A Cristalizada dá os bônus da Alquimia por 360 s e soma +95 de toxicidade.
  - Ela também aplica os efeitos negativos dos Caçadores, com o contador compartilhado entre as Luas.
  - A Lua dos Caçadores `000800` continua igual.
- **Correção:** a ponte nativa da Alquimia bloqueava a Lua dos Caçadores e impedia os efeitos negativos dela.
- **Entrega Final refeita:** `ENTREGA_Alquimia_2026-12-13`, revisão 2, com 434 arquivos.
  - A primeira versão foi apagada a pedido do usuário.
  - Novos patches: `005_lua_cacadores` e `006_lua_inventario`, incremental. Os patches 001–004 não mudaram.
  - Testes: 79/79 no servidor e CEF 10/10, em clones limpos.
  - Revisão de segurança aprovada.
- **Riscos médios:**
  - o JSON dos Caçadores não é atômico com a baixa do item;
  - sem o serviço dos Caçadores carregado, as Luas da Alquimia ficam sem os efeitos negativos.
- **Pendente:** teste em jogo e remontagem do servidor local.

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
