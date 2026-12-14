---
titulo: Lua Psicodélica unificada entre Alquimia e Caçadores
tipo: decisao
status: ativo
decisao: aceito
substitui: ADR-0076 (só o item "Luas da Alquimia independentes dos Caçadores")
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-14
tags: [alquimia, cacadores, lua-psicodelica, toxicidade, seguranca]
relacionados: [ADR-0076-alquimia-autoridade-do-servidor-e-padroes.md, ../02-sistemas/alquimia/README.md]
---

# ADR-0082 — Lua Psicodélica unificada entre Alquimia e Caçadores

## Resumo
Os bônus da Lua Cristalizada vêm da Alquimia. Os efeitos negativos vêm dos Caçadores, e a toxicidade da Alquimia também se aplica. O usuário decidiu em 13/12/2026. Esta decisão substitui a parte da Lua no [ADR-0076](ADR-0076-alquimia-autoridade-do-servidor-e-padroes.md). O restante daquele ADR continua valendo.

## Contexto
Existiam três itens chamados Lua Psicodélica:

| Item | Origem |
|---|---|
| `AETHERIUS - CACADORES.esp\|000800` | Caçadores |
| `GuildAlchemy.esp\|00081E` | Alquimia |
| `GuildAlchemy.esp\|000831` (Cristalizada) | Alquimia |

Os bônus são iguais nos três. Com a separação definida pelo ADR-0076, a Cristalizada durava mais (360 s contra 300 s) e não tinha os custos da Lua dos Caçadores: ressaca, debilidade, olhos e a chance de virar lobisomem. Na prática, ela tornava a Lua dos Caçadores inútil.

## Decisão
- **Cristalizada (`000831`):**
  - Dá os 12 bônus da Alquimia por 360 s.
  - Soma +95 de toxicidade.
  - Aplica todos os efeitos negativos dos Caçadores:
    - contador de usos;
    - debilidade de 24 h (−80% nos máximos), com chance de 5% +1% por uso;
    - ressaca de 10 min (−50%), que começa quando os 360 s acabam;
    - 1% de chance de virar lobisomem, uma vez na vida;
    - olhos azuis: brilhantes durante o efeito, escuros a partir de 5 usos e brilhantes a partir de 10.
- **`00081E`:** mesmo tratamento, com efeito de 300 s.
- **Lua dos Caçadores (`000800`):** sem mudança. É mantida para o estoque que já existe.
- **Contador:** um só por personagem, compartilhado pelos três itens.
- **Autoridade do servidor:** os efeitos negativos só são aplicados depois que o servidor confirma a baixa do item. A chamada é interna ao servidor (`consumeConfirmed`), e o cliente não escolhe a duração nem os sorteios. Um reenvio com o mesmo `operationId` não conta outro uso.
- **Fórmula Selada:** continua sem exigir que o fabricante seja Caçador.
- **Codex das Pragas:** não menciona a Lua, então não muda.

## Consequências
- (+) Os dois sistemas deixam de competir, e nenhuma Lua fica sem os custos.
- (+) Corrige uma regressão da primeira entrega: a ponte nativa da Alquimia bloqueava a `000800` e impedia os efeitos negativos dela.
- (−) O estado dos Caçadores fica num JSON e não é atômico com a baixa do item. Se o servidor cair entre as duas gravações, um uso pode não ser contado.
- (−) Sem o serviço dos Caçadores carregado, as Luas da Alquimia perdem os efeitos negativos. O servidor só registra um aviso no log.
- Precisa de teste em jogo. Está na Entrega Final `ENTREGA_Alquimia_2026-12-13` (revisão 2, 14/12/2026).
