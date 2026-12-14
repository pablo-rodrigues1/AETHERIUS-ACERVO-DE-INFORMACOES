---
titulo: Perfil de poder dos inimigos decidido no servidor
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-13
tags: [gameplay, inimigos, combate, balanceamento, seguranca]
relacionados: [../02-sistemas/gameplay-core/progressao-inimigos.md, ADR-0077-faixas-unleveled-de-inimigos.md, ADR-0078-sacerdotes-dragao-miticos.md]
---

# ADR-0080 — Perfil de poder dos inimigos decidido no servidor

## Resumo
A força dos inimigos genéricos de dungeon, além do nível, vem de uma tabela numérica do servidor por família ou papel e por categoria. A tabela define armadura, dano físico (F), dano mágico (M), resistência mágica e afinidades elementais. Não usa perks em ESP.

## Contexto
Uma sonda nativa com 15 NPCs mostrou que perks (crExtraDamage, crNerfDamage e as perks do Lawless, TRD, Better Vampire NPCs e Skyrim Revamped) e o nível de habilidade não alteram o dano na fórmula do servidor. A espada base 8 causou 8 com skill 10 e com skill 100. O serviço de perfis DS-5 só é criado com alguma origem ativa entre classes, raças e pedras, e as três estavam desligadas. Vida, magicka, stamina, armadura de peças e resistências já são calculadas no servidor.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Perks globais em ESP distribuídas por SPID (ArmorNPCPerk, PhysicalDamageNPCPerk etc.) | Conhecido pela equipe e visível no jogo | O servidor não lê essas perks na fórmula atual. Cliente e servidor podem discordar. Depende de load order. |
| Perfil numérico no servidor, sem ESP | Autoritativo, uma tabela versionada, preserva a variedade por família | A IA local não conhece os valores. Requer testes de paridade. |
| Híbrido (servidor decide e o ESP espelha) | Melhor para IA e apresentação | Duas representações para manter iguais. |

## Decisão
- Adotar o perfil numérico no servidor, em `poder.json` da camada `inimigos`, com chave para ligar e desligar.
- Primeiro ensaio só em genéricos gerenciados de dungeon. Ficam fora únicos, quests, aliados, invocações, mundo aberto e famílias desconhecidas.
- O perfil fica congelado por ator na geração. A armadura é limitada a 80–120% do centro da faixa, sem somar às peças. F e M são aplicados uma vez, antes da defesa, sem somar à razão informada pelo host. Fraquezas e afinidades inatas são preservadas.
- O desconto no custo de magia fica neutro (0) até o servidor debitar a magicka dos NPCs.
- Sacerdotes míticos não recebem o perfil comum (ver ADR-0078).

## Consequências
- (+) Diferença real de força entre categorias e famílias, decidida no servidor.
- (+) Os parâmetros sugeridos pelo usuário (armadura, F, M, resistências) foram aproveitados como orçamento por faixa.
- (−) As perks dos mods continuam sem efeito no cálculo do servidor.
- (−) Sem DS-5 ativo, as skills de classe do jogador também não entram no dano pelo servidor. Isso fica com a equipe de classes.
- (−) Falta o teste em jogo com dois clientes.
