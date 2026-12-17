---
titulo: Guildas — instalação no cliente e plugins
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-17
tags: [guildas, skymp, servidor-publico, entrega]
relacionados: [README.md, ../README.md, ../diario.md]
---

# 2. Instalação no jogo (cliente)

## Resumo

Arquivos do jogo das Guildas (plugins, painel Northstar, sons, editor de livros), mods de terceiros de cada sede e a ordem obrigatória dos plugins entre servidor e cliente. Parte da [entrega pública de 17/12/2026](README.md).


Todos os jogadores precisam dos **mesmos arquivos e da mesma ordem de plugins**, iguais ao servidor. Instale `cliente/Data` como um mod no MO2 (ou direto em `Skyrim Special Edition/Data`) **com o Skyrim fechado**.

## Arquivos deste pacote

| Arquivo | Para quê |
|---|---|
| `SkyGuilds.esp` | Livro em branco `800:SkyGuilds.esp` (o que as oficinas de livros fabricam e o editor nativo deixa escrever) |
| `SkyGuilds-BlackDoors.esp` | Portas Negras da Irmandade (diálogo "O que é a música da vida?"), objetos do Sacramento Negro (coração, carne, beladona, livro, adaga), sons dos sussurros |
| `SkyGuilds - Skyforge.esp` | Receitas da Skyforge: armaduras raciais. Só o líder dos Companions e os Mestres Ferreiros usam. **Precisa** de `Sentinel - Master Plugin.esp` e `Sentinel.esp` (armaduras raciais do mod Sentinel), além de Update, Dawnguard e Dragonborn. |
| `Scripts/SkyGuildsDoorDawnstar.pex`, `SkyGuildsDoorFalkreath.pex` | Scripts das Portas Negras |
| `Sound/FX/SkyGuilds/NightMother/*.wav`, `Sound/Voice/...maleuniquedbblackdoor/*.fuz` | Falas da Mãe Noite e da Porta Negra em português |
| `textures/SkyGuilds/BlackHandDecal.dds` | Marca da Mão Negra |
| `Interface/tweenoptions/aetherius-guilds.json` | Entrada no menu Tween |
| `Platform/UI/aetheriusui/modules/guilds/` | **Painel das Guildas** na interface Northstar: `guilds-module.js`, `guilds-render.js`, `guilds-module.css`, brasões (`heraldry/*.svg`), áudio |
| `Platform/UI/modules/guilds/` | Áudio do painel antigo (compatibilidade) |
| `Platform/Runtime/SkyGuildBooks-v11.node` | Editor nativo de livros (escrever nas páginas do livro em branco) |

### Registrar o painel na interface Northstar

O arquivo `Platform/UI/aetheriusui/modules-config.js` da interface Aetherius precisa ter esta entrada. No Aetherius ela já existe; confira:

```json
{"id":"guilds","slot":12,"route":"/guilds","sdkMajor":1,"styles":["modules/guilds/guilds-module.css"],"scripts":["modules/guilds/guilds-render.js","modules/guilds/guilds-module.js"]}
```

**Importante:** `guilds-render.js` tem que ser o mesmo de `servidor/.../dist-client/guilds-render.js`. Ele contém `window.skyGuildsR44=` (abas Tributos, Clãs/Tribos, Gazuas, Carregamentos e Manuscritos de Namira) e `window.AetheriusGuildsRender=`. Com um arquivo velho, essas abas somem do painel. Sempre que atualizar o servidor, mande o novo `guilds-render.js` para os jogadores.

## Mods de terceiros que as sedes usam

As sedes foram montadas nestes mods. O pacote **não** inclui os mods; os jogadores e o servidor precisam tê-los.

| Guilda | Sede | Plugin |
|---|---|---|
| Magos | Colégio de Winterhold | `JK's College of Winterhold.esp` (quartos e portas do Colégio), `The Great City of Winterhold v4.esp` |
| Alquimistas | Ghostshelf Keep | `EnemyModsGhostshelfKeep.esp`, mais `GuildAlchemy.esp` (sistema Profissões) para a pesquisa |
| Companions | Jorrvaskr | Vanilla (`Skyrim.esm`); no Aetherius com JK's Jorrvaskr |
| Irmandade Sombria | Santuários de Falkreath e Dawnstar | `Skyrim.esm`, `SkyGuilds-BlackDoors.esp` |
| Ladrões | Cisterna (Riften) | `Skyrim.esm`; no Aetherius com JK's Thieves Guild HQ |
| Vampiros | Castelo Volkihar | `Dawnguard.esm` |
| Dawnguard | Forte Dawnguard | `Dawnguard.esm` |
| Vigilantes de Stendarr | Salão dos Vigilantes | `Skyrim.esm` (`Stendarr Rising.esp` para os itens) |
| Mão de Prata | Rocha da Forca | `Skyrim.esm` |
| Bruxas | Covil da Rocha Órfã | `HAG - Occult Orphan Rock.esp`: **sem a flag ESL** e carregado como plugin cheio (ver abaixo) |
| Thalmor | Embaixada | `Skyrim.esm` |
| Bardos | Colégio dos Bardos (Solitude) | `Skyrim.esm` |
| Orcs, Lobisomens | Não têm sede | Só o painel (clãs/tribos e matilhas) |

Plugins usados pelo catálogo de tomos dos Magos (opcionais; sem eles, os tomos desses mods somem do catálogo):
- `MysticismMagic.esp`
- `LostGrimoire.esp`
- `Triumvirate - Mage Archetypes.esp`
- `ShadowSpellPackage.esp`
- `Sorcerer.esp`
- `Vision of Skyrim II.esp` (medalhões das escolas)
- `Predator Vision.esp`
- `DawnguardArsenal.esp`

## Ordem dos plugins

1. Plugins cheios na **mesma ordem** do `loadorder.txt` dos jogadores, sem pular nenhum.
2. Depois, plugins que só o servidor tem.
3. Plugins leves (ESL) no fim.

O `server-settings.json` (`loadOrder`) tem que seguir essa ordem. No servidor privado, 23 plugins fora do lugar mandavam os jogadores para células erradas: o salão dos Alquimistas virava a Pousada do Gigante.

**Bruxas:** `HAG - Occult Orphan Rock.esp` vem com a flag ESL. Plugin leve não tem índice cheio no jogo, então o servidor não sincroniza as portas nem os objetos do covil. Tire a flag ESL (no servidor e nos jogadores) e carregue o plugin como cheio, na mesma posição dos dois lados.

**Mapa:** se algum plugin carregado depois do mapa plano mexer no mundo Tamriel (`WRLD 0x3C`, campos MNAM/ONAM), o mapa volta ao vanilla. Isso acontece com Ghostshelf e HAG. Não é das Guildas, mas aparece quando eles são instalados.
