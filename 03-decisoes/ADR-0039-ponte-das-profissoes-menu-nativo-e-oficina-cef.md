---
titulo: Ponte das profissões — menu de criação nativo e oficina CEF de receita única
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-11-29
tags: [profissoes, artesanato, northstar, crafting-menu, cef, cozinheiro]
relacionados: [ADR-0029-estacoes-por-profissao-e-bancadas-compartilhadas.md, ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md, ../02-sistemas/profissoes/artesanato.md, ../02-sistemas/northstar/decisoes-de-gameplay.md]
---

# ADR-0039 — Ponte das profissões: menu de criação nativo e oficina CEF de receita única

## Resumo
Nas bancadas, o jogador escolhe a receita no menu de criação nativo, filtrado pela sua profissão e grau; a escolha abre a oficina CEF só daquela receita. Itens sem receita vanilla ganham receitas criadas em memória pela bridge. As 64 receitas de Cozinheiro sem estação continuam indisponíveis.

## Contexto
A bancada abria uma lista em CEF com as receitas da profissão. Com a política nativo-primeiro ([ADR-0038](ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md)), a lista deveria usar o Crafting Menu do jogo. Cerca de 64% dos itens do catálogo (≈1.660 de ≈2.580) não têm receita vanilla (COBJ). O servidor precisa continuar dono de grau, materiais, resultado e entrega.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| A. COBJs criados em memória pela bridge | Nenhum plugin novo, load order intacta | Lógica na DLL |
| B. Plugin ESL com os COBJs | Visível no xEdit | Nova entrada na load order do servidor e dos clientes |
| Manter a lista em CEF | Nada a fazer | Contraria o nativo-primeiro |

## Decisão
1. **Opção A.** A `AetheriusUIBridge.dll` cria em memória as receitas que faltam e remove as condições de perk das vanilla do catálogo: o grau passa a ser o único critério.
2. Todos os itens sem receita nativa ficam listados num arquivo que **liga e desliga cada um** (`ITEM_AND_RECIPE_ENABLED`), sem recompilar.
3. O servidor envia o espelho do grau; a bridge mostra só as receitas da profissão do jogador até o grau dele. O filtro é visual: o servidor revalida tudo no `craftingWorkshopBegin`.
4. Escolher uma receita cancela a criação vanilla e abre a **oficina CEF de receita única**. Nada é criado pelo jogo.
5. Vale para Ferreiro, Artífice, Curtidor, Alfaiate e Cozinheiro (panela, forno e moinho por keyword).
6. As **64 receitas de Cozinheiro sem estação** continuam indisponíveis (57 também sem ingredientes). Não se inventa estação, ingrediente nem criação gratuita.

## Consequências
- (+) Lista nativa com o visual do Norden; load order inalterada.
- (+) Cliente adulterado que mostre receitas a mais não ganha nada: o servidor valida grau, receita, estação e materiais.
- (−) A forja chegou a reabrir o Crafting Menu durante a oficina; a bridge ganhou uma guarda, ainda sem reteste do dev.
- (−) Validado em jogo só no Ferreiro (catálogo e abertura da oficina); as outras quatro profissões aguardam teste.
