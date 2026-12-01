---
titulo: "Revisão cruzada 3 — origem, Bruxa e transformação forçada"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-16
tags: ["sobrenatural","documentacao"]
relacionados: ["README.md"]
metadados_atualizados: 2026-12-01
---

# Revisão cruzada 3 — origem, Bruxa e transformação forçada

Data: 16/11/2026. Revisora: Terra High; autor: Sol High; catálogo Bruxa: Gemini 4 Argon. Alvo: `C:\Code\Aetherius - Servidor Local`, raiz `856232aa0cc7474a50017e3382a86fe2d5c7f6aa`, incluindo `79098ad` e `4fc0034`; source `310cb598fd382cf4d6598cb34eada5db1a3fa9f8`, client-source `057f8553aa4c0ec6bc06dd37596aacb70e0d3163`. Revisão estática e testes em mocks; servidor não reiniciado, código e modpack não editados. Outro worker modifica Reserva de Sangue em paralelo: este parecer não é revisão de sua entrega posterior.

## Veredito: REJEITADO para integração/homologação

As garantias de preservação de origem e de custo sem cobrança em falha ainda não estão demonstradas e há casos concretos abaixo. O comportamento em jogo e a replicação visual seguem pendentes. Achados aguardam arbitragem e correção; nenhuma solução foi aceita nem rejeitada pelo autor nesta revisão.

## Achados

### 1. Alta — claims de perks não são reconstruídos antes de permitir remoção após reinício

`source/server/gamemode/supernatural/perk-origin.js:6-10,20-27`, `supernatural/client.js:38-50` e `client-source/client/src/services/services/gameplayGrantService.ts:190-201`: a união de claims fica apenas em `sp.storage` e nasce conforme chegam as publicações. Em cliente recém-iniciado, se uma perk compartilhada foi atribuída e atestada por ambos, mas a remoção de uma origem chega antes do ensure da outra, `attested` marca `owned`, `claims` está vazio e `removePerk` executa. A outra origem pode readicionar depois, mas existe remoção temporária e, se sua entrega estiver atrasada/falhar ou se a remoção tiver efeitos, a garantia de preservação não vale. Os testes das duas ordens no mesmo processo não substituem o cenário com `sp.storage` vazio e entregas atrasadas/reordenadas após relog.

**Correção:** coordenar um snapshot/barreira de claims de todas as origens duráveis por personagem antes de remover; não inferir ausência de claim de um mapa ainda não hidratado. Testar ambos os autores, ordem inversa, reconnect, reset/troca de maldição, perda de pacote e falha da outra entrega, incluindo efeitos da remoção.

### 2. Alta — custo de Sedução/Reanimação é debitado antes da decisão nativa final

`source/server/gamemode/supernatural/power-input.js:50-67,152-160` comita logo após o hook anterior aceitar; `source/server/cpp/server_guest_lib/ActionListener.cpp:1818-1826` ainda pode rejeitar a conjuração em `OpenBoundWeaponCast` depois desse commit. Nesse caminho o sangue é debitado sem envio/execução do cast. A ausência de reserva também libera o uso (`power-input.js:51-54`), comportamento explicitamente provisório, mas incompatível com uma garantia de que não há uso grátis quando a integração estiver habilitada e o módulo falhar ou não instalar. Além disso, o hook recebe uma proposta do cliente: sua aceitação não comprova efeito na vítima, como o próprio relatório reconhece.

**Correção:** desenhar confirmação posterior à validação nativa e definir política explícita para cast interrompido/falha e efeitos direcionados; não finalizar débito antes do último ponto capaz de recusar. Em modo que exija custo, falhar fechado se a reserva não existir. Exercitar recusa de `OpenBoundWeaponCast`, erro/false no commit, replay, duas reservas simultâneas, interrupção e reinício. A correção pode exigir fronteira nativa; não afirmar atomicidade enquanto não existir.

