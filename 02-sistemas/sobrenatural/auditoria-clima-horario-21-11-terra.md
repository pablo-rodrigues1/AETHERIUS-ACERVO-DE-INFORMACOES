---
titulo: "Auditoria de regressão — clima, horário e painel (21/11/2026)"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-21
tags: ["sobrenatural","documentacao"]
relacionados: ["README.md"]
metadados_atualizados: 2026-12-01
---

# Auditoria de regressão — clima, horário e painel (21/11/2026)

**Revisor:** Terra High (GPT-6.1 Terra). **Veredito:** não encontrei regressão comprovada de clima, horário ou ações ambientais do painel causada pelo céu sincronizado. A comparação de código e os testes de autoridade em memória apoiam esse resultado; **não provam funcionamento de ponta a ponta no F7, rede, DLL ou Skyrim**, ainda pendente de ensaio. Nenhum achado bloqueante foi constatado. A sincronização visual é eventual: os clientes só refletem uma mudança após entrega e aplicação do snapshot; latência/perda impede prometer ausência absoluta de dessincronização.

## Bases e escopo

- Servidor: `C:\Code\Aetherius - Servidor Local\source`, base `9e313e4406f7915209bf2beecba8a8642f53ac5d`, HEAD `79ce921793329bf98ef54776f23efe80e4d716b1`; inclui `48fb5fe`, `7dab4e2`, `a3ef672` e `79ce921`. A árvore compartilhada tem modificações não commitadas em outros arquivos, inclusive painel; não foram alteradas nesta auditoria. Comparação do delta usa objetos Git; testes HEAD do painel usam a árvore existente.
- Cliente: `C:\Code\Aetherius - Servidor Local\client-source`, `ae7c172` (antes de `7e175bb`), `6c78e250` (antes do relógio visual), HEAD `8cfa5534865257fd71345f14aacc2f9d1ab4035e`. Entre `ae7c172` e HEAD o único dos dois serviços ambientais alterado é TimeService.
- Espelhos oficiais em `C:\Code\Aetherius - OFICIAL\aetherius-server-main` e `C:\Code\Aetherius - OFICIAL\aetherius-client-main` são diretórios sem metadados Git; não é possível afirmar commit oficial. Os quatro arquivos ambientais do servidor oficial têm os mesmos blobs Git da base `9e313e4`: authority `446e0acf`, system `5492955d`, calendar `2fa09194`, regions `b0db71f4`. TimeService oficial corresponde ao anterior ao céu visual e weatherService oficial é idêntico ao HEAD examinado.
- ADR-0027 da main do Acervo, consultado via GitHub em 21/11: a atualização veta a opção original de escrever permanentemente `GameDaysPassed` e escolhe relógio visual isolado. Lidos também `ETAPA-2_ceu-sincronizado.md` e `ETAPA-2_lua-de-masser.md`.
- Código citado abaixo é relativo a `source` ou `client-source` indicados acima. A análise cobre as mudanças identificadas e não constitui revisão geral de todas as alterações locais paralelas.

## Comparação por função

