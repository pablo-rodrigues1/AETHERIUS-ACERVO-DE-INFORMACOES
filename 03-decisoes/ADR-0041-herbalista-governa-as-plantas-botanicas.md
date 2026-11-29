---
titulo: Herbalista governa as plantas botânicas
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-11-29
tags: [profissoes, herbalista, coleta, economia]
relacionados: [../02-sistemas/profissoes/coleta.md, ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md, ../02-sistemas/northstar/decisoes-de-gameplay.md]
---

# ADR-0041 — Herbalista governa as plantas botânicas

## Resumo
Todas as plantas e fungos botânicos que dão ingrediente (107 formas, 42 ingredientes) passam pelo ciclo do Herbalista no servidor. Trigo, produtos animais e maços pendurados das casas continuam com a colheita vanilla.

## Contexto
No reteste de 29/11 a coleta de ervas era instantânea. O catálogo do Herbalista cobria só 23 plantas, quase todas cogumelos. As demais caíam na colheita vanilla do SkyMP: instantânea, sem bolsa, sem estoque e sem recarga (o servidor só repõe a flora após 1 h). O modelo autoritativo da mineração já existia para as plantas mapeadas.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| A. Todas as plantas botânicas, com exclusões | Fecha a duplicação gratuita de ingredientes | Catálogo maior |
| B. Só ampliar alguns ingredientes | Mudança menor | Brechas continuam |
| C. Tudo, inclusive produtos animais | Cobertura total | Mistura com Caçador/Fazendeiro e com as casas |

## Decisão
**Opção A** (dev, via coordenador):

| Item | Valor |
|---|---|
| Plantas governadas | 107 formas FLOR/TREE botânicas cujo resultado é ingrediente na load order (42 ingredientes) |
| Pose | Agachar (`IdleKneelingEnter`); a animação é apresentação, não prova |
| Ciclo | 60 s pelo relógio do servidor; nada é entregue antes |
| Distância | até 300 unidades, conferida a cada 1 s e no fim |
| Estoque | 1 por planta colocada, 1 trabalhador por vez |
| Recarga | 72 h após esgotar, gravada no banco |
| Ferramenta | Bolsa `ARMOAlchSatchelLight` no inventário (a mesma que o Artífice fabrica) |
| Colheita vanilla | Bloqueada nas plantas governadas |

Ficam **vanilla**: trigo (Fazendeiro); produtos animais (ninhos e ovos, ovas, ovos de chaurus, pele de skeever no espeto, pérolas, cracas, caranguejo jovem); tranças e maços pendurados das casas (alho, orelha de elfo, mirriam do gelo).

## Consequências
- (+) Fim da duplicação gratuita de ingredientes botânicos; mesmo modelo da mineração.
- (+) O catálogo gera uma definição por grau (5 no total), e não uma por planta.
- (−) Uma das 107 formas (`ccBGSSSE040_FloraMushroom01`) não está na load order atual; fica registrada como pendência no catálogo.
- (−) Instalado só no servidor local; aguarda reteste em jogo.
