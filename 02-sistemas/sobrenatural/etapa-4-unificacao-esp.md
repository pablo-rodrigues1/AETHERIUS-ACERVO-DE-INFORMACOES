---
titulo: "Etapa 4 — Unificação do ESP e da pasta do Sobrenatural"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-21
tags: ["sobrenatural","documentacao"]
relacionados: ["README.md"]
metadados_atualizados: 2026-12-01
---

# Etapa 4 — Unificação do ESP e da pasta do Sobrenatural

**21/11/2026 · Sol High · candidato construído fora do MO2 · revisão Neon e autorização para instalação pendentes.**

O dev aprovou a pasta e o ESPFE com nome `AETHERIUS - SOBRENATURAL`, o início limpo dos dados de teste LOCAL após backup integral, o fork do céu nos três perfis e a distribuição dos assets DVA e WAV. O Lobisomem do kdu, Miggyluv's Eyes e os demais terceiros seguem como dependências separadas. As três correções da Fase 1 incorporam a raiz MeridianUI completa por provedor, os 16 assets de runtime da UI e a distinção entre o laboratório e a primeira publicação oficial. Investigação corrigida (referência local, fora do acervo, `investigacoes/INVESTIGACAO_21-11_unificar-esp.md`) · [Resposta à revisão](revisao-unificar-esp-neon.md#resposta-do-autor--sol-high-21112026) · [ADR-0028 no Acervo](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/blob/498d814/03-decisoes/ADR-0028-sobrenatural-esp-unificado.md)

## Artefatos e entrada normal de build

