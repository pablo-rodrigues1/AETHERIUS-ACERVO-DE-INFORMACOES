---
titulo: "Revisão cruzada — Painel Sobrenatural F7"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-15
tags: ["sobrenatural","documentacao"]
relacionados: ["README.md"]
metadados_atualizados: 2026-12-01
---

# Revisão cruzada — Painel Sobrenatural F7

Data: 15/11/2026. Revisora: Terra High; autor: Sol High. Escopo: leitura estática e testes locais; não houve edição dos arquivos do autor nem teste em jogo. Raiz do servidor: `C:\Code\Aetherius - Servidor Local`, HEAD `2b77737b405564503573d8e0ea630270b83ba571`; `source` HEAD `310cb598fd382cf4d6598cb34eada5db1a3fa9f8` e cliente HEAD `a03d9b0440a1fb64dabe2f814f535286b188e37f` com alterações locais. Documentos base: `C:\Code\Aetherius - New Systems\Sobrenatural\docs\ETAPA-2_painel-f7.md` e `docs\investigacoes\INVESTIGACAO_15-11_f8-painel-teste.md`.

## Veredito: não aprovado para homologação até resolver os achados altos

### 1. Alto — mudança de sessão após validação e antes/durante o domínio

`source\server\gamemode\admin-panel\supernatural-admin.cjs:17-30` valida a sessão antes de chamar a API, mas `source\server\gamemode\supernatural-service.js:42-47,122-133,137-158,191-208` captura o personagem e enfileira com `prev.then(fn, fn)`; a execução pode ocorrer depois da sessão mudar. Em `grant`, o reset em `:131` ainda é aguardado antes de `commit(actorId, characterId)` em `:133`, que aplica efeitos ao actorId em `:116-118`. Uma desconexão/troca de personagem ou reutilização do ator nesse intervalo pode deixar a alteração persistida para o personagem capturado e efeitos publicados/aplicados em outro contexto. Mesmo quando não há troca de identidade, o operador pode perder sessão/autorização enquanto espera a fila. O teste de sessão expirada durante `prepare` não cobre essas janelas.

**Correção:** transportar identidade persistente e token de sessão para a operação de domínio; dentro da fila, imediatamente antes da mutação, validar operador e alvo/personagem; revalidar depois de cada await antes de qualquer efeito que use actorId, e desenhar rollback/reconciliação explícita quando o reset já tiver produzido efeitos. Testar fila bloqueada, troca/reuso de ator e reset suspenso, inclusive persistência e efeitos no jogador substituto. Revisão de arquitetura pelo Sol/orquestrador.

### 2. Alto — encerrar forma pode registrar sucesso sem restaurar aparência

`supernatural-admin.cjs:32-41` chama os dois `finish` e considera sucesso pelo snapshot da maldição, sem verificar o resultado da restauração ou disponibilidade dos serviços. `source\server\gamemode\vampire-lord-service.js:63-65,86-92` e `werewolf-service.js:145-147,174-184` capturam falha de `setAppearance` como `false`, mas `finish` ignora esse retorno e limpa o original/sessão; a auditoria do F7 pode indicar sucesso apesar da aparência não ter sido restaurada. Se o serviço não existir, optional chaining também permite sucesso sem qualquer confirmação. Essa limitação é anterior nos serviços de forma, mas fica exposta como ação administrativa nova.

**Correção:** fazer os serviços de forma devolverem resultado verificável e preservar dados de recuperação ao falhar; no F7 distinguir sem forma ativa, serviço indisponível e falha/resultado incerto. Testar falha de `mp.set` e ausência de serviço, sem apagar a recuperação e sem registrar sucesso falso.

### 3. Médio — auditoria não conserva o ajuste solicitado

`source\server\gamemode\admin-panel\service.cjs:89-90` inclui os parâmetros somente no hash, e `aetherius-store.cjs:42-54,118-135` persiste operação e resultado, sem os parâmetros legíveis. Para `supernatural.xp`, a resposta registra XP final (`supernatural-admin.cjs:8-11,39-41`), mas não o delta pedido ou estado anterior; clamp e operações concorrentes tornam impossível reconstituir precisamente o comando a partir do hash. O motivo e o alvo são registrados, e o replay é protegido, mas a auditoria operacional é incompleta.

