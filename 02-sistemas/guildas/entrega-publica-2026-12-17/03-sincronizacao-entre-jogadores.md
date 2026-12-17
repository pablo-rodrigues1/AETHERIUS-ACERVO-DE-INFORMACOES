---
titulo: Guildas — sincronização entre jogadores
tipo: sistema
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-17
tags: [guildas, skymp, servidor-publico, entrega]
relacionados: [README.md, ../README.md, ../diario.md]
---

# 3. Sincronização entre jogadores

## Resumo

O servidor é a única autoridade: ciclo de 500 ms, propriedades SkyMP por jogador e por vizinhança, eventos do cliente, itens só pelo diário SkySocial e visão das portas calculada por jogador. Parte da [entrega pública de 17/12/2026](README.md).


## Ideia geral

O servidor é a única autoridade. O jogo de cada jogador só **mostra** o que o servidor mandou e **pede** ações. Ele nunca decide quem é membro, quem abre uma porta ou quanto item tem num baú.

```
Jogador A aperta E / clica no painel
   -> evento (_skyGuilds...) ou mp.onActivate chega ao servidor
   -> servidor confere: membro? cargo? distância? porta trancada? inventário livre?
   -> grava em data/sky-guilds/state.json (atômico) e no diário de inventário (itens)
   -> atualiza as propriedades de TODOS os jogadores afetados
   -> no próximo ciclo (500 ms), cada jogo recebe a sua visão e aplica
```

Por isso dois jogadores nunca veem coisas diferentes por muito tempo. Se o jogo de alguém mostrar algo errado, o próximo ciclo do servidor corrige.

## O ciclo de 500 ms

`src/index.js` roda `refresh()` a cada 500 ms (`tickMs`). Em cada ciclo, para todos os jogadores online:

- remonta o modelo do painel de cada jogador (membros, cargos, convites, baús, tributos...) e só manda se mudou;
- atualiza a visão das sedes (portas bloqueadas ou livres **para aquele jogador**);
- avança os temporizadores: contratos da Mãe Noite, rituais (somem após 10 min para todos), Portas Negras, cofre dos Ladrões (limpeza de 1 hora), avisos da carroça valiosa (3, 13 e 23 min após a partida), Manto das Sombras e poço de sacrifício (este checa a cada 200 ms).

Quando o líder convida, promove, tranca uma porta ou muda um tributo, todos os membros online veem a mudança em até meio segundo, sem reabrir nada.

## Propriedades sincronizadas

O SkyMP manda cada propriedade ao dono (`isVisibleByOwner`) e/ou aos jogadores próximos (`isVisibleByNeighbors`). O código `updateOwner`/`updateNeighbor` roda no jogo de quem recebe.

| Propriedade | Quem recebe | O que faz no jogo |
|---|---|---|
| `skyGuilds` | Só o dono | Modelo do painel daquele jogador: guildas, cargo, membros, abas permitidas, token da sessão |
| `skyGuildsHallWorldV1` | Só o dono | Portas das sedes que **aquele** jogador pode ou não atravessar, ponte levadiça dos Alquimistas, portas de viagem pelo servidor |
| `skyGuildsDoorSealV1` | Dono e vizinhos | Fica na porta: trancada ou livre (portas do Colégio de Winterhold) |
| `skyGuildsOfficeChestsV1` | Só o dono | Nome nativo dos baús e bancadas ("Baú do Líder", "Tesouraria dos Ladrões", "Manuscritos de Namira"...) |
| `skyGuildsCraftV1` | Dono e vizinhos | Animação de fabricação (os outros veem o jogador trabalhando) |
| `skyGuildsBook` | Dono e vizinhos | Livro escrito: título e páginas iguais para quem pega o livro |
| `skyStolenMarks` | Só o dono | Quais itens do inventário estão marcados como roubados |
| `skyGuildsLockpick` | Só o dono | Estado da bancada de gazuas |
| `skyGuildsNativeDoorsV1` | Só o dono | Portas Negras da Irmandade (pergunta e resposta) |
| `skyGuildsMotherVoiceV1` | Só o dono | Falas da Mãe Noite (só o Ouvinte ouve) |
| `skyGuildsRitualV1` | Só o dono | Montagem do Sacramento Negro |
| `skyGuildsShadowV1` | Dono e vizinhos | Manto das Sombras: o corpo some no jogo dos **outros**, e o dono vê o efeito de visão |
| `skyGuildsExecutionV1` | Dono e vizinhos | Execução furtiva: a animação pareada aparece para atacante, vítima e quem estiver perto |
| `skyGuildsVault`, `skyGuildsRitualProp` | Ninguém | Dados internos do servidor guardados no próprio objeto |

