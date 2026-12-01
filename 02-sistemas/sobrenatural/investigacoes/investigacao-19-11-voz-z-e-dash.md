---
titulo: "Investigação 19/11/2026 — Z da Fera, Lorde e avanço do Morcego (T1/T2/T10)"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-19
tags: ["sobrenatural","documentacao","investigacao"]
relacionados: ["../README.md"]
metadados_atualizados: 2026-12-01
---

# Investigação 19/11/2026 — Z da Fera, Lorde e avanço do Morcego (T1/T2/T10)

**Estado:** falha de entrada delimitada pelo log do teste solo. Diagnóstico ampliado em `bcb0c02f03e5438139b38246e1d6f5828af603db`. Revisão independente por Gemini 4 Neon e reteste em jogo pendentes.

## Ambiente

- Projeto `C:\Code\Aetherius - New Systems\Sobrenatural`. Relato em [TESTE-JOGO_19-11.md](../TESTE-JOGO_19-11.md). Laboratório `C:\Code\Aetherius - Servidor Local`, base do teste `5effbd8404c41894a81a89927a8ee6ce5a4ed446`; `client-source` `295f02eed3addda81900ba3589784b11f2bf6fc7`.
- Logs `C:\Code\Aetherius - Servidor Local\logs\server-20261119-003042.stdout.log` e `.stderr.log`. Overlay, `source` e `runtime` conferiam antes da instrumentação: SHA-256 `1C928667EE84C8D016E1886C9E7A937FE95F62185C58D1C794FE7FDBBC9ABB98` (`power-input.js`) e `72D1A3D4F099DA89CB0DCE1B61E999D5007F2E30F8CD45DF018CEFB4B6969A7C` (`powers.js`). `runtime\server\scam_native.node` e `tools\native\scam_native.node` tinham o mesmo hash `4F622A37CE65D06D46A6053B61EC040E60EE037C3268E8F3DF84626E75CAABCB`, com a guarda 026.
- Consultados o Acervo na revisão `b6b65985eec081addde9c0bdf0786f3ea546f1da`, [a investigação da Opção A](INVESTIGACAO_18-11_transformacoes.md), [o risco A1 da revisão Neon](../REVISAO-L1-V6_neon.md), [a revisão Opus Medium](../REVISAO-L1-V6_opus-medium.md) e [a reconfirmação da guarda 026](../REVISAO-PODERES-VAMPIRO_neon.md).

## O que o teste demonstrou

| Item | Evidência no `stdout.log` |
|---|---|
| T1 — Beast Form | Linhas 593, 1087 e 3333: `evidence effect ... value=0x92c48 (no transition)`. O controle via F7 foi aceito na 4229 e chegou à raça `0xcdd84` na 4235. |
| T2 — Lorde | Linhas 5033 (00:52:46) e 6436 (00:59:27): `evidence effect ... value=0x200283b (no transition)`. |
| T10 — Morcego | Linhas 4845–4846, 4868–4877 e 5072: `evidence effect ... value=0x5b68cb8f (no transition)`. |

Nos dois logs há zero `evidence voice`, zero `[supernatural-power] refused ... reason=`, zero `[supernatural-power] command ... accepted=`, zero `bat dash ... animation=sent` e zero `bat dash bound rejected`. Os `accepted=true` das linhas 4229, 4801 e 5721 são da transformação forçada. As mensagens `OnSpellCast ... target 0` das linhas 4866–4867 e 6418–6420 não identificam o SPEL. O relato de Visão funcionando também não veio acompanhado de aceitação pelo dispatcher.

