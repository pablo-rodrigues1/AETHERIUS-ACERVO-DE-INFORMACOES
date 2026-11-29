---
titulo: AetheriusUI Northstar
tipo: sistema
status: ativo
fase: em-teste
responsaveis: [pablo-rodrigues1]
repositorio: https://github.com/pablo-rodrigues1/AetheriusUI_Northstar
depende_de: [../ui-core/README.md, ../gameplay-core/README.md, ../profissoes/README.md]
atualizado: 2026-11-29
tags: [interface, northstar, norden-ui, swf, cef, tween, mod-unico, profissoes, mapa]
relacionados: [diario.md, decisoes-de-gameplay.md, ../../03-decisoes/ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md, ../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md, ../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md, ../../03-decisoes/ADR-0041-herbalista-governa-as-plantas-botanicas.md, ../../03-decisoes/ADR-0042-dados-locais-por-personagem-no-pc.md, ../../03-decisoes/ADR-0037-ui-no-cef-do-skyrim-platform-sem-meridian-e-prisma.md, ../ui-core/README.md, ../profissoes/README.md]
---

# AetheriusUI Northstar

## Resumo
Padrão de interface do Aetherius com o visual do Norden UI, a fonte Sovngarde e textos em pt-BR. Segue a política **nativo-primeiro**: inventário, magia, favoritos, baús, mapa, ficha e criação nas bancadas usam os menus do jogo (SWF), e o CEF do Skyrim Platform fica só para as telas que ainda não têm versão nativa. O servidor continua dono de todo o estado. Hoje roda apenas no ambiente local de teste do dev; nada foi integrado ao servidor oficial.

## Onde está o código
- Repositório público (publicado em 29/11/2026): https://github.com/pablo-rodrigues1/AetheriusUI_Northstar, com o código completo, a pasta de integração `Atualizacao_Northstar_e_Correcoes_28-11`, o guia de design e o guia de integração. O mod único **"AETHERIUS - NORTHSTAR UI"** (obrigatório no modpack) está nos [Releases](https://github.com/pablo-rodrigues1/AetheriusUI_Northstar/releases) (v0.9.0). O [AetheriusUI_Core](https://github.com/pablo-rodrigues1/AetheriusUI_Core) foi marcado como obsoleto.
- O projeto trabalha como **overlay**: arquivos alterados de `aetherius-client` e `aetherius-server` ficam numa pasta própria e são reaplicados na integração. Os repositórios oficiais não recebem commits diretos.
- Decisão de origem: ADR do próprio projeto em `docs/acervo/ADR-northstar.md`, registrada aqui como [ADR-0038](../../03-decisoes/ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md).
- Binários dos mods de terceiros (Nexus etc.) **não** entram no repositório: só links, créditos e o passo a passo para montar o mod único.

## Escopo
- Inclui:
  - remoção do Meridian UI, do Prisma UI e do Untarnished Baseline;
  - visual Norden em tudo (SWF e CEF), fonte Sovngarde e traduções pt-BR;
  - TAB abrindo o Tween Menu (o radial CEF sai);
  - mod único "AETHERIUS - NORTHSTAR UI" no MO2 com os 12 mods de interface e o Wheeler;
  - ponte das profissões: lista de receitas no menu nativo e oficina CEF de receita única;
  - Character Menu com classe, nível da Classe, condição sobrenatural e facções da Aetherius;
  - nível da Classe no losango do STB Widgets;
  - mapa político (Domínio, Guerra, Corrupção) e seletor Skyrim/Solstheim no Map Menu Extension;
  - guardas de inventário no servidor (ações locais do menu nativo validadas e revertidas).
- Não inclui:
  - regras de gameplay novas fora das decisões do dev listadas em [Decisões de gameplay](decisoes-de-gameplay.md);
  - telas de Grupo, Casas e Loja em SWF (ficam em CEF por decisão do dev);
  - distribuição do mod único pelo `aetherius-mods` (depende de autorização do dev).

## Funcionamento

```mermaid
flowchart LR
  TAB[TAB / Tween] --> Nativos[Menus nativos SWF<br/>inventário, magia, mapa, ficha, criação]
  TAB --> CEF[Telas CEF<br/>Classe, Grupo, Casas, Loja, Profissões, Sobrenatural]
  Nativos -- intenções --> Bridge[AetheriusUIBridge.dll]
  CEF -- intenções --> Cliente[skymp5-client]
  Bridge --> Cliente
  Cliente -- customPacket --> Servidor[(Servidor: estado e validação)]
  Servidor -- snapshots --> Cliente
```

### Menus nativos e menus CEF