| Função | Antes → depois e evidência | Teste / limite |
|---|---|---|
| Relógio, época e snapshot | `server/ts/systems/environmentAuthority.ts:241-249`: mesmo `gameMinutes`, calendário, escala, revisão e `gameDaysPassed` opt-in; acrescenta `skyDaysPassed=(gameMinutes-época)/1440`, limitado a 0–3.600.000 ou `null`. `calendar.ts` e `weatherRegions.ts` sem diff. | Masser HEAD valida época deslocada com flag ligada e desligada; teste isolado abaixo valida igualdade após operações. Fora do domínio a projeção visual é invalidada, não altera relógio civil. |
| `time.setHour` | `environmentAuthority.ts:291-298`: próxima ocorrência, avança um dia se a hora já passou; mesmo handler anterior. A projeção usa a mesma amostra (`:244-248`). | Fixture na base e HEAD define 02h e confere hora; HEAD confere fórmula visual. Não mede convergência no jogo. |
| `time.pause` / `resume` | `:308-309`: ancora instante, pausa em escala zero e retoma escala salva; sem alteração. Snapshot visual usa a âncora comum; cliente extrapola pela escala em `client/src/services/services/timeService.ts:82-100`. | Fixture passa nos dois: relógio parado após 60 s e resume em 24×; fórmula verificada no HEAD. Ainda depende da entrega do pacote e evento nativo. |
| `time.scale` / `default` | `:300-310`: escala 0–100, captura instante, preserva escala de retomada e padrão 12; sem alteração. | Fixture base e HEAD 24× por 60 s, pausa/retomada e default 12; fórmula visual no HEAD. |
| `time.set` / calendário opt-in | `environmentSystem.ts:65`, `environmentAuthority.ts:282-288`: exige `AETHERIUS_WEATHER_LAB_CALENDAR=1`, datas anteriores à época rejeitadas. `gameDaysPassed` continua `null` com flag desligada. | Fixture rejeita com `UNAVAILABLE` sem flag e aceita ano 200 com flag, na base e no HEAD. Masser verifica ambos os modos. |
| Clima global, salvar e limpar | `environmentAuthority.ts:263-279`, `:230-239`: catálogo autorizado, duração 0 indefinida ou 1–1440 min; global tem prioridade sobre regional. | Fixture base e HEAD: `weather.save`, `global.set`, expiração em 1 minuto e `global.clear`; precedência e retorno automático conferidos. |
| Clima regional e duração | `environmentAuthority.ts:263-272,280-281`, `:217-226`: região deve existir, expiração usa prazo monotônico, clear devolve camada global ou automática; inalterado. | Fixture base e HEAD: `region.set`, preempção global, expiração global restaura regional e `region.clear` restaura automático. Não testa cada região real. |
| Persistência e revisões | `environmentAuthority.ts:113-145,193-214`: recuperação, controle de revisão e commit não mudaram; relógio visual é calculado, não persiste campo novo. | Fixture de repositório em memória verifica revisões esperadas e reinicialização; não exercita banco real, concorrência, outbox nem falhas transacionais. |
| Pacotes e cadência | `environmentSystem.ts:137-181`: `gameTime` e `weather` continuam com sessão e sequência crescente compartilhada; polling 2 s, tempo a cada 30 s e em mudança/replay, clima por alteração/região/pedido. Snapshot de tempo ganha campo opcional; clima preservado. | Diff de código, sem teste de transporte real. Requisições sofrem limite compartilhado de 2 s já existente. |
| Painel/F7 | `server/gamemode/admin-panel/extension-catalog.cjs:33-48`, `aetherius-tools.cjs:31-32,218-225,337-339`: catálogo e encaminhamento dos comandos ambientais permanecem no commit; handlers acima não mudaram. | F7 existente passa, mas seus testes exercitam ações do Sobrenatural, **não** comprovam essas ações ambientais de ponta a ponta; fixture chama diretamente autoridade. |
| Cliente: hora e `0x39` | `timeService.ts:35-47,109-149`: sessão/ordem, hora `0x38` e escala `0x3a` continuam; `0x39` só é escrito quando `gameDaysPassed` recebido não é nulo. Com servidor examinado isso só ocorre com flag de laboratório. Céu usa evento separado `:65-100`. | `time-service.test.cjs` HEAD 6/6, inclusive preservação de 0x39 fora do lab e compatibilidade com pacote do lab. Cliente não verifica a flag de forma independente: confia no campo do servidor. |
| Cliente: clima | `client/src/services/services/weatherService.ts:45-77,122-145`: aceita `weather`, resolve FormDesc e aplica `forceActive`/`setActive`; idêntico à base e ao oficial. | Comparação textual; não foi localizada suíte própria do serviço nem teste em jogo. |

## Testes executados

- Node `--test server/gamemode/survival-environment.test.js server/gamemode/core/survival-weather.test.js`: base 9e313e4 exportada com `git archive` para diretório temporário **18/18**, HEAD **18/18**. Esses testes cobrem Survival e leitura/sorteio legado, não os handlers da autoridade ambiental.
- `node --test client/meridian/time-service.test.cjs`: HEAD **6/6**. Esse arquivo de testes foi introduzido no candidato e não existe em `6c78e250`; não há resultado base equivalente, não se pode chamar os 6 testes de comparação antes/depois.
- `node --test overlays/sobrenatural/teste-painel-f7.cjs overlays/sobrenatural/teste-revisao-f7.cjs source/server/gamemode/supernatural/tests/masser.test.cjs`: HEAD **23/23**, sendo dois arquivos F7 e 21 casos Masser; F7 é específico do Sobrenatural. Não foi executada uma bateria F7 equivalente sobre uma cópia integral da base.
- Fixture temporária independente em `C:\Users\pablo\AppData\Local\Temp\aetherius-audit-99bf29aa-7c7f-476b-a52d-a7656b04faa1\audit.cjs`: bundla via esbuild a autoridade TypeScript exportada de `9e313e4` e a do HEAD; em cada uma testa flag `false` e `true`, ações e precedência descritas na tabela, revisão e restart. **4/4 configurações passaram**. No HEAD também verifica a fórmula de `skyDaysPassed` após pausa, escala, hora e data. Repositório em memória e relógio simulado, não substituem teste real. Executar com `node <fixture> <caminho-para-environmentAuthority.ts>`; a cópia da base está no mesmo diretório temporário em `server/ts/systems/environmentAuthority.ts`.

## Achados e limites

Nenhum defeito comprovado nesta auditoria. A cobertura da interface ambiental real, do banco, transporte e aplicação visual em jogo permanece aberta; isso é limite de evidência, não falha demonstrada. A visualização da lua acompanha o relógio comum depois de propagado o próximo pacote, com compensação estimada de meio RTT, e expira em 90 s sem amostra válida; um salto de hora ou escala pode produzir divergência transitória até o cliente receber e aplicar a mudança. Para fechar a validação, exercitar F7 em dois clientes: global/regional, duração e clear; pausa, retomada, escala e `setHour` atravessando meia-noite; conferir horário, fases e `0x39` com a flag desligada, e repetir `time.set` somente com a flag ligada. Guardar pacotes e logs caso haja divergência persistente.
