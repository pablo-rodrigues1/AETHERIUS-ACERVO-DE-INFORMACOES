---
titulo: Guildas — configuração
tipo: referencia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-17
tags: [guildas, skymp, servidor-publico, entrega]
relacionados: [README.md, ../README.md, ../diario.md]
---

# 5. Configuração

## Resumo

Cada chave de config/aetherius.json, formato dos arquivos de sede (*-hall.json), descoberta automática de portas e baús e demais arquivos de configuração. Parte da [entrega pública de 17/12/2026](README.md).


Referências de objetos usam o formato `idHex:Plugin.esp`, por exemplo `10ce2e:Skyrim.esm`. O id é o do próprio plugin, sem o índice de carga. O servidor converte com `mp.getIdFromDesc`, então isso não muda quando a ordem muda.

Caminhos de dados (`file`, `catalogFile`, `stolen.file`, `nativeAddonFile`, `receiptVerificationFile`) são relativos a `serverRoot`. Os `configFile` são relativos à pasta do módulo.

## `config/aetherius.json`

| Chave | Valor no Aetherius | O que faz |
|---|---|---|
| `profile` | `"full"` | `full` liga tudo; `panel` liga só o painel, sem itens |
| `propertyName` | `"skyGuilds"` | Nome da propriedade do painel |
| `adminProfiles` | `[1]` | ProfileIds da Staff que nomeia líderes. **Troque pelos do seu servidor.** |
| `file` | `./data/sky-guilds/state.json` | Estado persistente |
| `catalogFile` | `./data/sky-guilds/spell-tomes.json` | Catálogo de tomos (gerar com `tools/catalog.cjs`) |
| `inventoryProbeReference` | `77d7e:Skyrim.esm` | Baú usado para checar o inventário nativo na subida |
| `nativeAddonFile` / `receiptVerificationFile` | `./scam_native.node` / `./data/sky-guilds/native-receipts.json` | Addon de recibos do SkySocial e verificação |
| `features.authoredBooks` | `true` | Livros escritos pelos jogadores |
| `crafting.durationMs` | `3000` | Tempo da animação de fabricação |
| `vault.rooms` | Alquimistas e Magos | Baús fixos: `leaderOnly` (Baú do Líder), `shared` (coletivo), `label` (nome no jogo) |
| `vault.sharedContainersFile` | `config/hall-containers.json` | Baús coletivos achados nas sedes |
| `vault.sharedWeightLimit` | `300` | Peso máximo de cada baú coletivo e do Baú do Líder |
| `medallionsFile` | `config/elemental-vision.json` | Medalhões das escolas |
| `books.workshops` | Arcanaeum e Ghostshelf | Oficinas de livro em branco: `reference` é o objeto onde se aperta E; `label` é o nome no jogo |
| `books.blankBook` | `800:SkyGuilds.esp` | Item fabricado |
| `books.nativeLibrary` | caminho do `SkyGuildBooks-v11.node` | Editor nativo de livros. **Ajuste o caminho.** |
| `doors` | `config/college-doors.json` | Portas do Colégio de Winterhold |
| `guildHallFiles` | 10 arquivos `config/*-hall.json` | Sedes das outras guildas |
| `alchemistHall` | `config/alchemy-hall.json` | Sede dos Alquimistas |
| `sanctuaries` / `motherContracts` / `nativeBlackDoors` | ligados | Irmandade: santuários, Mãe Noite, Portas Negras |
| `stolen` | `./data/sky-guilds/stolen.json` | Marcas de roubo |
| `thievesVault` | `config/thieves-vault.json` | Cofre dos Ladrões |
| `ritual` | ligado | Sacramento Negro |
| `stealthExecution` | adaga, 60°, 140 de distância, recarga 1 h | Execução furtiva |
| `shadowCloak` | 5 min, recarga 1 h, pegadas, visão, sussurros | Manto das Sombras |
| `lockpicks` | `config/thieves-lockpicks.json` | Gazuas |
| `witchesBook` | `config/witches-book.json` | Manuscritos de Namira |
| `shipments.ttlMinutes` | `60` | Quanto tempo a carroça fica na aba Carregamentos. Os avisos (3 min após a partida, depois a cada 10 min, 3 vezes) são fixos em `src/shipments.js` (`FIRST`, `EVERY`, `TIMES`). |
| `hallDoorsPublic` | `true` | Porta destrancada abre para qualquer pessoa; trancada fecha para todos. Uma sede pode recusar com `publicWhenUnlocked:false` (Bruxas). |
| `guildTributes` | (padrão ligado) | `{enabled:false}` desliga; `holdOf(actor)` pode ser passado por código |
| `hallDiscovery` | (padrão ligado) | `{cacheFile, exclude:[...], containers:false}`: descoberta automática de portas e baús |
| `grants` | (vazio) | Entregas únicas de itens pela Staff: `[{id, actor, items:[[ref,qtd]], message}]`. Cada `id` só é entregue uma vez. |