Em `C:\Code\Aetherius - New Systems\Sobrenatural\entregas\Unificacao_ESP_21_11\`:

| Artefato | Conteúdo e proveniência |
|---|---|
| `AETHERIUS - SOBRENATURAL\AETHERIUS - SOBRENATURAL.esp` | ESPFE v1.71, 167 records (149 novos, 18 overrides), SHA-256 `95d3ef67cfe680544f77f9ae25c46bd67168deb4289f82cdc12263eb36605061` e CRC32 com sinal `2067681845`. |
| `AETHERIUS - SOBRENATURAL\AETHERIUS - SOBRENATURAL.bsa` | BSA SSE v105 com 6 NIF e 40 DDS. Mesmo conteúdo e SHA-256 do BSA DVA Visuals `3c17595c49db14eaf8d2dd45651d60b21f483d66dacb6ff249afcf6dbb85cf15`. O nome acompanha o novo provedor. Créditos de origem DVA 1.4: Aipex8 e TaikoDragon. |
| `AETHERIUS - SOBRENATURAL\sound\` | 61 WAV SFX e 4 WAV da Bruxa provenientes da entrega 20/11. Os 65 ficam soltos para aplicar os caminhos já usados em jogo. Isso preserva os 25 overrides sobre Hypertrichosis e evita alterar a forma de carregamento dos WAV da Bruxa. |
| `AETHERIUS - SOBRENATURAL\SKSE\Plugins\po3_MoonMod.dll` e `Docs\AetheriusCeu\` | Fork `18ef3eb` para Skyrim Steam AE 1.6.1170, SHA-256 `7bad2a4cfc59259420ce39dc9a2fee07f42052c70276f714b8724eb4f6ac2e8b`, licença MIT e créditos. O upstream continua ativo para o ESP e as texturas. |
| `form-map.json` | Catálogo técnico de todos os 167 registros com assinatura, EDID, FormKey anterior/final e provedor anterior. Inclui hashes e masters dos binários usados e SHA-256 dos 70 arquivos da pasta de jogo. |
| `integracao\laboratorio\` | Proposta de `aetherius-loadorder.json`, `plugin-slots.lock.json` e arquivos MO2 do LOCAL (438 plugins). `integracao\slots-deslocados-laboratorio.json` lista os 34 deslocamentos regulares. |
| `integracao\primeira-publicacao\` | Proposta de ordem, lock e perfis versionados GRÁFICO/PERFORMANCE (441 plugins). Parte do espelho oficial, preserva os 437 slots travados e acrescenta o ESPFE e os três plugins externos aprovados como dependências separadas. |
| `integracao\catalogo-aparencia.json` e `security-manifest.delta.json` | 42 FormKeys de aparência consumidos pelo servidor, conferidos por assinatura e EDID. Delta do hash da DLL autorizada para uso ao preparar o manifesto oficial. Os seis TXST usados via HDPT e as duas FLST internas constam no mapa completo. |
| `integracao\ui-core-mod\` | Build completo do UI Core para o laboratório, feito com o empacotador do cliente e o runtime Meridian do mod LOCAL. A única raiz `MeridianUI` contém 16 ativos do módulo validados por hash, incluindo `witch-gauge-reference.png`. O `Platform\Plugins\skymp5-client.js` tem SHA-256 `976562fff0f3a4cea6f05b485446d18d6b7e8183ad1faaf9e590458bdac128a7`. É um build de desenvolvimento sem verificação Authenticode. Para produção, gerar o UI Core a partir da base de release e com o fluxo de assinatura oficial. |
| `integracao\{servidor-unificado,cliente-unificado,overlay-regressao-unificado}.patch` | Patches do código e da regressão. Passaram em `git apply --reverse --check` nas respectivas árvores de trabalho. |

Reprodução dos artefatos de jogo e manifestos, com PowerShell em `C:\Code\Aetherius - New Systems` e uma pasta de saída limpa. O montador recusa substituir um candidato existente.

```powershell
$pack = Resolve-Path 'Sobrenatural/entregas/Unificacao_ESP_21_11'
$lab = 'C:/Code/Aetherius - Servidor Local'
python "$pack/gerar-candidato.py" "$lab/tools/native/sky-moons"
node "$pack/gerar-manifestos.cjs" $lab 'C:/Code/Aetherius - OFICIAL' 'C:/modOrganizer'
```

O montador aceita os hashes da entrega 20/11 e dos artefatos DVA/céu aprovados. Preserva byte a byte os corpos e cabeçalhos dos 116 records do ESP base e inclui o override `0C4DE1:Skyrim.esm` sem alteração de campos. Os cinco FormLinks de Visões, `MDOB`, `ETYP` e três `EFID`, são todos de Skyrim. `Update.esm` não precisa entrar na lista de masters direta, que continua `Skyrim.esm`, `Dawnguard.esm`, `MasterSpellsRunes.esp` e `Curse of the Vampire.esp`. A dependência transitiva de Update dos outros masters continua na ordem de carga. As 12 HDPT visuais apontam para os TXST remapeados em `TNAM` e conservam os `RNAM` de raça externa. Os `LNAM` das duas FLST apontam para as 12 HDPT remapeadas. Os IDs locais do ESP principal ficam em `800–868`, os do derivado vão de `800–832` para `900–932` com o buraco `930` preservado. O build mantém as permissões e os paths dos assets definidos.

## Código e verificações

Bases do laboratório em `C:\Code\Aetherius - Servidor Local`, servidor `9f01499` e cliente `3c80c2c`.

- `source/server/gamemode/supernatural/vampire-appearance.js` usa o namespace do ESP consolidado. Espera HDPT femininos `90E–913`, masculinos `914–919`, TXST raciais e de boca `906–90D,91A–92F`. `veil-eyes.js` resolve por descritor com round-trip do FormKey e confere assinatura/EDID. O resolvedor de Miggyluv mantém seu contrato. Os dois módulos espelhados em `overlays/sobrenatural/files` são idênticos aos da fonte.
- `client-source/client/src/sync/appearance.ts` aplica as mesmas faixas e exige o FormID do `Game.getFormFromFile` na faixa leve. Olho/rosto mudam no ator existente e os paths da HUD e das formas foram preservados. O módulo de interface continua sob `client/ui-core/modules/supernatural` e seu asset de PNG é obrigatório.
- O diff da cópia completa com o UI Core ativo mostra quatro diferenças de fim de linha na HUD e o módulo vindo de `client-source`, que já inclui o botão do Lorde concedido pelo F7. Os binários Meridian e SKSE coincidem. O pacote de teste deixa arquivos de backup, teste, INI desabilitado e manifesto de release anterior na cópia de origem. O instalador futuro preserva essa cópia para rollback.
- O catálogo técnico novo confirma os 42 FormKeys usados pelas variantes do DVA. O catálogo de itens F7 continua com endereços relativos a plugins e não tem entradas dos plugins retirados. As requisições e concessões autoritativas de maldição, inclusive as keywords privadas e o ledger normal, seguem pelo F7/servidor. O client distribui apenas o estado de apresentação.
- O houseCARL leu **167/167** pelo caminho absoluto do ESPFE. Conferiu a assinatura e EDID dos registros, `VampireHuntersSight` com três efeitos, os links das duas FLST e HDPT→TXST. A listagem do BSA homônimo contém os mesmos 46 assets. Os três hashes dos ESPs ativos de origem no MO2 representam os originais, antes da futura troca.
- Node **569/569 por modo de alimentação** (`true` e `false`), incluindo o teste de rejeitar EDID homônimo em outro plugin. Aparência direcionada **10/10**, F7 e revisão F7 **2/2**, serviço standalone aprovado, sync de plugins/HUD da Lua **13/13**. Logs ampliados em `%TEMP%\aeth-esp-462-node-{true,false}.log`.
- Catch2 Release, `AETHERIUS_LORD_TEST_ESP` apontando para o ESPFE candidato, **81 asserções em quatro casos** (`[VampireStrength],[VampireLordStats],[VampireLordConcentration],[BatDash]`). O executável já compilado espera os dados em `X:/runtime/server/data`. Foi usado mapeamento temporário do laboratório com `subst`, retirado ao terminar. CTest do MoonMod **1/1**. TypeScript `--noEmit` e webpack 5.94.0 passaram e o bundle foi incluído no UI Core de ensaio.
- O gerador usou o mesmo leitor `source/server/tools/client-plugins.js` do Prepare. Confirmou LOCAL com 34 mudanças de slot regular, paridade de nome/bytes/ordem dos dois perfis versionados oficiais do espelho e os 437 slots do lock preservados na lista nova. Miggyluv é `FE138` na primeira publicação oficial, não um deslocamento de um plugin já publicado.
- A revisão estática e os testes de laboratório não exercitam a montagem do BSA pelo motor, a raiz canônica no CEF real, áudio, o SKSE efetivo em jogo ou dois clientes com os perfis de release. Esses são critérios de homologação.

## Roteiro para após revisão Neon e autorização do dev

### Backup e troca no LOCAL

1. Parar Skyrim, MO2 e o servidor local. Preservar o estado completo fora do MO2 com data e hashes. Incluir `C:\modOrganizer\profiles\AETHERIUS - LOCAL\` inteiro (incluindo saves de perfil), saves e co-saves de teste do diretório global caso o perfil use essa opção, pastas antigas de mod, bundle, settings, configs/locks e o runtime anterior. Para dados do laboratório, guardar `C:\Code\Aetherius - Servidor Local\state\` (incluindo `postgresql`), `runtime\server\world-local`, `runtime\server\storage` e a persistência e o manifesto em `runtime\server\data`. Guardar também os demais caminhos de persistência usados pela configuração de teste. Fazer backup com PostgreSQL parado. Conferir integridade e capacidade de restauração antes da troca.
2. Instalar a pasta candidata `AETHERIUS - SOBRENATURAL` com prioridade maior que Hypertrichosis e MoonMod original. Aposentar os mods antigos de SFX, DVA Visuals e Céu Sincronizado LOCAL sem apagar as cópias de rollback. Na pasta mista `AETHERIUS - SERVIDOR LOCAL` retirar somente Visões e os quatro WAV da Bruxa, com backup. Manter as configurações e atualizar seu `Platform\Plugins\skymp5-client.js` com o bundle do candidato, pois essa pasta vence sobre o bundle do UI Core no LOCAL.
3. Usar a cópia completa do UI Core LOCAL para os assets Meridian. O mod consolidado fica sem árvore MeridianUI. Deixar a transformação e o ESP do kdu como dependências separadas, assim como Curse of the Vampire, Manbeast, MasterSpellsRunes, Miggyluv, Colored Magic Auras, New Creature Animation e o MoonMod original do lab. Manter o INI efetivo do Rudy e a Address Library de AE 1.6.1170. Checar hash e um único vencedor `SKSE/Plugins/po3_MoonMod.dll`.
4. Aplicar a proposta de perfil LOCAL após comparar cada arquivo com o backup real, sincronizar a cópia versionada do perfil do cliente e confirmar no VFS que o ESPFE com CRC32 `2067681845` em `FE137` traz os masters antes dele. Visões e DVA Visuals deixam a ordem. Comparar o manifesto que o `scripts\Prepare.ps1` gera após `Build.ps1` com a proposta (438 plugins). Usar os hashes do artefato. O Prepare usa os arquivos efetivos do MO2, então deve rodar depois da troca de perfil.
5. Para iniciar com dados limpos, após confirmar o backup, arquivar o estado legível pelo `scripts\Reset.ps1` do laboratório. Esse script move `state`, `world-local`, `storage` e os JSON de persistência `aetherius-*.json` para um arquivo de recuperação. Conferir quaisquer outros arquivos legados mapeados no passo 1. Inicializar estado limpo pelo fluxo existente do laboratório e começar com personagem e save de teste novos. O script não é aplicado no OFICIAL. Validar o fluxo com o servidor inicialmente parado e só abrir conexões depois de conferir os hashes dos dois lados.

### GRÁFICO — QUALIDADE e PERFORMANCE

- **Ensaio nesta máquina.** Usar cópias dos perfis e dados de teste limpos. Gerar ambos a partir dos perfis versionados da proposta de primeira publicação para evitar herdar as diferenças locais de DVA Visuals e Miggyluv. Se for necessário promover a ordem dos perfis já alterados na máquina, verificar as diferenças de slot de OAR e eyes, e separar essas cópias do servidor oficial. No GRÁFICO há uma cópia DVA Visuals que perde sua entrada. No PERFORMANCE local Miggyluv já ocupa `FE137`.
- **Primeira publicação oficial.** Preservar toda a ordem existente nos dois perfis versionados do cliente. Acrescentar de forma igual o ESPFE unificado (`FE137`), e manter as três dependências separadas (`Miggyluv's Eyes.esp` `FE138`, `Colored Magic Auras.esp` `FE139`, `Werewolf_New_Anim.esp` `7E`). A identidade e o slot do ESP kdu continuam no lock. Validar a ordem real e os 437 slots contra a proposta. Dados oficiais seguem no lugar porque a publicação acrescenta formas novas e conserva os slots usados.
- Priorizar o mod unificado sobre Hypertrichosis e MoonMod upstream nos dois perfis. Manter cada mod de terceiros ativo quando exigido e validar a mudança esperada de SFX da Fera. Entregar o UI Core como uma única raiz completa, pacote oficial assinado e compilado sobre a base oficial, com os 16 assets do módulo. Gerar o lock, o manifesto de segurança completo com o fork e o manifesto/CRC do servidor no fluxo de release. O delta de segurança desta entrega indica o hash e o provedor que devem entrar. O sync deve aceitar os dois perfis oficiais em paridade. Conferir o INI do MoonMod e o log SKSE em cada perfil e na segunda máquina.

