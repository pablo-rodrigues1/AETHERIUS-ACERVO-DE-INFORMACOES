---
titulo: Guildas — entrega para o servidor público (17/12/2026)
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-17
tags: [guildas, skymp, servidor-publico, entrega]
relacionados: [README.md, ../README.md, ../diario.md]
---

# SkyGuilds: Sistema de Guildas do Aetherius (SkyMP)

## Resumo

Entrega das Guildas para o dev integrar no Aetherius RP público: código do servidor, arquivos do cliente e guia passo a passo. É a mesma versão que roda e foi testada no servidor privado em 17/12/2026; ainda não foi homologada no público nem com dois jogadores humanos.

## Pacote (fora do acervo)

O acervo só aceita `.md`, então o ZIP é entregue à parte pelo Melekyy.

| Campo | Valor |
|---|---|
| Arquivo | `SkyGuilds-Aetherius-2026.12.17-Publico.zip` |
| Tamanho | 12.331.022 bytes, 391 entradas |
| SHA-256 | `c0a5d771a1b560fd5b6e2cb5f60e3677bd4e65e871d840d4a435a1b064ab0f45` |
| Conteúdo | `servidor/systems/sky-guilds` (código, config, testes, ferramentas), `cliente/Data` (plugins, painel, sons, editor de livros), `docs/` (estes mesmos guias) |
| Testes | 300 aprovados no privado; no pacote, 296 aprovados e 2 que dependem de arquivos do privado |


Pacote para o Dev instalar no servidor público SkyMP Aetherius RP. Versão de 17/12/2026, a mesma que roda no servidor privado de testes.

**Comece por [00-passo-a-passo-servidor-publico.md](00-passo-a-passo-servidor-publico.md):** é o roteiro em ordem, com o que conferir em cada passo.

## Novidades desta versão

- **Tributos por região** (Magos, Alquimistas, Companions): o líder define um valor por semana para cada uma das 9 regiões. Região que não pagou aparece "em débito" só para o líder.
- **Aviso da carroça de tributos** para a Guilda dos Ladrões: nativo, 3 minutos depois que a carroça parte, e depois a cada 10 minutos, 3 vezes. Diz só a região onde ela está.
- **Portas das sedes:** destrancada abre para qualquer pessoa, trancada fecha para todos (o covil das Bruxas é só delas).
- **Interações nativas:** tudo é E no objeto do jogo, sem avisos flutuantes.
- **Bruxas:** Manuscritos de Namira (livros em branco) e poço de sacrifício com morte direta.

É um módulo de servidor (Node, `systems/sky-guilds`) mais os arquivos do jogo (plugins, interface do painel, sons). O servidor decide e guarda tudo. Cada jogador vê o mesmo estado, porque o servidor manda a cada jogador só o que ele pode ver. Os detalhes estão em [03-sincronizacao-entre-jogadores.md](03-sincronizacao-entre-jogadores.md).

## O que tem aqui

| Pasta | O que é |
|---|---|
| `servidor/systems/sky-guilds/` | Módulo do servidor: `bootstrap.cjs`, `src/`, `config/`, `dist-client/`, `tools/`, `tests/` |
| `servidor/systems/sky-guilds/config/aetherius.json` | Configuração completa usada no Aetherius (é a `private-config.json` do servidor de testes, sem as entregas de teste) |
| `cliente/Data/` | Tudo o que vai para a pasta `Data` do Skyrim de cada jogador (ou um mod no MO2) |
| `docs/` | Guia completo, em ordem de leitura |
| `docs/historico/ (só no zip)` | Documentos antigos das versões anteriores (R28 a R44). Só para consulta: onde contradizem os guias 01 a 06, vale o guia novo. |

## Ordem de leitura

0. [00-passo-a-passo-servidor-publico.md](00-passo-a-passo-servidor-publico.md): o roteiro completo, em ordem.
1. [01-instalacao-servidor.md](01-instalacao-servidor.md): como ligar o módulo no gamemode, dependências e primeira subida.
2. [02-instalacao-cliente.md](02-instalacao-cliente.md): arquivos do jogo, mods necessários e ordem dos plugins.
3. [03-sincronizacao-entre-jogadores.md](03-sincronizacao-entre-jogadores.md): como o estado chega a todos os jogadores e o que cada um vê.
4. [04-guildas-e-sistemas.md](04-guildas-e-sistemas.md): cada guilda e facção, cargos, sedes, baús, portas, oficinas, tributos e regras.
5. [05-configuracao.md](05-configuracao.md): cada chave de `aetherius.json` e dos arquivos `config/*-hall.json`.
6. [06-testes-e-diagnostico.md](06-testes-e-diagnostico.md): testes automáticos, mensagens de log e problemas conhecidos.

## Resumo rápido (o roteiro completo está no guia 00)

1. Copie `servidor/systems/sky-guilds` para `systems/sky-guilds` do servidor.
2. Confira se os sistemas de que as guildas dependem já carregam antes: SkySocial (diário de inventário), SkyDeath (morte), Roubo, Tendas e Sobrenatural (veja o guia 01).
3. Ajuste `config/aetherius.json`: `adminProfiles` (quem nomeia líderes) e `books.nativeLibrary` (caminho do addon dos livros).
4. No gamemode, depois desses sistemas, adicione:
   ```js
   require('./systems/sky-guilds/bootstrap.cjs').install(mp, {
     serverRoot: process.cwd(),
     configFile: require('node:path').join(process.cwd(), 'systems/sky-guilds/config/aetherius.json'),
   });
   ```
5. Instale `cliente/Data` em todos os jogadores, com os mesmos plugins e a mesma ordem do servidor (guia 02).
6. Reinicie o servidor por completo (sem hot reload) e confira no log: `[SkyGuilds] portas da sede ...`, `baús coletivos da sede ...` e nenhum erro `SKYGUILDS_INCOMPATIBLE`.

No jogo, o painel abre com **Y** (tecla do painel de Guildas) ou pela aba Guildas da interface Northstar.