**Correção:** registrar na reserva parâmetros validados e sanitizados (ao menos delta e escolha, ou antes/depois com delta solicitado), sem keywords ou grantId; mostrar esses campos na auditoria e testar inclusive clamp/replay. Evitar mudar o contrato das outras ações sem teste de regressão.

### 4. Baixo — F8 desativado, mas há resíduos históricos

`source\server\gamemode\supernatural-service.js:163-180,191-195` ainda mantém `test`, acionável pela bridge se a flag for ligada e com permissão; `client-test-panel\supernatural-test.js:2-4,82-85` ainda contém listener e comentários do F8. O arquivo de configuração local tem `AETHERIUS_SUPERNATURAL_TEST_PANEL=false`; a busca no serviço ativo e no cliente de perks não encontrou o event source `_aetheriusSupernaturalKey` nem `testKey`. Assim, o leitor foi removido e o caminho está desativado na configuração atual, mas não é correto afirmar remoção sem resíduos. Não se provou o comportamento de outras possíveis teclas em runtime.

**Correção:** remover o caminho histórico e listener quando não forem mais necessários, ou marcar explicitamente como legado e garantir flag desligada no deployment; testar que `test` é recusado, inclusive quando o frontend antigo permanecer disponível.

## Demais verificações

- Autorização: `service.cjs:64-69,81-88,109-116,149-157` verifica permissão `characters.class`, papel/escopo, hierarquia, operador e sessão do alvo; `staff-policy.cjs:17` classifica `supernatural.*` como `characters`. Jogador sem permissão e moderador foram recusados nos testes simulados. Não foi verificada autorização real de banco ou interação em jogo.
- As sete ações (`extension-catalog.cjs:73-89`) encaminham ao alvo selecionado em `supernatural-admin.cjs:18-37`; escolhas obtêm snapshot e enviam `grantId`/`revision`, cuja validade e vaga são verificadas no domínio `supernatural-service.js:197-206`. Sem escrita direta das escolhas pelo F7.
- Projeção `supernatural-admin.cjs:8-11` seleciona os campos e omite keyword e grantId; resultado salvo é essa projeção. O texto livre de motivo pode conter qualquer texto inserido pelo operador e não foi tratado como campo de estado secreto. O teste automatizado confere ausência das keywords na resposta; não se verificou banco real.
- Reserva e replay: `service.cjs:89-105,161-166` faz hash de ação, alvo, sessão, motivo e parâmetros, retorna reserva anterior ou conflito; não existe transação com arquivo de domínio, portanto queda após efeito exige reconciliação. Autorização e sessão são exigidas novamente antes de obter o replay.
- Frontend: `client-test-panel\admin-panel\app.js:66,1345-1362,1438-1442` usa `textContent` para texto e valida inteiro com sinal; não encontrei `innerHTML` ou `insertAdjacentHTML` no arquivo. Sem prova de segurança de bibliotecas externas ou teste CEF. Mudança numérica é compartilhada por outras ações; coordenadas negativas agora são aceitas quando o catálogo prevê mínimo negativo. Não se demonstrou regressão nas demais ações, mas não rodei a suíte completa do painel.
- Overlays: `git apply --check --reverse` em `source` para `003-admin-panel.patch` e `git apply --check` em `client-source` para `004-admin-panel-client.patch` retornaram zero. Os três arquivos novos de domínio/executor coincidem com suas cópias no overlay, e o app preparado coincide com `C:\modOrganizer\mods\AETHERIUS - SERVIDOR LOCAL\Platform\UI\admin-panel\app.js` por diff textual. Não houve aplicação em checkout limpo nem prova de que todo o ambiente de implantação esteja atualizado. houseCARL confirmou o mod habilitado no perfil `AETHERIUS - LOCAL`; não confirmei o vencedor VFS nesta revisão.
- `node overlays/sobrenatural/teste-painel-f7.cjs` e `node overlays/sobrenatural/teste-servico.cjs "C:\Code\Aetherius - Servidor Local\source\server\gamemode"` passaram. O segundo registrou reset de classe pendente: ponte `globalThis.aetheriusClassReset` ausente ou falhou. A concessão atual persiste mesmo sem reset (`supernatural-service.js:130-134`), limitação anterior documentada, mas incompatível com considerar o reset efetivamente concluído.
- Testes usam host/store/mundo simulados; não validam PostgreSQL real, Meridian, rede em jogo, concorrência de sessão ou falha na restauração de aparência. Teste visual e com dois jogadores continua pendente.