### 3. Alta — magias adquiridas por outra origem depois da concessão podem ser removidas

`source/server/gamemode/supernatural/grant-origin.js:13-21,24-30`: a preservação cobre presença **anterior** ao AddSpell e intenções ambíguas, mas, depois que a magia está `owned`, outra origem pode conceder a mesma magia sem registrar claim; a remoção da maldição executa `RemoveSpell` mesmo que essa outra origem ainda a exija. Isso afeta inclusive magias comuns de Bruxa e upgrades TENEBRAE. O relatório de Sol reconhece a limitação, mas ela contraria a garantia pedida de nunca remover concessões de outra origem. A mesma limitação existe para perks externas que não participem do protocolo compartilhado (`perk-origin.js:9-10,20-27`).

**Correção:** coordenar os provedores relevantes por ownership durável e atualização de claims, ou preservar conservadoramente itens cuja procedência posterior seja desconhecida e documentar a consequente possível retenção. Testar ambas as ordens de aquisição, relog, troca, remoção e progressão/redução; não anunciar proteção universal enquanto fontes externas forem inobserváveis.

### 4. Média — janela de transformação confirmada sem stamp durável

`source/server/gamemode/werewolf-service.js:186-200` grava e confirma `appearance` de fera antes de persistir `aetheriusBeastTransformStamp`. Falha/no-op da gravação do stamp devolve false depois da mudança de raça, mantém turning e tenta de novo no tick; uma queda nesse intervalo permite recuperar a aparência sem o stamp que `supernatural/forced-werewolf.js:80-86,107-108` usa para zerar as horas. O contador pode permanecer no limite apesar de transformação real já ter ocorrido. Além disso o readback de `mp.set` não prova durabilidade no disco de ator após crash. Os testes com mocks não simulam essa janela entre as duas escritas e um crash real.

**Correção:** estabelecer protocolo de recuperação transacional com intenção durável vinculada à concessão e fase, decidir recuperação conservadora quando a aparência chegou à fera sem stamp, e testar queda após cada escrita, falha/no-op de stamp, reinício e troca de personagem/concessão. Confirmar a durabilidade efetiva do armazenamento de propriedades.

### 5. Média — regressão da sincronização pontual da animação vanilla kdu

`source/server/gamemode/werewolf-service.js:246-262` desvia **todos** os eventos kdu para `power-input.js:132-138` enquanto o dispatcher existe; inclusive `reached`, que antes chamava `becomeBeast` no ponto SetRace da animação vanilla, passa a ser apenas evidência e é ignorado. `werewolf-service.js:298-300` só transforma no timeout (5,5 s vanilla por padrão). A proteção contra mensagens forjadas é válida, mas a sincronia da troca no marcador não foi preservada; o dono pode mudar de raça antes de vizinhos. A animação padrão local é `aeth`, por isso a regressão se manifesta na configuração vanilla e não é prova de defeito visual na configuração atual.

**Correção:** associar `reached` somente à sessão de transformação já iniciada pelo servidor, sua identidade/geração e limites temporais, sem permitir que o relato crie/antecipe uma sessão arbitrária; testar vanilla e aeth, mensagens antigas e duplicadas, ausência de marcador e dois clientes.

## Demais verificações e limites

