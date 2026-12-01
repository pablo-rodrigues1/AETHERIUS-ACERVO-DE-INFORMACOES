---
titulo: Estações de trabalho nativas (SKSE) para Artífice, Cozinheiro e Alfaiate
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-11-30
tags: [profissoes, artesanato, artifice, cozinheiro, alfaiate, skse, minigame, cef]
relacionados: [ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md, ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md, ../02-sistemas/estacao-artesaos/README.md, ../02-sistemas/estacao-artesaos/bancada-artifice.md, ../02-sistemas/profissoes/artesanato.md]
---

# ADR-0044 — Estações de trabalho nativas (SKSE) para Artífice, Cozinheiro e Alfaiate

## Resumo
No Artífice, Cozinheiro e Alfaiate, a oficina CEF de receita única do [ADR-0039](ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md) dá lugar a uma **bancada de trabalho 3D nativa (SKSE)**, sem instruções na tela, com o servidor continuando autoritativo. A escolha da receita no menu nativo continua como no ADR-0039.

## Contexto
O dev quer um processo de produção complexo, divertido e engajador, com performance alta nos minigames. Os mods Hearthbrew e Hearthcooking (evodube) mostraram o modelo: cena 3D sobre o jogo, regras de simulação separadas e determinísticas, objetos do próprio jogo. Eles fazem consumo, entrega e nota no cliente, o que não serve num servidor autoritativo, e não estão no modpack oficial.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter a oficina CEF (ADR-0039) | Já existe | CEF pesa nos minigames; experiência limitada |
| Instalar Hearthbrew/Hearthcooking | Pronto | Decide no cliente; fora do modpack; só alquimia/culinária |
| Bancada nativa SKSE própria | Performance, liberdade de design, servidor autoritativo | Mais trabalho (DLL, cena, objetos novos) |

## Decisão
1. **Bancada nativa SKSE própria**, código próprio (semelhanças naturais com os mods estudados são aceitas). Ordem: Artífice → Cozinheiro → Alfaiate.
2. O Artífice **intercepta a Forja**; o menu nativo (ADR-0039) escolhe a receita e abre a bancada em vez da oficina CEF.
3. **Sem hand holding**: nada é bloqueado; ordem errada **falha no fim**, perde os materiais e mostra uma **dica misteriosa**. A sequência correta fica **só no servidor**.
4. Sucesso mostra o desempenho; **perfeito = 20%** de chance de não consumir os materiais. Sem níveis de qualidade no item.
5. Dano ou afastamento **cancela** a sessão sem perda de material.
6. Objetos do Skyrim sempre que possível; **moldes** e o **Animarium** (pedras da alma) são objetos novos.
7. Controles exclusivos na bancada (WASD, Espaço, mouse, atalhos; ESC sai).

## Consequências
- (+) Minigames sem CEF; profissões com curva de aprendizado real.
- (+) Gabarito no servidor impede trapaça e extração da sequência pelo cliente.
- (−) Exige DLL SKSE nova, canal cliente↔servidor (ModCallbackEvent ↔ SkyrimPlatform ↔ CustomPacket) e inclusão no manifesto de segurança.
- (−) Ferreiro e Curtidor continuam na oficina CEF até decisão futura.