Regra para quem for mexer: o SkyMP usa **um único `ctx.state`** para todas as funções `updateOwner`. Toda chave tem prefixo do sistema (`ctx.state.skyGuildsHall...`, nunca `ctx.state.at`). Uma chave genérica já quebrou outro sistema que dividia o mesmo nome.

## Eventos do jogo para o servidor

| Evento | Quando dispara | O que o servidor confere |
|---|---|---|
| `_skyGuildsAction` | Clique no painel | Token da sessão do painel, guilda aberta, permissão do cargo; limite anti-spam |
| `_skyGuildsHallDoor` | E numa porta de sede que viaja pelo servidor | Membro, ou porta destrancada e sede pública; distância; trava; não está morto nem sendo roubado |
| `_skyGuildsCollegeDoor` | E numa porta do Colégio | Igual, com as regras do Colégio |
| `_skyGuildsNativeDoorAction` | Resposta na Porta Negra | Resposta certa, sessão aberta pelo próprio E do jogador |
| `_skyGuildsRitualAction` | Montar ou cancelar o Sacramento Negro | Itens no inventário, local, rascunho das Tendas |
| `_skyGuildsLockpick` | Bancada de gazuas | Membro dos Ladrões, minério suficiente |
| `_skyGuildsPosture` | Agachado ou arma na mão | O jogo informa a postura; o servidor guarda e usa no Manto e na Execução |
| `_skyGuildsMotherVoiceAck` | Fala da Mãe Noite terminou | Avança a fila de falas |

Além disso, as Guildas se encadeiam em `mp.onActivate` (E nos objetos nativos). Cada gancho só responde pelos objetos dele e passa os outros adiante, sem quebrar outros sistemas que também usam `onActivate`.

## Itens: sempre pelo diário de inventário

Qualquer movimento de item (baús, oficinas, cofre, gazuas, tributos em septims, livros) é **uma transação** do diário do SkySocial (`journal.commit`), com um objeto-testemunha.

- **Nada duplica:** se o servidor cair no meio, o diário ou aplica tudo ou nada.
- **Inventário ocupado:** enquanto um jogador está em troca, roubo ou outra transação, a ação espera com o aviso "Inventário ocupado".
- **Baús coletivos:** são contêineres reais do mundo. Dois membros abrindo o mesmo baú veem o mesmo conteúdo, e cada retirada ou depósito fica auditada (quem, o quê, quando). O limite é 300 de peso por baú.

## Portas: o que cada um vê

- **Destrancada:** qualquer jogador passa, membro ou não. Vale em todas as sedes, menos o covil das Bruxas, que é só delas.
- **Trancada:** ninguém passa, nem o líder. O líder destranca pelo painel ("Portas da sede").
- A visão é calculada por jogador (`skyGuildsHallWorldV1`). Por isso um não-membro diante do covil das Bruxas vê a porta bloqueada, enquanto uma Bruxa ao lado a vê aberta.
- Portas de carregamento (que levam a outra célula) são bloqueadas no jogo e viajam **pelo servidor**. Assim, servidor e jogo concordam sobre onde o jogador está.

## Avisos

Todos os avisos usam a notificação nativa do Skyrim (`Debug.notification`); com o HUD do Aetherius, aparecem no canto superior direito. Não há textos flutuantes nem marcadores "E" desenhados por cima do jogo: toda interação é E no próprio objeto (livro, barril, mesinha, porta).

## Personagem desconectado

Quem sai do jogo continua membro. O servidor guarda tudo em `state.json`; ao voltar, o jogador recebe o painel e a visão das sedes já no primeiro ciclo. Convites expiram. Tributos vencidos se acumulam semana a semana.