- A ligação Bruxa seleciona `witch.spellsFor(stage, vertente)` e `witch.perksFor` em `supernatural-service.js:86-100`; catálogo é incluído na validação de boot. Os testes verificam upgrades/redução e pisos 30/40/50/60/60/60 via maior valor com a classe, inclusive remoção e troca de personagem. Isso não verifica records vencedores, quests ou aplicação no jogo. Parar três quests do Shadow Spell Package para todos possui efeito transversal documentado em `supernatural/client.js:7-29`; exige homologação desse impacto também para não bruxos.
- A recuperação da raça vampírica agora salva a referência antes da projeção e só limpa após readback (`supernatural-service.js:107-140`). A fase de fera só é publicada após readback da aparência e stamp, sujeito à janela do achado 4. O teste de callbacks de cliente passou; não demonstra sequenciamento no motor real.
- A compulsão usa relógio monotônico e acumula somente sessões observadas online; separa `characterId`, `grantId` e identidade de sessão; noite é [20, 5), aviso privado, cancelamento antes do start, e transformação usa o serviço kdu que publica a propriedade para dono e vizinhos. Persistência periódica a cada 30 s significa perda de até aproximadamente um intervalo em crash e não é precisão exata; tempo online entre último tick e desconexão não é contabilizado. Sem teste real de dois clientes, watchdog, áudio e visual não estão homologados.
- Atalho F7 usa a API no servidor e os testes de autorização, alvo e replay passaram. Kdu e F7 preservam regressões cobertas pelos mocks; isso não substitui validação com servidor e jogo.
- Cópias de source e overlay coincidem por SHA-256 para `supernatural-service.js`, `werewolf-service.js`, `vampire-lord-service.js`, `supernatural/{client,grant-origin,perk-origin,power-input,powers,witch-grants,forced-werewolf,forced-werewolf-client}.js` e `admin-panel/supernatural-admin.cjs`. `git apply --reverse --check` passou em client-source para patches 002 e 003 e em source para patches 005 e 006. Não comparei ESP ou runtime instalado, nem reavaliei vencedores de load order; a Visão e assets exigem validação houseCARL e jogo na integração.
- Os controles de nonce e gates do lote `4fc0034` reduzem replay e entradas antigas, mas o hook nativo continua baseado em mensagem de cliente e não prova uma conjuração genuína. A hipótese de segurança deve permanecer explicitamente limitada.

## Testes executados

Na raiz `C:\Code\Aetherius - Servidor Local`: `node --test overlays/sobrenatural/teste-transformacao-forcada.cjs overlays/sobrenatural/teste-origem.cjs overlays/sobrenatural/teste-poderes.cjs overlays/sobrenatural/teste-formas.cjs overlays/sobrenatural/teste-aparencia.cjs source/server/gamemode/werewolf/tests/werewolf.test.cjs source/server/gamemode/magic/tests/magic.test.cjs`: **122/122**. `node overlays/sobrenatural/teste-servico.cjs 'C:/Code/Aetherius - Servidor Local/source/server/gamemode'`, `node overlays/sobrenatural/teste-painel-f7.cjs`, `node overlays/sobrenatural/teste-revisao-f7.cjs` e `node --check source/server/gamemode/phase0-basic.js`: passaram. Fixture de serviço avisou records ausentes e ponte de reset ausente; isso não confirma a carga real dos plugins.

Em `C:\Code\Aetherius - Servidor Local\source\server\gameplay\core`: `node --test runtime/tests/perk-client.test.mjs runtime/tests/client-delivery.test.mjs runtime/tests/class-skills-delivery.test.mjs`: **29/29**. Os testes de 50 casos do lote menor estão incluídos no conjunto de 122. Não rodei build nem servidor, e não fiz teste humano.

## Tratamento e versão final

Achados propostos por Terra High, pendentes de decisão do coordenador e do autor. Versão corrigida e confirmação independente posterior ainda não existem; este documento não declara resolvidos os achados nem substitui a revisão do trabalho paralelo da Reserva de Sangue.

## Arbitragem do orquestrador (Opus 5.5, 2026-11-16)
Os 5 apontamentos foram **aceitos**. O Sol High corrige com PRIORIDADE sobre a Reserva de Sangue (que ele está fazendo), porque os itens 1–3 tocam o reconciliador e o custo dos poderes que a reserva usa. Depois o Terra High confirma.


## Decisões posteriores do dev e resposta do autor (16/11)