## Disposição

Apontamentos entregues para arbitragem e correção pelo autor/orquestrador; nenhum foi aceito ou rejeitado nesta revisão, e não há versão corrigida para validar. Publicação e consolidação no Acervo ficam com o orquestrador conforme o despacho; nenhuma alteração foi enviada por esta revisão.


## Arbitragem do orquestrador (Opus 5.5, 2026-11-15)
1. **Aceito.** A API do domínio passa a receber o `characterId` esperado (e o operador/sessão do painel). Dentro da fila, imediatamente antes da mutação, revalida que o ator ainda é aquele personagem e que o operador segue autorizado; depois de cada await (reset de classe), revalida antes de aplicar efeitos ao actorId. Se mudou, a operação persiste só no personagem e os efeitos ficam para o próximo login (reaplicação já existe), sem tocar o ator novo. Testes: fila bloqueada, troca/reuso de ator e reset suspenso.
2. **Aceito.** Os serviços de forma devolvem um resultado verificável e preservam o original quando `setAppearance` falha. O F7 distingue: sem forma ativa, serviço indisponível, falha e sucesso.
3. **Aceito.** A auditoria registra os parâmetros validados (delta pedido, XP antes/depois, escolha, maldição), sem keyword nem grantId.
4. **Aceito.** Remover o caminho `test` do serviço, a flag e o listener/comentários do F8 no `supernatural-test.js`.
Correção: Sol High. Confirmação: Terra High.

## Confirmação — Terra High, 15/11/2026

Revisão das correções do Sol High no código em disco, overlays e instalador; servidor em execução não foi reiniciado. Esta confirmação sucede o veredito anterior e não afirma que o processo atualmente em memória já carregou o código novo.

1. **Confirmado no código e testes, com limite operacional.** `C:\Code\Aetherius - Servidor Local\source\server\gamemode\admin-panel\supernatural-admin.cjs:17-31` passa o personagem e callbacks de autoridade/sessão; `admin-panel\service.cjs:120-128` reconsulta permissão, escopo, hierarquia, sessão e identidade; `supernatural-service.js:52-64,136-152,155-181,186-205` os confere dentro da fila e depois do reset. Caso a verificação falhe após o reset, salva sem aplicar ou publicar no ator e informa `effectsDeferred`; o teste cobre fila bloqueada, reuso, revogação e retomada. O reset externo já iniciado não é desfeito; reset ausente continua como pendência explícita, e uma autorização revogada com personagem ainda conectado adia os efeitos até a próxima ativação.
2. **Confirmado no código e testes, sujeito à validação em jogo.** `vampire-lord-service.js:63-65,86-95` e `werewolf-service.js:145-147,174-188` verificam por leitura a aparência e não descartam a sessão/original se a restauração falhar; `admin-panel\supernatural-admin.cjs:35-47` distingue serviço ausente, inatividade, restauração e falha `unknown`. O teste simula exceção e escrita sem efeito. A igualdade completa depende de como o runtime real normaliza `appearance`; confirmar em jogo, inclusive transformação normal e recuperação. A leitura é do estado do servidor, não confirmação de renderização no cliente.
3. **Confirmado no código e testes simulados.** `admin-panel\service.cjs:91-93`, `aetherius-store.cjs:42-57` reservam os parâmetros validados e os preservam na finalização; `supernatural-service.js:168-181` obtém antes/depois na fila mesmo sob clamp; `audit-details.cjs:20-30` filtra pelos enums e limites do catálogo. O teste cobre reserva, clamp, sanitização e uma ação alheia. PostgreSQL real e tela de auditoria ainda exigem validação integrada; segue sem transação entre domínio e auditoria.
4. **Confirmado no escopo buscado.** Não há correspondências para `_aetheriusSupernaturalKey`, `testKey`, `supernaturalHotkey`, `supernatural-test` ou `AETHERIUS_SUPERNATURAL_TEST_PANEL` no serviço/perks ativos, `client-test-panel`, `config\local.env` e cópias de domínio do overlay. `supernatural-service.js:186-192` recusa a antiga ação `test`; teste confirma `UNKNOWN_ACTION`. Permanecem menções históricas em documentação/comentário e não se afirma que toda a tecla F8 esteja livre no modpack.

