---
titulo: Serviços Públicos como especialização e fim do ofício de Lenhador
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-24
tags: [profissoes, guarda, mensageiro, correio, economia]
relacionados: [../02-sistemas/profissoes/README.md, ../02-sistemas/correio/README.md, ../02-sistemas/governos/README.md, ADR-0065-meta-xp-profissoes.md]
---

# ADR-0089 — Serviços Públicos como especialização

## Resumo

Cada personagem tem uma só especialização: um dos 11 ofícios, Guarda ou Mensageiro. Lenhador deixa de ser ofício e qualquer um pode rachar lenha. A mudança está pronta e testada em cópia limpa, ainda sem publicação.

## Contexto

O serviço de Mensageiro nasceu fora da especialização: um Ferreiro podia também entregar cartas ou servir na Guarda. Assim, o serviço virava renda extra para todos, em vez de uma escolha.

## Opções consideradas

| Opção | Vantagem | Limitação |
|---|---|---|
| Serviço à parte, somado ao ofício | Não exige troca | Todos acumulam as duas rendas |
| Serviço ocupa a especialização | Dá identidade e contrapartida à escolha | Guardas com outro ofício precisam escolher |

## Decisão

- Guarda e Mensageiro ocupam a especialização. Rendem dinheiro fácil, que depende menos do mercado, e não têm XP nem graus.
- A troca é livre a qualquer momento e apaga o progresso do ofício atual.
- Para escolher Guarda é preciso já ter sido nomeado. O nomeado com outra especialização fica sem turno, poderes e salário de guarda. Rei e Mão do Rei não mudam.
- O Mensageiro não troca com cartas na bolsa.
- Rachar lenha exige o Machado de Lenhador e rende 1 lenha a cada 30 segundos, com 5 de Vigor e sem XP. Quem era Lenhador escolhe outro ofício e começa em Novato.

## Consequências

Os guardas precisam ser avisados antes da atualização. A entrega separada da [Guarda](../02-sistemas/profissoes/entrega-guarda.md) terá de consultar a especialização quando for integrada. Voltar à versão anterior exige limpar antes as fichas de Guarda e Mensageiro.