O coordenador confirmou: (2) Sedução/Reanimação **sem custo**, mantendo funcionamento normal; os sete poderes restantes falham fechados sem reserva válida; (3) remover todos os grants próprios e preservar o comprovadamente preexistente, aceitando que uma fonte externa posterior não observável possa ser removida junto; nenhum nativo. (1), (4) e (5) corrigidos com snapshots completos, diário antes da raça e marcador vinculado à sessão.

Sol High preparou o candidato e **180/180 testes Node**, scripts serviço/F7 e builds passaram. O tratamento detalhado, as exceções e os limites estão em `C:\Code\Aetherius - New Systems\Sobrenatural\docs\REVISAO-3_CORRECOES_sol.md`. Este acréscimo é a resposta do autor/coordenador, **não altera o veredito original da Terra nem presume a confirmação independente**, que ainda será solicitada.

## Confirmação independente — Terra High, 16/11/2026

Revisados o candidato de código `9b4230a0b9e22d7631aae312da9977c53a062f83`, a documentação `b6a3cf1` e o client-source `79303d57cc0a75246f45ca2ff2c83ba95dceb824`, no laboratório `C:\Code\Aetherius - Servidor Local`. **Veredito: correções parcialmente confirmadas; rejeitado para homologação até tratar as pendências de autoria e de recuperação abaixo.** O parecer original permanece como histórico. Esta confirmação não revisa o trabalho paralelo da Reserva de Sangue.

1. **Barreira de claims — parcial.** `source/server/gamemode/supernatural/perk-origin.js:14-31,49-54` aguarda snapshots completos e protege claims conhecidos, inclusive na ordem tardia testada; `client-source/client/src/services/services/gameplayGrantService.ts:56-81,110-120,198-215` invalida a hidratação em ciclos e envia pendência sem remoção precoce. Porém, existe uma nova lacuna de durabilidade descrita no achado A: a preservação imediata está demonstrada, a futura remoção correta após troca de dono ainda não.
2. **Custo — confirmado conforme a nova decisão.** `source/server/gamemode/supernatural/power-input.js:46-68,147-154` não intercepta Sedução/Reanimação como cobradas; o hook anterior recebe os argumentos e sua decisão. Os poderes reconhecidos sujeitos a sangue exigem `reserve`, `commit`, `cancel` e sucesso `true`; falta de API recusa. Testes cobrem ausência/incompletude, falso commit e exceções. A confirmação não comprova efeitos direcionados no motor nem audita a implementação da reserva em desenvolvimento.
3. **Origem externa posterior — confirmado por decisão do dev, com limitação aceita.** `supernatural/grant-origin.js` preserva presença anterior e remove o grant comprovadamente seu; aquisição posterior de fonte não participante permanece inobservável e pode sair junto. Claims explícitos dos dois provedores devem continuar protegidos, sujeito ao achado A. Os testes incluem os dois casos; não se reivindica preservação universal.
4. **Diário de transformação — parcial.** `supernatural/werewolf-transform-journal.js:15-33` grava intenção com fsync antes da raça e promove intenção ambígua no boot; `werewolf-service.js:188-211` confirma antes de publicar fase e o contador consulta o diário. Os testes simulam interrupções e falha da propriedade, com a política conservadora de reset ambíguo documentada. Falha de confirmação seguida de cancelamento em runtime deixa intenção pendente, conforme achado B. O fsync/rename não prova atomicidade nativa ou durabilidade física sob todo defeito de volume.
5. **Marcador vanilla — confirmado estaticamente e em mocks.** `werewolf-service.js:269-275` exige sessão turning, animação vanilla, identidade/concessão atual, seq, UUID e janela, com fallback do tick; `werewolf/client.js:155-161` descarta callback obsoleto. Aeth não aceita o marcador. Falta comprovar timing visual e sincronização com dono e observador em jogo.

### A. Média — perda da autoria durável ao entregar uma perk compartilhada sem transferência confirmada

