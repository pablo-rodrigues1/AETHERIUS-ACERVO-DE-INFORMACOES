---
titulo: Boss na sala do baú final
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-13
tags: [gameplay, inimigos, dungeons, boss]
relacionados: [../02-sistemas/gameplay-core/progressao-inimigos.md]
---

# ADR-0079 — Boss na sala do baú final

## Resumo
O boss da dungeon é colocado na sala do baú final. A regra vale para o boss específico; os demais inimigos continuam na distribuição normal da categoria da dungeon.

## Contexto
A primeira proposta de colocação podia mover vários inimigos fortes para perto do baú. Isso não correspondia à intenção do usuário e poderia concentrar o encontro inteiro numa única sala. Também havia perfis sem uma âncora de baú identificada, que não devem receber uma posição inventada sem confirmação.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Mover os inimigos mais fortes para a sala final | Cria uma concentração previsível | Altera a distribuição de todos os inimigos e não só do boss. |
| Mover apenas o boss para a sala do baú final | Identifica o encontro principal e mantém o restante da dungeon | Depende de âncora real e de verificação de acesso, geometria e quests. |
| Inferir qualquer posição quando não houver baú confirmado | Poderia preencher todos os perfis automaticamente | Arrisca usar local incorreto e afetar navegação ou quests. |

## Decisão
- Colocar somente o boss definido para o perfil na sala do baú final.
- Se a dungeon tiver um Sacerdote Dragão confirmado, ele será o boss.
- Manter os demais inimigos de acordo com a faixa e o tipo já definidos para a dungeon.
- Não inventar âncoras: os 12 perfis sem referência identificada permanecem pendentes de conferência.

## Consequências
- (+) A sala final recebe um encontro principal sem deslocar todos os inimigos fortes.
- (+) Os perfis sem referência confirmada não ganham uma posição arbitrária.
- (−) É necessário testar acesso, colisão, navegação e gatilhos de quest; em particular as posições inferidas e os mundos externos.
