---
titulo: Dados de interface salvos por personagem no PC do jogador
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-11-29
tags: [interface, northstar, wheeler, cliente]
relacionados: [ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md, ../02-sistemas/northstar/README.md]
---

# ADR-0042 — Dados de interface salvos por personagem no PC do jogador

## Resumo
Preferências de interface que não afetam o jogo, como a roda do Wheeler, ficam salvas localmente no PC, num arquivo por personagem, identificado pelo ID que vem do servidor. Os locais descobertos do mapa **não** entram aqui: já são salvos por personagem no servidor (já no oficial v0.51.0: `mapMarkerService.ts` → `map-markers-service.js` → tabela `gameplay_map_markers`, devolvidos no login por `aetheriusMapMarkers`).

## Contexto
No SkyMP o cliente não salva o jogo. Uma mesma conta tem vários personagens, e mods como o Wheeler gravam um layout único por instalação: um personagem herdaria a roda de outro. Esses dados são só conveniência visual; o servidor não precisa guardá-los.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Arquivo único por instalação (padrão dos mods) | Nada a mudar | Personagens misturados |
| Salvar no servidor | Acompanha o jogador em qualquer PC | Banco e protocolo novos para dado sem efeito no jogo |
| Arquivo local por personagem | Simples, isolado por personagem | Não acompanha o jogador em outro PC |

## Decisão
1. Salvar **localmente no PC, por personagem**, num JSON nomeado pelo ID do personagem recebido do servidor.
2. **Roda do Wheeler:** implementado. Arquivo em `Documents\My Games\Skyrim Special Edition\Aetherius\wheeler\<id-hex>.json`, até 256 KiB. A posse dos itens é revalidada antes de ativar qualquer entrada.
3. **Locais do mapa:** fora desta decisão. Já são salvos por personagem no servidor (já no oficial v0.51.0: `mapMarkerService.ts` → `map-markers-service.js` → tabela `gameplay_map_markers`, devolvidos no login por `aetheriusMapMarkers`); o dev confirmou manter assim (29/11/2026).
4. Esses arquivos nunca são fonte de verdade para o servidor: itens, posse e permissões continuam validados por ele.

## Consequências
- (+) Cada personagem tem a sua roda, sem custo no servidor.
- (−) Trocar de PC ou apagar a pasta perde essas preferências.
- (−) Arquivo adulterado só muda a visão do próprio jogador; o servidor ignora o conteúdo.