**Falha comum observada:** o motor aplicou o efeito e o leitor conseguiu entregá-lo ao servidor como observação. Nenhum dos três usos atingiu a resolução do comando. Na revisão `5effbd8`, `source\server\gamemode\supernatural\power-input.js:27–68` aceita `spellCast` ou `actionVoiceFire` com fonte reconhecida e permit. A borda de `MagicEffect` chama apenas `observe` (`:176–185`). A exceção da Opção A (`:156–162`) só vale depois de `activate` com `via: 'voice'` e de o servidor conferir o slot. O log daquela revisão só emitia `evidence voice` para fonte vazia ou não gerenciada. Portanto o silêncio de `voice` é compatível tanto com o callback ausente quanto com fonte reconhecida e ausência de permit. Ainda pode haver divergência entre a definição reconhecida no cliente e a do servidor, antes do primeiro log em `request` (`:190–196`).

**A1 no nativo, hipótese a verificar:** `C:\Code\Aetherius - Servidor Local\source\skyrim-platform\src\platform_se\skyrim_platform\EventHandler.cpp:1627–1651` copia os IDs e captura o ponteiro `event` do callback SKSE para ler `slot`/`type` na tarefa enfileirada. O código não mantém o objeto do evento vivo até essa leitura. Isso é um defeito de duração de objeto no fonte `310cb598fd382cf4d6598cb34eada5db1a3fa9f8`. O log do cliente `C:\Users\pablo\Documents\My Games\Skyrim Special Edition\SKSE\skyrim-platform.log:1` anuncia `platform_se v2.9.0`, sem hash ou commit. As linhas 274–277 (00:43:43–00:43:46) mostram `TESSpellCastEvent ... spell not a MagicItem` sem FormID e não coincidem com os efeitos registrados para as três tentativas. A mensagem literal também não está nesse `EventHandler.cpp`. Para atribuir o silêncio ao defeito encontrado, falta identificar o binário e reproduzir o callback no jogo. Adotar `MagicEffect` como entrada de uso exige arbitragem da Opção A. Fera (`0x92c48`) e Anel (`0xf8306`) compartilham `MGEF 0x92c45`, portanto a observação atual não identifica qual dos dois estava selecionado.

**T10 ainda não mediu deslocamento:** em `source\server\gamemode\supernatural\powers.js:217–230,255–286` da base, a guarda e `actionPolicy` só são consultadas depois que o comando chega ao domínio. As chamadas `ShoutStart` e `ShoutSprintLongStart` só seguem após confirmação por leitura da guarda. O log delimita uma falha a montante dessa etapa, sem evidência de recusa da guarda ou de execução dos eventos COTV no dono. A aceitação do grafo de animação e a distância física continuam em aberto.

## Diagnóstico entregue

- `overlays\sobrenatural\files\server\gamemode\supernatural\power-input.js`, espelhado em `source\server\gamemode\supernatural\power-input.js`. `voice` registra também a fonte reconhecida do `actionVoiceFire`. `voice_cast`, `spell_fire` e `spell_cast` permitem saber qual callback chegou. `permit_missing` identifica fonte reconhecida com canal sem token no cliente. O servidor registra `unrecognized_spell` se o `activate` trouxer um SPEL que o dispatcher não reconhece. Cadência por tipo no cliente e no servidor. `voice_cast`, `spell_fire` e `effect` são observações e continuam sem consumir permit, mudar forma ou debitar sangue.
- `overlays\sobrenatural\files\server\gamemode\supernatural\powers.js`, espelhado em `source`. Para o Morcego, registra fase `start` ou `dispatch` e motivo `action_policy`, `guard_unavailable`, `guard_busy`, `guard_readback` ou `activation_invalidated`. A linha `guard=armed animation=sent events=ShoutStart,ShoutSprintLongStart` confirma a chamada dos dois snippets no servidor. A guarda 026 já registra `bat dash bound rejected` se rejeitar movimento. A decisão de ativação continua sendo a Opção A.

## Verificação