### Aceite e reversão

Testar a inicialização, TAB → Sobrenatural e outras rotas do CEF, Lua/Cálice/Selo da Bruxa, pose, textura e HUD do Selo carregada sem 404. Confirmar Visão própria e override de visão herdada, olho e rosto DVA em estágios e combate, boca e limpeza após alimentação, poderes e som do Lorde, Lua cheia e Fera com kdu, relog e entrada tardia. Usar dois clientes da mesma ordem de carga. Verificar a DLL no log SKSE, os três perfis e a correspondência de CRC com o servidor. Validar animação e considerar regerar o Pandora se mudarem os inputs de animação. Manter o output Pandora separado do mod consolidado.

Ao reverter, parar cliente, MO2 e servidor. Restaurar em conjunto a ordem, perfis, plugins e assets originais, a DLL e o bundle anteriores, o runtime/manifestos da mesma geração e as cópias de dados e saves anteriores ao corte. Preservar separadamente novos dados de teste criados depois da mudança. Caso o teste oficial seja interrompido, restaurar as releases coordenadas do cliente e servidor e preservar os dados de homologação em sua versão correspondente.

**Estado desta etapa.** Foram produzidos os binários e manifestos de candidato e preparadas as alterações nas árvores fonte do laboratório. Nenhum pacote foi instalado, nenhum servidor foi preparado com a nova ordem e nenhum dado, perfil ou save foi limpo.

