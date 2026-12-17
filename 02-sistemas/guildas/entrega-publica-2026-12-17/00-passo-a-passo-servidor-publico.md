---
titulo: Guildas — passo a passo para o servidor público
tipo: processo
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-17
tags: [guildas, skymp, servidor-publico, entrega]
relacionados: [README.md, ../README.md, ../diario.md]
---

# 0. Passo a passo para o servidor público (Aetherius RP)

## Resumo

Roteiro em 10 passos para o dev levar as Guildas do privado para o Aetherius RP público: backup, dependências, cópia, configuração, plugins, gamemode, cliente, subida, teste com dois jogadores e volta atrás. Cada passo diz como conferir. Parte da [entrega pública de 17/12/2026](README.md).


Este é o roteiro do Dev para levar as Guildas do servidor privado de testes (onde tudo foi feito e testado) para o servidor público. Faça na ordem. Cada passo diz como conferir antes de seguir.

Os detalhes de cada assunto estão nos guias 01 a 06. Este arquivo é só a sequência.

## Antes de começar

- [ ] Ter uma **cópia de homologação** do servidor público (mesmo SkyMP, mesmos plugins, mesmo gamemode). Nunca instale direto em produção.
- [ ] Ter **dois jogadores** para o teste final (líder e não membro).
- [ ] Saber quais destes sistemas o público já tem: SkySocial (diário de inventário e recibos), SkyDeath, Roubo, Tendas, Sobrenatural, Casas/Painel dos Reis e Guarda. A tabela do passo 2 diz o que cada um libera.

## Passo 1: backup

1. Pare o servidor de homologação.
2. Copie `data/sky-guilds/` (se já existir uma versão antiga das Guildas), `server-settings.json`, o gamemode e o banco/mundo do SkyMP para uma pasta datada.
3. **Conferir:** a pasta de backup abre e tem o `state.json` com o mesmo tamanho do original.

## Passo 2: dependências

As Guildas não trazem estes sistemas; elas usam o que eles expõem em `mp`. Carregue-os **antes** das Guildas no gamemode.

| Sistema | Obrigatório? | O que libera nas Guildas |
|---|---|---|
| SkySocial (`mp.__skySocial.journal`) + addon de recibos | **Sim** (perfil `full`) | Tudo que move item: baús, oficinas, livros, gazuas, cofre, tributos |
| SkyDeath (`mp.__skyDeathSystem`) | Recomendado | Poço de sacrifício das Bruxas, insígnias protegidas na morte, Manto e Execução |
| Roubo (`mp.__skyRobbery`) | Recomendado | Bloqueia baú e oficina de quem está sendo roubado; marcas de item roubado |
| Tendas (`mp.__skyTents`) | Para a Irmandade | Montagem do Sacramento Negro |
| Sobrenatural (`mp.__aetheriusSupernatural`) | Recomendado | Regra "facções de caça só aceitam personagem normal" |
| Guarda (`mp.__aetheriusGuarda`) | Para tributos | Quem paga os tributos das regiões e a carroça que os Ladrões veem passar |
| Casas (Painel dos Reis) | Para tributos | Os reis veem quanto cada região deve |

Sem a Guarda, os tributos funcionam no painel do líder, mas **ninguém paga**: as regiões ficam "em débito" toda semana. Se o público ainda não tem a Guarda, deixe os líderes sem valor definido até ela entrar.

**Conferir:** no gamemode, a linha das Guildas vem depois de todos os sistemas acima.

## Passo 3: copiar o módulo

1. Copie `servidor/systems/sky-guilds` do zip para `systems/sky-guilds` do servidor.
2. Se já havia uma versão antiga das Guildas: substitua só `bootstrap.cjs`, `src/`, `config/`, `dist-client/`, `tools/` e `tests/`. **Não apague** `data/sky-guilds/`. O estado antigo é aproveitado: as partes novas (tributos por região, carregamentos, gazuas) são criadas sozinhas na primeira subida. O servidor privado veio das versões R31 em diante e migrou assim.
3. **Conferir:** `node --test systems/sky-guilds/tests/` passa tudo, menos os 2 que dependem de arquivos do servidor privado (`medallion-death.test.js` e o teste do catálogo de tomos instalado; veja o guia 06). No pacote: 296 aprovados, 2 esperados.

## Passo 4: configurar

Edite `systems/sky-guilds/config/aetherius.json`:

1. **Staff:** troque `adminProfiles: [1]` pelos profileIds da Staff do público. Melhor ainda: ligue a autorização real da Staff com `authorizeStaff` no gamemode (passo 6) e deixe `adminProfiles: []`.
2. **Editor de livros:** `books.nativeLibrary` = caminho do `SkyGuildBooks-v11.node` na máquina do servidor.
3. **Recibos:** `nativeAddonFile` = caminho do addon de recibos do SkySocial, relativo à pasta do servidor.
4. **Catálogo de tomos:** copie `config/spell-tomes.json` para `data/sky-guilds/spell-tomes.json` ou gere de novo com `node systems/sky-guilds/tools/catalog.cjs <pasta do servidor>`.
5. **Sedes cujo mod o público não tem:** tire o arquivo da sede de `guildHallFiles`. Para Ghostshelf, ponha `alchemistHall.enabled: false`. Para HAG, tire `config/witches-hall.json` e ponha `witchesBook.enabled: false`. Se não fizer isso, a subida para com `SKYGUILDS_INCOMPATIBLE` e diz qual referência faltou.
6. **Portas:** `hallDoorsPublic: true` deixa porta destrancada aberta para todos e trancada fechada para todos. É a regra combinada; o covil das Bruxas continua só delas.

**Conferir:** `aetherius.json` é JSON válido (`node -e "require('./systems/sky-guilds/config/aetherius.json')"`).

## Passo 5: plugins e ordem

1. O servidor e **todos** os jogadores precisam dos mesmos plugins, na mesma ordem (guia 02).
2. `loadOrder` do `server-settings.json`, nesta ordem:
   1. plugins cheios na ordem do `loadorder.txt` do cliente público;
   2. plugins só do servidor;
   3. plugins leves (ESL) no fim.
3. Inclua `SkyGuilds.esp`, `SkyGuilds-BlackDoors.esp` e `SkyGuilds - Skyforge.esp` (este precisa do Sentinel).
4. HAG das Bruxas: tirar a flag ESL e carregar como plugin cheio, igual nos dois lados.

**Conferir:** abra o jogo e entre numa sede (por exemplo, Jorrvaskr). Se cair num lugar diferente, a ordem está errada.

## Passo 6: ligar no gamemode

```js
const path = require('node:path');
require('./systems/sky-guilds/bootstrap.cjs').install(mp, {
  serverRoot: process.cwd(),
  configFile: path.join(process.cwd(), 'systems/sky-guilds/config/aetherius.json'),
  // Autorização real da Staff do público (recomendado):
  authorizeStaff: ({ actorId, profile, permission, guild }) => staffDoPublico.pode(profile, permission),
});
```

`authorizeStaff` deve devolver `true` só para quem pode `guilds.leader.assign`. Nunca use `() => true`.

## Passo 7: cliente

1. Monte um mod (ou atualize o pacote do cliente público) com `cliente/Data` do zip.
2. Confira em `Platform/UI/aetheriusui/modules-config.js` a entrada `{"id":"guilds", ...}` (guia 02).
3. O `guilds-render.js` do cliente tem que ser **o mesmo** de `servidor/.../dist-client/guilds-render.js`.

**Conferir:** no jogo, Y abre o painel, e um líder de Magos, Alquimistas ou Companions vê a aba Tributos.

## Passo 8: subir e ler o log

1. Reinício completo (sem hot reload).
2. No log, procure:
   - uma linha `[SkyGuilds] portas da sede <guilda>: ...` por sede;
   - uma linha `[SkyGuilds] baús coletivos da sede <guilda>: ...` por sede;
   - nenhum `SKYGUILDS_INCOMPATIBLE`.
3. Se trocar plugins depois, apague `data/sky-guilds/door-index.json` e suba de novo.

## Passo 9: teste com dois jogadores

Siga o roteiro do guia 06 ("Teste no jogo com dois jogadores"). No mínimo:

1. A Staff nomeia o líder; ele convida o segundo jogador, que aceita.
2. Os dois veem a mesma lista de membros em menos de 1 segundo.
3. Portas: trancada barra os dois; destrancada deixa os dois passarem.
4. Baú coletivo: o que um põe, o outro vê, e a aba Registros mostra quem fez.
5. Covil das Bruxas: quem não é Bruxa não entra.
6. Tributos (se a Guarda estiver instalada):
   - o líder define um valor para uma região;
   - a Guarda leva a carroça;
   - um Ladrão recebe o aviso da região 3 minutos depois da partida;
   - o líder vê a região sair de "em débito" quando a carroça entrega.

## Passo 10: produção e volta atrás

- **Produção:** repita os passos 1 a 8 no servidor público. Mande o mod do cliente para os jogadores **antes** de reiniciar o servidor.
- **Volta atrás:** pare o servidor e restaure **juntos** o backup do passo 1 (`data/sky-guilds/`, gamemode, `server-settings.json` e o banco do SkyMP). Nunca restaure só o `state.json` por cima de um diário de inventário mais novo.
