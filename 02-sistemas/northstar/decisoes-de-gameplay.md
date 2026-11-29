---
titulo: Decisões de gameplay tomadas durante a Northstar
tipo: sistema
status: ativo
fase: em-teste
responsaveis: [pablo-rodrigues1]
repositorio: https://github.com/pablo-rodrigues1/AetheriusUI_Northstar
depende_de: [README.md, ../profissoes/README.md]
atualizado: 2026-11-29
tags: [northstar, profissoes, artifice, alfaiate, ferreiro, minerador, herbalista, cozinheiro, fazendeiro, mapa, grupo, inventario]
relacionados: [README.md, ../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md, ../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md, ../../03-decisoes/ADR-0041-herbalista-governa-as-plantas-botanicas.md, ../../03-decisoes/ADR-0042-dados-locais-por-personagem-no-pc.md, ../profissoes/coleta.md, ../profissoes/catalogo-e-progressao.md, ../profissoes/artesanato.md]
---

# Decisões de gameplay tomadas durante a Northstar

## Resumo
Lista consolidada das regras de jogo que o dev decidiu entre 27 e 29/11/2026 enquanto a Northstar era montada. Valem no servidor local de teste; o servidor oficial ainda não as recebeu. Os documentos de [Profissões](../profissoes/README.md) foram atualizados para refletir estas decisões.

## Profissões

### Ponte das profissões
- Na bancada, a lista de receitas é a do **menu de criação nativo**, filtrada pela profissão e pelo grau do jogador. Escolher uma receita abre a **oficina CEF daquela receita** (receita única, sem lista). Nada é criado pelo jogo. Ver [ADR-0039](../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md).
- Itens do catálogo sem receita vanilla ganham uma receita criada em memória pela bridge, sem plugin novo. Um arquivo lista todos esses itens e liga ou desliga cada um sem recompilar.
- Vale para Ferreiro, Artífice, Curtidor, Alfaiate e Cozinheiro. A forja serve Ferreiro e Artífice; o curtume, Curtidor e Alfaiate.

### Artífice
| Item | Regra |
|---|---|
| Picaretas | Exceção à exclusividade: **Ferreiro e Artífice Novato** fabricam. Mesmos materiais do Ferreiro (2 lingotes de ferro + 1 lenha) |
| Forcados | `Pitchfork001` e `Pitchfork002` (`Skyrim.esm\|0F5D07` e `0F5D08`), Novato, 2 lingotes de ferro + 1 lenha cada |
| Bolsa de alquimista | `ARMOAlchSatchelLight` (`Alchemist Outfit Variations.esp\|000861`), Novato, 1 couro + 4 tiras, na forja. É a mesma bolsa exigida do Herbalista |
| Tochas | As duas tochas existentes, Novato, 1 lenha + 1 tira |
| Carvão (preparo) | `Charcoal` (`Skyrim.esm\|033760`) vem do **bônus do Minerador** Novato (um por ciclo de ferro). Nenhuma fonte nova foi criada |

### Alfaiate: Atadura de Linho
- Receita do **Alfaiate Novato**: 1 couro (`Leather01`, `Skyrim.esm\|0DB5D2`) → **2 ataduras** (`RuinsLinenPile01`, `Skyrim.esm\|034CD6`), no curtume.
- **Exceção de preparo:** o Alfaiate exige ataduras como preparo para começar uma oficina. Na receita que produz o próprio preparo, essa exigência é dispensada; o custo da receita e os minijogos continuam obrigatórios. As demais receitas seguem exigindo o preparo.

### Ferreiro: picareta nórdica
- As duas variantes da Picareta Nórdica Ancestral (`DLC2AncientNordPickaxe` `Dragonborn.esm|0398E6` e `DLC2RR03NordPickaxe` `Dragonborn.esm|0206F2`) são receita **só do Ferreiro Mestre**. Saíram do Ferreiro Novato e do Artífice.
- Custo: 2 lingotes de ferro + 1 lenha + **3 lingotes de ébano** (`IngotEbony`, `Skyrim.esm|05AD9D`).
- Valem como **ferramenta de mineração**.
- O Mestre do Ferreiro segue bloqueado globalmente; as receitas só aparecem quando o dev liberar. O dev pretende dar algo especial a essa picareta depois.