- Node 22.14.0. `node --test overlays/sobrenatural/teste-poderes.cjs overlays/sobrenatural/teste-porte-voz.cjs overlays/sobrenatural/teste-transformacoes-18-11.cjs` → **52/52**. Cobre também callbacks observacionais sem transição, ausência de permit, limite de frequência, recusa da política, guarda ocupada e falha de leitura de confirmação.
- Bateria em cópia temporária com os overlays de `5effbd8` mais os quatro arquivos de `bcb0c02`. Arquivos `teste-*.cjs` exceto os três scripts CLI, mais `source/server/gamemode` → `werewolf/tests/werewolf.test.cjs`, `magic/tests/magic.test.cjs`, `survival-service.test.js`, `survival-effects.test.js`, `skysocial-service.test.js`. **498/498** com `AETHERIUS_VAMPIRE_FEED_ENABLED=false` e **498/498** com `true`. A execução inicial no diretório compartilhado pegou duas alterações concorrentes de auras nos testes `teste-sangue-efeitos` e `teste-veu-mundo`. A cópia isolada passou com os arquivos da base.
- Reexecução da mesma seleção no laboratório compartilhado, com os lotes paralelos commitados até `3e60b7f`, passou **503/503** em cada modo de alimentação.
- `teste-servico.cjs` (argumento `source/server/gamemode`), `teste-painel-f7.cjs` e `teste-revisao-f7.cjs` passaram. `client-source/client` passou em `tsc --noEmit` e webpack com saída temporária e deploy desabilitado. O lote altera scripts entregues pelo gamemode. A instalação e o reteste em jogo seguem com o coordenador.

## Roteiro de reteste solo

1. Preparar o servidor LOCAL com `bcb0c02` incluído no lote revisado. Conferir no `runtime` as versões de `power-input.js` e `powers.js` do lote e o addon com a guarda 026. Iniciar nova sessão do cliente no perfil `AETHERIUS - LOCAL` e anotar a hora de cada tentativa. Selecionar o poder, fechar a UI e aguardar pelo menos dois segundos antes de usar Z para deixar a seleção sincronizar. Espaçar novas tentativas por pelo menos quatro segundos.
2. T1: testar `Beast Form` como lobisomem em forma mortal, com F7 apenas como controle separado, após medir a entrada voluntária. Procurar `voice` em `0x92c48`, `command ... accepted=true` e a confirmação da raça. Executar o Anel separadamente, se estiver concedido.
3. T2: testar `Lorde Vampiro` como vampiro humanoide elegível e com ao menos 5 de sangue. Procurar `voice` em `0x200283b`, comando aceito, raça confirmada e um único débito. Se houver `effect` mas faltar comando, correlacionar `voice_cast`, `spell_fire`, `spell_cast`, `permit_missing`, `unrecognized_spell`, `stale_permit` e `no_native_proposal`. Executar um grito comum separadamente para observar o caminho de voz do Skyrim Platform no mesmo perfil.
4. T10: testar Morcego em plano aberto fora de zona segura, parado e sem teclas de movimento. Registrar `effect`/`voice` em `0x5b68cb8f`, aceitação, log da guarda e dos dois eventos e posição antes/depois. O `AnimDebugService` do cliente já tem `animDebug.isActive` e `animDebug.textOutput.isActive` para mostrar o retorno do gancho da animação no ator local. Se a chamada for registrada e o personagem ficar parado, recolher esse retorno e o log do cliente (`SpSnippet Debug SendAnimationEvent failed`). Se houver avanço seguido de reposicionamento, correlacionar `bat dash bound rejected` e a distância com o limite de 256 unidades. Depois de confirmar em terreno livre, repetir junto a uma parede e em zona segura. Registrar a tentativa da zona com `phase=start refused reason=action_policy`.
5. Para a próxima decisão, `effect` desacompanhado de qualquer callback local para o poder indica que trocar apenas a junção no servidor não basta. Um callback com fonte reconhecida acompanhado de `permit_missing`, recusa ou expiração aponta para um problema distinto de entrega do evento. A correção de entrada e a confirmação física do dash devem seguir a evidência desse reteste.
