---
titulo: Guildas — instalação no servidor
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-17
tags: [guildas, skymp, servidor-publico, entrega]
relacionados: [README.md, ../README.md, ../diario.md]
---

# 1. Instalação no servidor

## Resumo

Requisitos do SkyMP, sistemas de que as Guildas dependem (SkySocial, SkyDeath, Roubo, Tendas, Sobrenatural, Guarda), ligação no gamemode e arquivos que o módulo cria em data/sky-guilds. Parte da [entrega pública de 17/12/2026](README.md).


## Requisitos

- **SkyMP**: servidor com scripts em Node 20 ou mais novo, propriedades customizadas (`mp.makeProperty`), eventos (`mp.makeEventSource`), `mp.onActivate`, `mp.lookupEspmRecordById`, `mp.getIdFromDesc` e `mp.callPapyrusFunction`.
- **Mesmos plugins, na mesma ordem, no servidor e no jogo.** O servidor manda ids crus (índice do plugin + id). Se a ordem do `server-settings.json` for diferente do `loadorder.txt` dos jogadores, as portas, baús e células apontam para os lugares errados. Plugins leves (ESL) não contam índice no jogo, então vão no fim. Veja o guia 02.

## Sistemas de que as guildas dependem

No gamemode, carregue estes sistemas **antes** das Guildas. As Guildas só leem o que eles expõem em `mp`.

| Sistema | O que as Guildas usam | Sem ele |
|---|---|---|
| SkySocial (Party/Trade) | `mp.__skySocial.journal`: `commit({ids,before,after,reason})`, `locked`, `transactions`; também `byTrader`, `pending`, `isLocked` | Nada que mexe em item funciona: baús, oficinas, livros, gazuas, cofre, tributos |
| SkyDeath (Morte) | `mp.__skyDeathSystem`: `state(id)`, `die(id,state)`, `becomeGhost`, `equipment` | Sem poço de sacrifício, sem proteção das insígnias na morte, sem checagem de "vivo" no Manto e na Execução |
| Roubo | `mp.__skyRobbery.sessions` | Quem está sendo roubado ainda consegue abrir baús e oficinas |
| Tendas | `mp.__skyTents.edits` | Sem montagem do ritual do Sacramento Negro |
| Sobrenatural | `mp.__aetheriusSupernatural.keywordOf(actor)` | A regra "facções só aceitam gente normal" usa só a raça de vampiro do jogo |

No Aetherius a ordem atual é: Morte, Party/Trade, Roubo, Casas e Bancos, Bolsa, Murais, Tendas, Transformações, Sincronização, Doenças, **Guildas**, Guarda.

Outros sistemas também leem as Guildas:
- A Guarda usa `mp.__skyGuildsTributes` para pagar e transportar tributos.
- O sky-houses (Painel dos Reis) lê os tributos para mostrar as dívidas das regiões.
- O mod GuildAlchemy (Profissões) pergunta quem é Pesquisador dos Alquimistas por `globalThis.aetheriusProfessionsBridge`.

## Passo a passo

1. **Backup.** Pare o servidor e salve `data/sky-guilds/` (se existir), `server-settings.json` e o gamemode.
2. **Copie** `servidor/systems/sky-guilds` para `systems/sky-guilds`.
3. **Configure** `systems/sky-guilds/config/aetherius.json`. O guia 05 explica cada chave. O mínimo:
   - `adminProfiles`: profileId de quem pode nomear e trocar líderes (a Staff). No teste é `[1]`.
   - `books.nativeLibrary`: caminho do `SkyGuildBooks-v11.node`, o editor nativo de livros. O servidor lê esse arquivo do caminho indicado; no Aetherius é a pasta `Data/Platform/Runtime` do Skyrim da máquina do servidor.
   - `nativeAddonFile`: caminho do addon de recibos do SkySocial (`scam_native.node`), relativo à pasta do servidor. É o mesmo que o SkySocial já usa e não vem neste pacote.
   - `catalogFile`: catálogo de tomos de magia. O pacote traz `config/spell-tomes.json`, gerado com os plugins do Aetherius. Copie para `data/sky-guilds/spell-tomes.json` ou gere de novo: `node systems/sky-guilds/tools/catalog.cjs <pasta do servidor>`.
4. **Gamemode.** Coloque depois dos sistemas acima:
   ```js
   const path = require('node:path');
   require('./systems/sky-guilds/bootstrap.cjs').install(mp, {
     serverRoot: process.cwd(),
     configFile: path.join(process.cwd(), 'systems/sky-guilds/config/aetherius.json'),
     // Opcional: autorização real da Staff para nomear líderes, além de adminProfiles.
     // authorizeStaff: ({ actorId, profile, permission, guild }) => suaStaff.pode(profile, permission),
   });
   ```
   Se quiser só conferir sem instalar, use `require('./systems/sky-guilds/bootstrap.cjs').check(mp, {...}).report`: `ready`, `errors`, `warnings` e `requiredPlugins`.
5. **Reinicie por completo.** Mate o processo node do servidor e suba de novo. Não use hot reload: o SkyMP só registra propriedades e eventos novos numa subida limpa.
6. **Confira o log de subida.**
   - `[SkyGuilds] portas da sede <guilda>: N portas em M passagens (...)`: uma linha por sede.
   - `[SkyGuilds] baús coletivos da sede <guilda>: N (...)`.
   - Nenhum `SKYGUILDS_INCOMPATIBLE`. Se aparecer, a mensagem diz qual referência ou plugin faltou.

## Arquivos que o módulo cria

Tudo fica em `data/sky-guilds/`, relativo a `serverRoot`.

| Arquivo | Conteúdo |
|---|---|
| `state.json` | Estado inteiro: guildas, membros, cargos, convites, baús, portas trancadas, tributos, registros. Gravado de forma atômica (arquivo `.tmp`, fsync, rename). |
| `stolen.json` | Marcas de item roubado (projeção do diário de inventário, não é um segundo inventário) |
| `door-index.json` | Cache do índice de portas e contêineres lido dos plugins. Se mudar plugins, apague para reconstruir. |
| `native-receipts.json` | Verificação dos recibos do addon nativo |

**Nunca** restaure um `state.json` antigo sozinho por cima de um diário de inventário mais novo. Restaure os dois juntos.

## Atualizar depois

1. Pare o servidor.
2. Troque `src/`, `config/` e `dist-client/`, sem tocar em `data/sky-guilds/`.
3. Mande o novo `dist-client/guilds-render.js` para os jogadores (guia 02).
4. Suba o servidor.