### Cozinheiro
- As **64 receitas sem estação** continuam **indisponíveis**: 7 têm ingredientes e 57 não têm. Não se inventou estação, ingrediente nem criação gratuita. A lista fica no repositório da Northstar (`docs/COZINHEIRO-SEM-ESTACAO.md`).
- Panela, forno e moinho entram na ponte pelas keywords `CraftingCookpot` (`Skyrim.esm|0A5CB3`), `BYOHCraftingOven` (`HearthFires.esm|0117F7`) e `isGrainMill` (`Skyrim.esm|09C6DE`).

### Herbalista
- Governa **107 plantas botânicas** (42 ingredientes): agachar, ciclo de 60 s pelo relógio do servidor, distância de 300, estoque 1 por planta, recarga de 72 h e bolsa obrigatória no inventário. Ver [ADR-0041](../../03-decisoes/ADR-0041-herbalista-governa-as-plantas-botanicas.md).
- Ficam **vanilla**: trigo (Fazendeiro), produtos animais (ninhos e ovos, ovas, ovos de chaurus, pele de skeever no espeto, pérolas, cracas, caranguejo jovem) e tranças e maços pendurados nas casas. Detalhes no repositório da Northstar (`docs/COLETA-ERVAS.md`).

### Fazendeiro
- A ferramenta é o **forcado** (`Pitchfork001/002`), já decidida no servidor oficial v0.47.0 ([ADR-0031](../../03-decisoes/ADR-0031-pools-do-fazendeiro-por-posse.md)). Os documentos que ainda diziam enxada foram corrigidos.

## Mapa
- O mapa vanilla fica como está.
- **Mapa político** no Map Menu Extension, só para Skyrim, com três abas:
  - **Domínio:** qual Casa Maior domina cada uma das 9 holds. Anexar e desanexar é só da Staff, pelo painel adm. A hold dominada recebe a cor do reino dominante.
  - **Guerra:** o Rei declara guerra no painel dos reis. A Zona Vermelha cobre agressor, alvo e as holds entre eles. Só a Staff encerra guerra. Todos os jogadores online recebem o anúncio na HUD.
  - **Corrupção:** rastro de alimentação, transformação e ritual confirmados pelo servidor, por tipo (vampiro, licantropo, bruxa).
- **Seletor** Skyrim/Solstheim no Map Menu Extension.
- **Locais descobertos do mapa:** já salvos por personagem no servidor (já no oficial v0.51.0: `mapMarkerService.ts` → `map-markers-service.js` → tabela `gameplay_map_markers`, devolvidos no login por `aetheriusMapMarkers`). O dev confirmou manter assim; não há cópia local.

## Grupo, inventário e magia
- **Grupo** continua sendo do **SkySocial**, em tela CEF. Nada de segunda verdade para o grupo.
- **Inventário e magia** são nativos (SkyUI com reskin Norden). A lentidão ao abrir vinha do timeout de 3 s do `ConfigManager` do SkyUI; com o ajuste, os dois abrem na hora (validado pelo dev em 28/11).
- O preview de itens é só o vanilla do jogo; o preview do Meridian sai sem substituto.

## Estado de validação
| Decisão | Instalada no servidor local | Validada em jogo |
|---|---|---|
| Ponte (Ferreiro) | Sim | Sim (catálogo e abertura da oficina) |
| Ponte (demais profissões) | Sim | Não |
| Catálogo do Artífice e atadura | Sim | Não |
| Exceção de preparo | Sim | Não |
| Picareta nórdica no Mestre | Sim | Não (Mestre bloqueado) |
| Herbalista com 107 plantas | Sim | Não |
| Mapa político e seletor | Sim | Abre e funciona; fluxos Staff/Rei sem teste |
| Inventário e magia instantâneos | Mod de teste | Sim |
| Locais do mapa por personagem (servidor) | Já existente no oficial | Não |