**Frontend e overlays:** os SHA-256 de `C:\Code\Aetherius - Servidor Local\client-test-panel\admin-panel\app.js` e `C:\modOrganizer\mods\AETHERIUS - SERVIDOR LOCAL\MeridianUI\aetherius-client\admin-panel\app.js` coincidem em `18D36FAC004231E463E467D09814DB56B71E41EC8DC7BC910B4079CE1B6104E1`; o instalador usa essa raiz e exige Skyrim fechado. houseCARL apontou o mod LOCAL como vencedor loose de `MeridianUI/aetherius-client/index.html` e `admin-panel/app.js` no perfil ativo; informou descoberta incompleta de BSAs base por ausência de Skyrim.ini, sem alterar a precedência entre as duas cópias loose identificadas. As quatro cópias de domínio/executor (`supernatural-service.js`, `vampire-lord-service.js`, `werewolf-service.js`, `admin-panel/supernatural-admin.cjs`) têm hashes iguais entre `source` e overlay. `git apply --check --reverse` de `003-admin-panel.patch` em `source` e `git apply --check` de `004-admin-panel-client.patch` no cliente fonte passaram; não foi feito checkout limpo nem executado o instalador.

**Testes executados:** `node overlays/sobrenatural/teste-painel-f7.cjs`, `node overlays/sobrenatural/teste-revisao-f7.cjs` e `node overlays/sobrenatural/teste-servico.cjs "C:\Code\Aetherius - Servidor Local\source\server\gamemode"`: todos passaram, com aviso esperado de reset de classe pendente no último. São testes com dependências simuladas; não substituem teste do servidor/PG/CEF e de dois jogadores em jogo.

**Veredito atualizado: correções dos quatro achados confirmadas para teste local, com ressalvas; homologação em jogo ainda pendente.** Confirmação de processo carregado deve ocorrer após reinício coordenado pelo responsável, seguido do roteiro funcional e de regressão de formas e demais ações F7; não reiniciei nem alterei arquivos do autor.

## Adendo de implantação e encerramento — autor, após confirmação da revisora

Depois da confirmação técnica acima, o teste em jogo demonstrou que a sobreposição de `MeridianUI/aetherius-client` entre COMPATIBILIDADE e SERVIDOR LOCAL causava `mod://aetherius-client/index.html HTTP ERROR 404`. Opus criou a cópia COMPLETA `C:\modOrganizer\mods\AETHERIUS - MERIDIAN - COMPATIBILIDADE (LOCAL)`, habilitou apenas essa cópia no perfil LOCAL, desabilitou o original e removeu as árvores sobrepostas de SERVIDOR LOCAL (cliente fonte commit `e39163c`). O instalador final atualiza o app nessa cópia completa e recusa provedores habilitados duplicados. houseCARL confirmou um único provedor ativo dos dois arquivos da página; o hash do app permanece o mesmo confirmado por Terra.

Em 15/11/2026, Opus transmitiu a confirmação do dev de que a interface F7 funcionou em jogo, confirmou o aceite da revisão Terra e autorizou o commit e encerramento. Isso encerra a integração da interface; as ressalvas técnicas da revisora e os testes de formas/poderes e multiplayer ainda não executados não foram apagados nem declarados homologados. Formas e poderes serão tratados em outro despacho.