| Tela | Onde fica | Observação |
|---|---|---|
| Inventário, magia, favoritos, baús | Nativo (SkyUI com reskin Norden) | Obrigatório. Guardas no servidor revertem ação recusada |
| Mapa | Nativo (Norden + Map Menu Extension) | Mapa vanilla intocado; camada política no Map Menu Extension |
| Ficha do personagem | Nativo (Character Menu SE) | Classe Aetherius, nível da Classe, sobrenatural e facções |
| Criação nas bancadas | Nativo (Crafting Menu) + oficina CEF | Ver [ADR-0039](../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md) |
| TAB | Nativo (Tween Menu Overhaul) | Botões em pt-BR; PERSONAGEM abre o Character Menu |
| Classe, Sobrenatural | CEF | SWF bloqueado: os fontes só existem na base CEF |
| Grupo, Casas, Loja | CEF | Decisão do dev; dono do Grupo é o SkySocial |
| HUD de sobrevivência, F7 | CEF | Validados em jogo pelo dev em 28/11 |

### Mod único
Junta os 12 mods de interface e o Wheeler numa caixa só do MO2, na ordem definida pelo projeto; por cima entram os arquivos próprios da Northstar (fontconfig, botões do Tween em pt-BR, traduções em UTF-16). Plugins, nomes e slots continuam os mesmos, então `plugins.txt`, `loadorder.txt` e `plugin-slots.lock.json` do servidor não mudam. A montagem é feita localmente por script a partir da instalação do MO2.

### Inventário e magia instantâneos
A demora ao abrir inventário e magia vinha do `ConfigManager` do SkyUI: sem a resposta do Papyrus a tempo, a lista só aparecia após um timeout de 3 s. Com o ajuste de teste, o dev confirmou em 28/11 que os dois menus abrem na hora. Falta levar os SWFs ajustados para dentro do mod único.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| Mods no pacote | 12 + Wheeler | Ordem fixa; o último vence |
| `SlowTimeScale` do Wheeler | 1.0 (antes 0.2) | Sem câmera lenta no multiplayer |
| Roda do Wheeler por personagem | até 256 KiB por arquivo | JSON local no PC ([ADR-0042](../../03-decisoes/ADR-0042-dados-locais-por-personagem-no-pc.md)) |
| Nível máximo da Classe exibido | 40 | Barra cheia; sem classe mostra nível 1 e barra vazia |

## Dependências
| Depende de | Por quê |
|---|---|
| [UI Core](../ui-core/README.md) | Shell CEF, módulos e bridge SKSE que a Northstar adapta |
| [GameplayCore](../gameplay-core/README.md) | Classe (`gc_character_class`) e nível (`gc_leveling_progress`) exibidos na ficha e no losango |
| [Profissões](../profissoes/README.md) | Catálogo, grau e oficinas usados pela ponte das profissões |
| Governos / Casas (`sky-houses`) | Dono das holds, guerras e anexações do mapa político |
| SkySocial | Dono do Grupo |

## Decisões relacionadas
- [ADR-0037](../../03-decisoes/ADR-0037-ui-no-cef-do-skyrim-platform-sem-meridian-e-prisma.md): UI no CEF do Skyrim Platform, sem Meridian e Prisma.
- [ADR-0038](../../03-decisoes/ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md): Northstar, Norden e nativo-primeiro.
- [ADR-0039](../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md): ponte das profissões.
- [ADR-0040](../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md): catálogo do Artífice, ataduras, carvão e picareta nórdica.
- [ADR-0041](../../03-decisoes/ADR-0041-herbalista-governa-as-plantas-botanicas.md): Herbalista governa as plantas botânicas.
- [ADR-0042](../../03-decisoes/ADR-0042-dados-locais-por-personagem-no-pc.md): dados locais por personagem no PC.

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Integração ao servidor e cliente oficiais: o overlay foi feito sobre um snapshot com a migração para o CEF do Skyrim Platform que ainda não está no GitHub.
- Telas SWF de Classe e Sobrenatural: bloqueadas sem os fontes SWF.
- Reteste do dev: guarda da forja, oficinas de Artífice, Curtidor, Alfaiate e Cozinheiro, coleta de ervas, losango do STB, guardas de inventário e fluxos Staff/Rei do mapa político.
- Locais descobertos do mapa: já salvos por personagem no servidor (já no oficial v0.51.0: `mapMarkerService.ts` → `map-markers-service.js` → tabela `gameplay_map_markers`, devolvidos no login por `aetheriusMapMarkers`); nada a implementar.
- Publicação do repositório público e distribuição do mod único: dependem do dev.