`source/server/gamemode/supernatural/perk-origin.js:49-50` retorna `ALREADY_ABSENT` quando ainda há claim da outra origem, embora a perk continue presente. `supernatural/client.js:50-53` apaga a autoria local e relata esse resultado, e `supernatural-service.js:227-240` apaga o ledger server-side; o caminho equivalente do Core também libera sua autoria após esse status. Um snapshot `wanted` não prova que a outra origem recebeu e persistiu autoria: por exemplo, `source/server/gameplay/core/runtime/src/projection/perks.ts:130-141,159-162` inclui desejo não suportado em `claims` mesmo quando não envia item de ensure. Se o Sobrenatural era o único autor comprovado, retira a maldição, a outra origem só tem claim sem atestação e há restart/limpeza de `sp.storage`, nenhum ledger prova mais quem adicionou a perk. Quando o outro claim termina, o reconciliador pode classificá-la como preexistente e preservá-la permanentemente, contrariando a decisão de remover os grants próprios.

**Correção proposta:** reter a prova durável de autoria ou realizar transferência atômica/confirmada antes de ACK que a descarte; distinguir “claim liberado, item ainda presente” de “item ausente/removido”. Testar ambas as direções, snapshot wanted sem item/ensure, ACK perdido, reinício entre liberação e persistência do outro provedor e remoção posterior do último claim. Este é um raciocínio estático sobre a sequência; os 180 testes não incluem essa reinicialização entre as duas etapas.

### B. Média — intenção pendente bloqueia novas transformações após cancelamento sem restart

Após `transformJournal.prepare` e alteração da aparência, falha da confirmação deixa a intenção no diário e a sessão em `turning` (`source/server/gamemode/werewolf-service.js:190-200`). Se houver morte, saída, remoção da maldição ou F7 antes de um retry bem-sucedido, `finish` restaura e remove a sessão em `:214-228`, mas não resolve `session.transformIntent`. `supernatural/werewolf-transform-journal.js:36-42` recusa outro `prepare` para a mesma identidade enquanto existir pending; a promoção conservadora só ocorre ao criar o diário no próximo boot (`:27-33`). Assim, mesmo com disco recuperado, tentativas futuras podem ficar presas em turning até reiniciar o processo; a promoção no boot pode registrar reset tardio de tentativa já cancelada. O teste `overlays/sobrenatural/teste-revisao-3.cjs:106-112` reinicia imediatamente e não cobre o cancelamento com processo vivo.

**Correção proposta:** reconciliar ou finalizar duravelmente a intenção no cancelamento e nas recuperações em runtime, com política explícita para raça já aplicada e rollback comprovado; impedir órfãos mesmo se a operação de disco continuar falhando, e retentar quando voltar. Testar falha de confirm, cancelamento por cada causa, recuperação do disco, nova transformação sem reinício, posterior boot e concessão/personagem diferentes.

### Validação desta confirmação

Na raiz do laboratório, o comando integral de `REVISAO-3_CORRECOES_sol.md` passou **144/144**; no diretório `source/server/gameplay/core`, o comando de quatro arquivos passou **36/36**. Os três scripts `teste-servico.cjs`, `teste-painel-f7.cjs` e `teste-revisao-f7.cjs` passaram. O fixture de serviço emite avisos de records ausentes e ponte de reset ausente, logo não valida o perfil real. Reverse-check dos patches `010-revisao-3-perk-claims.patch` e `004-perk-claims-barrier.patch` passou nas respectivas árvores. Os testes são mocks: não executei os testes PostgreSQL, build, jogo, servidor ou teste de dois clientes; o bundle cliente novo ainda depende de instalação LOCAL coordenada. Nenhum código foi alterado nem servidor reiniciado.

## Arbitragem da confirmação (Opus 5.5, 2026-11-16)
As duas pendências da confirmação (perda possível de autoria durável na transferência entre claims; intenção de transformação órfã após falha de confirmação e cancelamento) foram **aceitas** e enviadas ao Sol High, para corrigir junto com a Reserva de Sangue. Nova confirmação do Terra depois.