## Instalação 21/11 (Opus 5.5, contingência do Sol)

Autorizada pelo dev após aprovação do Neon sem achados. Skyrim, MO2 e servidor local parados; o PostgreSQL do laboratório (`state\postgresql`) estava parado (o serviço `postgresql-x64-18` do Windows é outro cluster e não foi tocado).

1. **Backup completo** em `C:\Code\Aetherius - Servidor Local\backups\unificacao-20261121-152720\` (855 MB, 2.637 arquivos, `SHA256SUMS.txt` verificado com `sha256sum -c`): perfis LOCAL/GRAFICO/PERFORMANCE, pastas `AETHERIUS - SOBRENATURAL`, `AETHERIUS - Vampire Lord and Werewolf SFX`, `AETHERIUS - DVA Visuals`, `AETHERIUS - Ceu Sincronizado (LOCAL)`, `AETHERIUS - SERVIDOR LOCAL`, `AETHERIUS - UI CORE (LOCAL)`, `state\`, `runtime\server\{world-local,storage,data,config,server-settings.json}` e os saves globais (`LocalSaves=false`, 174 MB).
2. **Pasta única:** `C:\modOrganizer\mods\AETHERIUS - SOBRENATURAL` recebeu o candidato (ESP `95d3ef67…`, BSA, 65 WAV, DLL `7bad2a4c…`, Docs) e manteve `meta.ini` e `Source\Scripts\*.psc`. `AETHERIUS - SERVIDOR LOCAL` perdeu Visões e os 4 WAV da Bruxa e recebeu o bundle `976562ff…`. `AETHERIUS - UI CORE (LOCAL)` recebeu o build `integracao\ui-core-mod` (arquivos extras `.bak-*` e `supernatural-test.js` preservados).
3. **Perfis:** LOCAL = proposta `integracao\laboratorio\profiles` (CRLF, cabeçalho MO2); SFX, DVA Visuals e Céu LOCAL desativados (pastas mantidas). GRAFICO: `+AETHERIUS - SOBRENATURAL` no topo, DVA Visuals desativado, ESP no lugar do DVA Visuals.esp. PERFORMANCE: `+AETHERIUS - SOBRENATURAL` no topo e ESP acrescentado. Diferenças conferidas contra o backup; masters (`Skyrim.esm`, `Dawnguard.esm`, `MasterSpellsRunes.esp`, `Curse of the Vampire.esp`) ativos e antes do ESP nos três perfis. Os perfis de primeira publicação oficial (`integracao\primeira-publicacao`) **não** foram aplicados nesta máquina.
4. **Código:** commits `source 5bc981d`, `client-source c6134b2`, laboratório `a7b3a3b`. Perfil versionado `client-source\client\profiles\AETHERIUS - LOCAL` sincronizado com o MO2 (backups `.bak-unif-2111`). `Build.ps1 -SkipInstall` e `Prepare.ps1` com exit 0 (`evidence\unif-2111-{build,prepare}.log`); `aetherius-loadorder.json` gerado com 438 plugins, **idêntico à proposta** (0 diferenças).
5. **Início limpo:** `Reset.ps1` arquivou `state`, `world-local`, `storage` e `aetherius-*.json` em `backups\reset-20261121-152957-644\`. O banco novo é criado no próximo `Start.ps1`.
6. **houseCARL:** `po3_MoonMod.dll` vence pela pasta única sobre o Moons and Stars (versão `2.0.2.1`, travada em 1.6.1170); `po3_MoonMod.ini` vence pelo Rudy ENB nos três perfis; ESP ativo (GRAFICO 439, LOCAL 438, PERFORMANCE 439 plugins).

**Rollback:** com tudo parado, restaurar do backup os perfis e as pastas de mod, `state` e `runtime\server\*`, e reverter os commits acima; rodar `Prepare.ps1`.
