# Aetherius · Acervo de informações e desenvolvimento SkyMP

**[Guia da staff](07-guia-da-staff/README.md) · [Progresso do servidor](07-guia-da-staff/progresso.md) · [Índice do acervo](INDICE.md) · [English](#english)**

Este é o acervo do **Aetherius RP** e uma base aberta para quem quer construir outro servidor de Skyrim Multiplayer. As pastas **00–07** documentam o Aetherius. As pastas **08–20**, as bibliotecas e os exemplos ensinam a criar sistemas independentes com regras fictícias.

| Quero… | Começar por |
|---|---|
| Atender um jogador ou consultar uma regra | [Guia da staff](07-guia-da-staff/README.md) e [glossário](07-guia-da-staff/glossario.md) |
| Entender uma decisão ou versão do Aetherius | [Sistemas](02-sistemas/README.md) · [Decisões](03-decisoes/README.md) · [Histórico do jogo](04-historico/CHANGELOG.md) |
| Montar meu primeiro servidor | [Instalação e primeiro aviso](08-getting-started/README.pt-BR.md) · [Projeto inicial](templates/skymp-server-starter/README.pt-BR.md) |
| Experimentar mecânicas de RPG | [12 laboratórios e 2 GameModes](examples/README.pt-BR.md) · [23 bibliotecas](packages/README.pt-BR.md) · [Patrulha no SkyMP](09-server-development/patrol.pt-BR.md) |
| Levar apenas o material reutilizável | [Exportar o kit](tools/README.pt-BR.md) · [Escolher uma biblioteca](packages/README.pt-BR.md) · [Licenças](LICENSING.md) |
| Atualizar o acervo | [Regras internas](REGRAS.md) · [Fluxo para contribuições públicas](CONTRIBUTING.md) · [Orientações para agentes](AGENTS.md) |

## Experimente sem instalar o jogo

Com Git e Node.js 22.14 ou 24 LTS com SQLite, rode os comandos abaixo em um terminal. Os testes locais funcionam sem conta, servidor privado ou instalação de dependências. O primeiro exemplo aceita uma mensagem, ignora a repetição e recusa um argumento inesperado. A oficina produz duas pipas e cobra uma única vez mesmo com a repetição do pedido.

Para escolher por tema, veja os [quatro percursos de aprendizagem](examples/README.pt-BR.md). Depois de clonar o repositório, use `npm run labs` para executar tudo ou `npm run labs -- quarry harbor` para acompanhar uma coleta e uma venda. Cada cenário tem seu próprio estado.

## English

**[First server](08-getting-started/README.md) · [Export the kit](tools/README.md) · [Library catalog](packages/README.md) · [Reference architecture](20-architecture/README.md)**

Aetherius RP maintains this knowledge base for its staff and for developers building independent SkyMP servers. Directories 00–07 describe the Brazilian server in Portuguese. The bilingual community guides, 23 standalone JavaScript libraries with TypeScript declarations, [12 labs and two GameMode templates](examples/README.md) use original examples. The kit contains no game files or live server implementation.

Use Git and Node.js 22.14 or 24 LTS with SQLite. The commands below run local checks and two examples without installing packages. Expect one welcome write and two paper kites with one charge. Run `npm run labs` for the full local collection or `npm run labs -- quarry harbor` for a harvest and a sale in separate scenarios. The [native integration guide](08-getting-started/README.md) identifies what still requires SkyMP and a licensed game installation.

```sh
git clone https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES.git acervo
cd acervo
npm run verify
node templates/skymp-server-starter/demo.cjs
node examples/workshop/demo.js
```

## Guias técnicos · Engineering guides

| Nº | Português brasileiro | English |
|---|---|---|
| 08 | [Primeiro servidor](08-getting-started/README.pt-BR.md) | [First server](08-getting-started/README.md) |
| 09 | [Servidor](09-server-development/README.pt-BR.md) | [Server development](09-server-development/README.md) |
| 10 | [Cliente](10-client-development/README.pt-BR.md) | [Client development](10-client-development/README.md) |
| 11 | [Rede](11-networking/README.pt-BR.md) | [Networking](11-networking/README.md) |
| 12 | [Sistemas de jogo](12-gameplay-engineering/README.pt-BR.md) | [Gameplay](12-gameplay-engineering/README.md) |
| 13 | [Dados](13-database/README.pt-BR.md) | [Storage](13-database/README.md) |
| 14 | [Interface](14-ui-development/README.pt-BR.md) | [UI development](14-ui-development/README.md) |
| 15 | [Mods](15-modding/README.pt-BR.md) | [Modding](15-modding/README.md) |
| 16 | [Segurança](16-security/README.pt-BR.md) | [Security](16-security/README.md) |
| 17 | [Desempenho](17-performance/README.pt-BR.md) | [Performance](17-performance/README.md) |
| 18 | [Operação](18-devops/README.pt-BR.md) | [Operations](18-devops/README.md) |
| 19 | [Testes](19-testing/README.pt-BR.md) | [Testing](19-testing/README.md) |
| 20 | [Arquitetura](20-architecture/README.pt-BR.md) | [Architecture](20-architecture/README.md) |

## Laboratórios · Labs

[Escolher por sistema](examples/README.pt-BR.md) · [Choose by system](examples/README.md) · `npm run labs -- --list`

| Executar na raiz · Run from root | Português | English |
|---|---|---|
| `node templates/skymp-patrol/demo.cjs` | [Patrulha do estuário](templates/skymp-patrol/README.pt-BR.md) | [Estuary patrol](templates/skymp-patrol/README.md) |
| `node examples/quarry/demo.js` | [Pedreira e ferramentas](examples/quarry/README.pt-BR.md) | [Quarry and tools](examples/quarry/README.md) |
| `node examples/harbor/demo.js` | [Mercado de consignação](examples/harbor/README.pt-BR.md) | [Consignment market](examples/harbor/README.md) |
| `node examples/apothecary/demo.js` | [Alquimia e atributos](examples/apothecary/README.pt-BR.md) | [Alchemy and attributes](examples/apothecary/README.md) |
| `node examples/ruins/demo.js` | [Masmorras e saques](examples/ruins/README.pt-BR.md) | [Dungeons and loot](examples/ruins/README.md) |
| `node examples/commons/demo.js` | [Guildas e moradias](examples/commons/README.pt-BR.md) | [Guilds and housing](examples/commons/README.md) |
| `node examples/post-office/demo.js` | [Correio e mensageiros](examples/post-office/README.pt-BR.md) | [Letters and couriers](examples/post-office/README.md) |
| `node examples/caravan/demo.js` | [Montarias entre regiões](examples/caravan/README.pt-BR.md) | [Mounts across regions](examples/caravan/README.md) |
| `node examples/workshop/demo.js` | [Oficina e pagamentos](examples/workshop/README.pt-BR.md) | [Workshop and payments](examples/workshop/README.md) |
| `node examples/expedition/demo.js` | [Combate cooperativo](examples/expedition/README.pt-BR.md) | [Cooperative encounter](examples/expedition/README.md) |
| `node examples/operations/index.js` | [Controle de entrada](examples/operations/README.pt-BR.md) | [Admission control](examples/operations/README.md) |
| `node examples/storage/demo.js` | [Recuperação de dados](examples/storage/README.pt-BR.md) | [SQLite recovery](examples/storage/README.md) |
| `node examples/hud/serve.mjs` | [Interface local](examples/hud/README.pt-BR.md) | [Local HUD](examples/hud/README.md) |

**Compatibilidade · Compatibility.** [SkyMP 9fb3913](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9) é a referência de código consultada. Os testes locais usam simulações. This is the source revision studied. Native game tests remain separate.

**Reutilização · Reuse.** [MIT para software novo · MIT for new software](LICENSE) · [CC BY 4.0 para os novos guias · CC BY 4.0 for new guides](LICENSING.md). A marca e os registros institucionais ficam fora dessas concessões. These grants exclude the brand and the server archive.

[Contribuições · Contributing](CONTRIBUTING.md) · [Código de conduta · Conduct](CODE_OF_CONDUCT.md) · [Segurança · Security](SECURITY.md) · [Suporte · Support](SUPPORT.md) · [Governança · Governance](GOVERNANCE.md) · [Créditos · Credits](AUTHORS.md) · [Marca · Brand](TRADEMARK.md) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md)