## Sedes: `config/*-hall.json`

Cada arquivo descreve uma sede:

```jsonc
{
  "version": 1,
  "guild": "witches",                  // id da guilda (config/guilds.json)
  "name": "Covil da Árvore de Sangue",
  "plugin": "HAG - Occult Orphan Rock.esp",
  "discovery": { "cells": ["1da:HAG - Occult Orphan Rock.esp"], ... },  // células da sede: portas e baús novos são achados nelas
  "passages": [                        // portas que o líder tranca/destranca (os dois lados de cada passagem)
    { "id": "witches-01", "name": "Entrada da Rocha Órfã", "area": "Rocha Órfã",
      "references": [ { "key": "25b:HAG - Occult Orphan Rock.esp", "base": "31897:Skyrim.esm", "destination": "257:HAG - Occult Orphan Rock.esp" }, ... ] }
  ],
  "chests": {
    "shared": { "reference": "3b3:HAG - Occult Orphan Rock.esp", "shared": true, "label": "Baú do Círculo das Bruxas" },
    "leader": { "leaderOnly": true, "roleExclusive": true, "label": "Baú da Líder das Bruxas", "spawn": { ... } }  // spawn: o servidor cria o baú nesta posição
  },
  "names": { "583:HAG - Occult Orphan Rock.esp": "Manuscritos de Namira" },   // nome nativo no jogo
  "panelDoors": { "583:HAG - Occult Orphan Rock.esp": "witches-book" },      // E abre o painel em vez de viajar
  "publicWhenUnlocked": false,         // só Bruxas, mesmo destrancada
  "sacrificePit": { "cellOrWorldDesc": "1da:HAG - Occult Orphan Rock.esp", "center": [220, -11170], "radius": 420, "belowZ": -1850 }
}
```

### Descoberta automática de portas e baús

Na subida, `bootstrap.cjs` lê os plugins carregados e monta um índice em cache (`data/sky-guilds/door-index.json`). Para cada sede:

- **Portas:** entram as que existem nas células da sede e no mesmo Local (LCTN). As que sumiram saem. As que não validam ficam de fora sem derrubar a sede.
- **Baús:** todo contêiner visível nas células da sede vira baú coletivo. Ficam de fora os de líder, mercador e missão, e os que já têm função.

Assim, se o servidor usar um mod diferente para o lugar, a sede se adapta sozinha. Depois de trocar plugins, apague `door-index.json` para refazer o índice. O log mostra quantas portas e baús entraram ou saíram.

## Outros arquivos de config

| Arquivo | Conteúdo |
|---|---|
| `guilds.json` | As 14 guildas: nome, sede, lema, títulos dos cargos, escolas, clãs |
| `college-doors.json` | 87 portas do Colégio |
| `brotherhood-sites.json` | Portas Negras, santuários, falas |
| `night-mother-*.pt-BR.json` | Falas da Mãe Noite |
| `black-sacrament-layout.json` | Objetos do ritual |
| `thieves-vault.json` | Porta do cofre `36fee`, barril da tesouraria `71122`, tempo de limpeza, pagamento por item |
| `thieves-lockpicks.json` | Bancada `71130`, receita 5 minérios para 1 gazua |
| `witches-book.json` | Livro `583`, destino de volta à Rocha Órfã |
| `skyforge-recipes.json` | Armaduras raciais da Skyforge |
| `spell-policy.json`, `spell-recipe.json`, `spell-tomes.json`, `spell-translations.pt-BR.json` | Tomos de magia: política, receita, catálogo e traduções |
| `elemental-vision.json` | Medalhões das escolas (Vision of Skyrim II) |
| `hall-containers.json`, `linked-containers.json` | Baús coletivos e ativadores ligados a baús |
| `*.example.json` | Exemplos de perfis: `skymp-full` (completo), `skymp-panel` (só painel), `server.example` |
