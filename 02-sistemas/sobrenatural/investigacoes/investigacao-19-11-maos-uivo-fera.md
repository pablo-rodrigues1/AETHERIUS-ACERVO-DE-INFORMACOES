---
titulo: "Investigação 19/11 — Velocidade, mãos e uivo na forma de fera (T4–T6)"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-19
tags: ["sobrenatural","documentacao","investigacao"]
relacionados: ["../README.md"]
metadados_atualizados: 2026-12-01
---

# Investigação 19/11 — Velocidade, mãos e uivo na forma de fera (T4–T6)

Autor: worker Codex, despacho `task_d2e235f9be35`. Estado: T4 e limpeza de mãos em T5/T6 implementados no laboratório. Uivo no Z pendente de integração com T1/T2. Revisão cruzada por Gemini 4 Neon pendente.

## Ambiente e fontes

- Laboratório `C:\Code\Aetherius - Servidor Local`, base do teste `5effbd8`; servidor fonte `source`, base `310cb59` com overlays locais; cliente fonte `client-source` no checkpoint `295f02e`. Neste documento os caminhos começados por `overlays/`, `source/`, `client-source/` e `logs/` partem da raiz do laboratório.
- Teste solo de 19/11, cliente `fd61c198…`, addon `4f622a37…`, logs `logs/server-20261119-003042.stdout.log` e `.stderr.log`. A sequência F7 foi aceita às 00:55:30 (stdout linhas 5720–5721); o dono relatou a raça `0xCDD84` às 00:55:40 (linha 5727). O relato posterior veio depois da confirmação do servidor.
- HouseCARL, leitura do perfil `AETHERIUS - LOCAL`, epoch `e2-22a0c680484df11f`, versão `2.0.0+5e3c744862bc17c85ebe850830603a9a3e6f0779`. O perfil mostrou Precision Creatures ausente e New Creature Animation - Werewolf presente e desabilitado no momento da consulta. O dev vai regenerar o Pandora. Nenhuma mudança de perfil, arquivo do MO2, addon, ESP ou runtime nesta investigação.
- Acervo consultado na cópia `C:\Code\Aetherius - New Systems\Sobrenatural\research\acervo-reserva-sangue` (`7276511`), índice, Sobrenatural, Lobisomem, UI Core, Painel ADM, Gameplay Core e ADRs 0003, 0015, 0019 e 0020.

## T4 — SpeedMult e limites da evidência

| Record | Resultado no perfil LOCAL |
| --- | --- |
| `0CDD84:Skyrim.esm` `WerewolfBeastRace` | `Skyrim.esm → Dawnguard.esm → Mortal Enemies - No RunWalk Changes.esp → Manbeast.esp → AETHERIUS - LOBISOMEM.esp`. O kdu vence. O schema RACE não tem campo `SpeedMult`. Links explícitos `BaseMovementDefaultWalk/Run/Sprint` nulos, lista `MovementTypes` vazia, aceleração/desaceleração 1. A comparação de campos de movimento entre Manbeast e kdu não apontou diferença. |
| `0CDD8B:Skyrim.esm` `WerewolfBeastDefault_MT` | Skyrim é o único provedor. Walk 70 e run 400 nas quatro direções. |
| `0CDD98:Skyrim.esm` `WerewolfBeastSprint_MT` | Skyrim é o único provedor. ForwardRun 530,97, outros eixos de translação lidos a zero. |
| `00080F:Manbeast.esp` `MAG_FeralSpeed01` | Perk de Iniciado (`overlays/sobrenatural/files/server/gamemode/supernatural/werewolf-grants.js:11`). Concede ability `00081A:Manbeast.esp` `MAG_FeralSpeedSpell01`, magnitude 20, condicionada a `WerewolfBeastRace` ou à variante `01E17B:Dragonborn.esm`. |
| `00081B:Manbeast.esp` `MAG_WWFortifyMovementSpeed` | MGEF constante, self, `PeakValueModifier` em `SpeedMult`, flags Recover, NoDuration, NoArea e PowerAffectsMagnitude. |

`werewolf-service.js:40` copia a aparência original e troca a raça/rosto/nome. A confirmação em `:200–232` e `client-source/client/src/sync/appearance.ts:308` usa `player.setRace(target)`. Nenhum desses pontos escreve SpeedMult. O log confirma a raça e não mede o valor efetivo do ator. Assim, os dados não demonstram uma redução do kdu nem permitem descartar outra fonte de lentidão (mãos humanas ainda equipadas, concessão/aplicação de Feral Speed ou comportamento da animação). Os valores MOVT são dados de record, não uma medição da distância do jogador.

**Proposta para o ESP do laboratório.** Depois da limpeza de mãos e da troca de animação, medir `GetActorValue("SpeedMult")` e distância em intervalos fixos, andando, correndo e sprintando. Comparar o mesmo personagem humano, fera recém-transformada e fera estabilizada, mantendo carga, armadura, personagem e controles constantes. Se a meta for 50% acima da velocidade atual da fera e o valor estabilizado for 120, o alvo de ensaio é 180 (+60 pontos). Se a medição for outra, recalcular sobre o valor observado e checar a distância real. Se faltar o +20 já concedido, investigar a entrega e a condição da ability antes de compensar sua ausência.

Para ensaiar o adicional apenas nos licantropos do Sobrenatural, usar um único MGEF constante self com modificador recuperável de `SpeedMult`, referenciado pelas seis abilities mutuamente exclusivas `SN_Lobisomem_Estagio1…6` (`000827–00082C:AETHERIUS - SOBRENATURAL.esp`), com `GetIsRace(0CDD84) == 1`. Já existe esse padrão de condição para bônus de fera. Assim o teste fica em `C:\Code\Aetherius - Servidor Local\overlays\sobrenatural\plugin\AETHERIUS - SOBRENATURAL.esp`, sem editar MOVT ou RACE compartilhados com NPCs. Conferir após entrada/saída/morte/relogin e alteração de estágio que a magnitude aplica uma vez, remove seu próprio delta e coexiste com Feral Speed/efeitos temporários.

## T5/T6 — Mãos e uivo

1. **Mãos:** `werewolf-service.js:200–232` grava a aparência, confirma o diário e publica `beast` sem ler ou gravar equipamento. `werewolf/client.js:217–228` toca os efeitos de entrada e `TransformToWolf`, sem desequipar armas ou feitiços. Simulação direta com o serviço em duas formas de equipamento (dois feitiços e espada 2H) chegou a `0xCDD84` e `phase=beast` com os slots intactos e zero gravações de `equipment` no servidor. Em jogo, após a confirmação da raça, o stdout nas linhas 5750–5755 registra tentativa de desequipar e rejeições de `5B33EAC4`, resolvido pelo houseCARL como `33EAC4:Curse of the Vampire.esp` (`COTV_VampireDrain`). As linhas 6179–6180 registram cast desse feitiço fora do equipamento após a volta à forma mortal. Isso comprova a presença de uma contribuição de equipamento legado na sessão, sem identificar os dois feitiços da reprodução do dev ou atribuir o comportamento de combos a um mod específico.
2. **Uivo:** o `PlayerWerewolfChangeScript.pex` vencedor é o loose do Manbeast (SHA-256 `8B8D0AE0F3B86736C87EF78C4EA7D7C789866DA9A695CCD024E6BDA3CA1223B1`). O .psc do mesmo provedor `C:\modOrganizer\mods\Manbeast - A Werewolf Overhaul\Source\Scripts\PlayerWerewolfChangeScript.psc` mostra `StartTracking` com `UnequipAll` (linhas 130–142), limpeza de magia de mão, poder e voz (170–195), leitura de `CurrentHowl` da quest de Companions, desbloqueio da palavra e `AddShout/EquipShout` (197–207). A saída remove esse grito (408–410). O caminho servidor/kdu aplica a raça diretamente sem chamar essa rotina. `TransformToWolf` é o evento de animação de entrada. O vencedor do .psc no MO2 é uma cópia de referência do Sobrenatural, enquanto a execução usa o .pex do Manbeast.
3. **Contrato de voz:** `MAG_HowlofTerror` (`0CE218:Skyrim.esm`, SHOU, vencedor Manbeast) usa palavra `0CE219`, SPEL `0CF791`, recuperação 60 s. `MAG_HowlofRage` (`00085E:Manbeast.esp`, SHOU) usa palavra `000861`, SPEL `000866`, recuperação 120 s. A [especificação de progressão](../ESPECIFICACAO.md) liga Terror ao Ômega e Fúria ao Alfa. `source/server/cpp/server_guest_lib/Equipment.h:13–29` transporta `voiceSpell`; `ActionListener.cpp:444–450` aplica validação de magia aprendida e `:1809–1832` valida o cast pelo equipamento de magias. A representação atual não transporta um grito escolhido nem a associação SHOU→SPEL autorizada para o ator naquela forma.

## Escopo devolvido ao coordenador

A correção ultrapassa a mudança pontual no serviço. `EquipmentBinding.cpp:18–32` permite ao servidor publicar a limpeza. O cliente dono precisa aplicar uma operação direcionada aos objetos nas mãos, pois `remoteServer.ts:938–952` só grava esse pacote no modelo e a aplicação genérica `equipment.ts:126–143` esvazia e reconstrói inventário. Uma atualização pendente do dono ainda pode sobrescrever a limpeza pelo `ActionListener.cpp:379–410,667–682`. Também é preciso tratar a transição de volta, a interação com os handlers de inventário e o servidor validar o cast do uivo com a representação correta. Reativar todo o `StartTracking` também reativa facções, crime e duração (linhas 147–167), em concorrência com a sessão que já controla a raça.

- **Direção T5/T6 mãos:** a sessão de fera comanda limpeza de mãos no dono e estado de equipamento do servidor para observadores. Preservar inventário, encantamentos/dados de instância, armadura e acessórios fora das mãos; tratar arma 2H, arma 1H, escudo, tochas e magias. Bloquear reentrada de instantâneos mortais pelo ingresso de equipamento enquanto a raça de fera estiver ativa. Validar entrada normal, F7, cancelamento, fim, saída, morte e reconexão. Evitar `UnequipAll` como ajuste local da transformação.
- **Direção T6 Z:** definir com o orquestrador a regra do uivo do Iniciado (e o tratamento das escolhas vanilla nas trocas de forma), então usar a referência SHOU no dono e um contrato validado no host quando houver efeito público. Replicar apenas o uivo autorizado e respeitar recarga/ciclo, inclusive ao encerrar, sem disparar a quest vanilla para obtê-lo. Cobrir também o caminho compartilhado com a correção de Z de T1/T2.

## Evidência automatizada e pendências

- Duas sondas do serviço, executadas via Node sobre o overlay, reproduziram a ausência de limpeza (ver seção T5/T6 item 1). São dublês de equipamento e aparência; não executam o motor ou suas animações.
- Recorte `node --test` de `teste-formas.cjs`, `teste-porte-voz.cjs`, `teste-transformacao-forcada.cjs`, `teste-aparencia.cjs` no overlay e `source/server/gamemode/werewolf/tests/werewolf.test.cjs`: **106/106** com alimentação false e **106/106** com true, exit 0. A primeira tentativa apontou o teste kdu para o overlay isolado e falhou na importação de SkySocial; o caminho de fonte do gamemode corrigiu o comando.
- Bateria ampla, 29 arquivos, seleção dos `overlays/sobrenatural/teste-*.cjs` exceto serviço/F7/revisão F7, mais suites werewolf, magic, survival-service, survival-effects e skysocial-service do source: **499/501** em cada modo, exit 1. Falhas observadas durante mudanças paralelas nas auras: `teste-sangue-efeitos.cjs:27` esperava o shader antigo e `teste-veu-mundo.cjs:318` não observou o visual esperado. Nenhum arquivo dessas frentes foi editado neste despacho. Logs `%TEMP%\aetherius-t4-t6-false.log` e `%TEMP%\aetherius-t4-t6-true.log`.
- Revisão independente, implementação e reteste real de deslocamento, ataques e uivos com Pandora atualizado seguem pendentes. Roteiro de reteste: ações normal e F7 com magias nas duas mãos, com espada 2H, com arma 1H/escudo e com mãos livres. Testar Claws, combos e Z, inventário íntegro e volta à forma mortal, enquanto um vizinho observa armas/ataques/uivo. Nenhum build do cliente foi necessário para a investigação documental.

## Implementação após as decisões do dev (19/11)

### T4 — Velocidade entregue no ESP do laboratório

O commit `535c284` adiciona `000844:AETHERIUS - SOBRENATURAL.esp`, `SN_Lobisomem_VelocidadeFera`. É MGEF constante, self, `ValueModifier` em `SpeedMult`, com Recover, NoDuration, NoArea, HideInUI e NoHitEvent. Cada uma das seis abilities `000827–00082C` recebe uma referência ao mesmo MGEF com magnitude **60**, duração e área zero, e CTDA de sujeito `GetIsRace(0CDD84:Skyrim.esm) == 1`. O nominal +50% usa a base 100 mais os 20 pontos do Manbeast, portanto 120 → 180. Outros efeitos ativos podem mudar a velocidade efetiva. A condição fica nas abilities entregues pelo serviço e evita que a alteração alcance humanos ou NPCs apenas por usarem os mesmos records de raça e movimento.

O arquivo de saída está em `C:\Code\Aetherius - Servidor Local\overlays\sobrenatural\plugin\AETHERIUS - SOBRENATURAL.esp`, SHA-256 `C8B1320710873AD2F8203498990B24305A28D274D8D4D6C4BB2264FC15B4B06A`. O novo MGEF foi gerado com Mutagen Skyrim 0.54.4, e a escrita final preservou o índice original dos masters e os dados binários dos demais records. Um rascunho round-trip do plugin inteiro foi descartado após alterar a ordem de masters e records preexistentes. Reabri o ESP final com Mutagen e conferi os seis links, a magnitude, os flags, a condição e a identidade `0CDD84:Skyrim.esm`. A comparação binária confirmou 61 records intactos, seis SPEL modificados, um MGEF adicionado e atualização do HEDR de TES4. Nenhum RACE ou MOVT foi alterado.

#### Conferência da cópia ativa e do FormID `000844` (19/11)

O houseCARL consultou a cópia ativa do perfil `AETHERIUS - LOCAL` (epoch `e2-22a0c680484df11f`). `housecarl_asset_status` identificou o mod `AETHERIUS - SOBRENATURAL` como provedor único do ESP. A consulta por FormID confirmou `000806` (`SN_MGEF_Speed`) e a ausência de `000844` nessa cópia. O OID `1faf4b82d8a3b7e5cded38ed5c5040703b41727c` registrado no [relatório do Luna MAX](../DADOS-HOUSECARL_19-11_velocidade-fera.md) identifica o arquivo do overlay em disco e o blob de `535c284`.

Reabri os três caminhos absolutos com Mutagen Skyrim 0.54.4 e calculei SHA-256 diretamente sobre cada arquivo.

| Cópia | Caminho absoluto | Bytes | SHA-256 | MGEF `000844` | Referências em `000827–00082C` |
| --- | --- | ---: | --- | --- | --- |
| Candidato `535c284` | `C:\Code\Aetherius - Servidor Local\overlays\sobrenatural\plugin\AETHERIUS - SOBRENATURAL.esp` | 16.441 | `C8B1320710873AD2F8203498990B24305A28D274D8D4D6C4BB2264FC15B4B06A` | `SN_Lobisomem_VelocidadeFera` | Uma por estágio em `Effects[7]`, oito efeitos por ability |
| Ativa no MO2 | `C:\modOrganizer\mods\AETHERIUS - SOBRENATURAL\AETHERIUS - SOBRENATURAL.esp` | 15.804 | `65BB3AAE89F199C7A8C18A2EBA1892716B77B791268DB07009F2CCC7924E45A0` | Ausente | Zero, sete efeitos por ability |
| Dados do servidor local | `C:\Code\Aetherius - Servidor Local\runtime\server\data\AETHERIUS - SOBRENATURAL.esp` | 15.804 | `65BB3AAE89F199C7A8C18A2EBA1892716B77B791268DB07009F2CCC7924E45A0` | Ausente | Zero, sete efeitos por ability |

O record `000806` está nas três cópias. No candidato, verifiquei o MGEF `000844` como Constant Effect, Self, Value Modifier em `SpeedMult`, flags Recover, NoHitEvent, NoDuration, NoArea e HideInUI, sem VMAD. Cada FormID `000827`, `000828`, `000829`, `00082A`, `00082B` e `00082C` referencia `000844` com magnitude 60, área/duração 0 e uma condição `GetIsRace(0CDD84:Skyrim.esm) == 1` no sujeito.

**T4 ainda requer atualizar a cópia do ESP no MO2 e sincronizar os dados do servidor local antes do teste.** O perfil já tem o plugin ativo. A auditoria só leu os arquivos e a configuração do perfil.

### T5/T6 — Limpeza das mãos entregue como patch local

Os commits `509c0fe` e `340cf16` trazem o patch `overlays/sobrenatural/027-werewolf-hands.patch` sobre os overlays nativos anteriores e o script de cliente espelhado em `source/server/gamemode/werewolf/client.js`. A primeira publicação da aparência de fera limpa o equipamento conhecido do jogador no host antes de transmitir a nova aparência. `Equipment::ClearWerewolfHands` remove os campos de magia esquerda/direita e as flags de equipamento de arma, escudo (biped slot 39) e tocha carregável. Quantidade, dados de instância, itens de inventário e a armadura fora das mãos são preservados. A alteração usa a mesma estrutura `Equipment` já mantida pelo host e reproduzida aos observadores.

`ActionListener::OnUpdateEquipment` aplica a mesma limpeza à cópia do pacote enquanto a aparência do host estiver em `0CDD84`. Se limpar algum slot, replica a versão tratada aos observadores pelo canal de equipamento. Feitiços humanos não voltam por instantâneo atrasado. A volta à aparência mortal libera o equipamento normal, sem equipar itens automaticamente. No dono, o script de sessão age somente em `beast` e quando a raça local já é a de fera, consultando apenas as mãos a cada 250 ms para concluir a limpeza mesmo com atraso de aparência ou reequipagem. Usa operações pontuais e preserva a fonte desarmada `0x1F4`. A voz segue reservada ao despacho dos uivos.

### T6 — Uivo por estágio reservado à integração de Z

O diagnóstico compartilhado `bcb0c02` ainda registra ausência do callback de voz e não entrega uma rota funcional de Z. O dev definiu Iniciado sem uivo, Terror desde Ômega (`SHOU 0CE218:Skyrim.esm`, `SPEL 0CF791:Skyrim.esm`, 60 s) e Fúria no Alfa (`SHOU 00085E:Manbeast.esp`, `SPEL 000866:Manbeast.esp`, 120 s). O futuro comando deverá resolver a escolha pelo estágio e sessão no host, revalidar a fase/raça e vincular o SHOU ao SPEL da palavra e à recarga do record. O dono equipa a referência SHOU fornecida pelo servidor depois de confirmar a raça local e retira somente a equipagem do sistema ao sair da forma. O host precisa usar essa autorização no ponto de validação de cast e replicação. A integração não consulta escolha vanilla nem ativa a quest de Companions. Este lote deixa o transporte de Z intacto. Ver [DECISOES](../DECISOES.md) e [ETAPA-2](../ETAPA-2_lobisomem.md).

### Validação do candidato

- As duas baterias Node da seleção descrita acima passaram **505/505** com `AETHERIUS_VAMPIRE_FEED_ENABLED=false` e **505/505** com true, sem falhas de aura na execução final. Os logs finais estão em `%TEMP%\aetherius-werewolf-suite-final-false.log` e `%TEMP%\aetherius-werewolf-suite-final-true.log`. Os dois casos novos do dono cobrem as duas mãos, espera da raça efetiva, ausência de limpeza no observador e no retorno, espada 2H, escudo, tocha e preservação do record desarmado. A primeira fixture da espada usava 500 em decimal, que é o FormID desarmado. O commit de teste `abccba5` usa os forms reais.
- `source/unit/PartOne_UpdateEquipmentTest.cpp:46`, filtro `[WerewolfEquipment]`: **9 asserções em 1 caso** com os cinco masters base. Cobre a limpeza idempotente, a rejeição de reentrada, o pacote limpo no observador, a armadura e o inventário preservados, a voz intacta e o equipamento normal após o retorno. O link inicial de Catch2 falhou com quatro símbolos STL ausentes no MSVC v143. A recompilação passou adicionando o caminho da biblioteca local MSVC 14.51 via `LINK=/LIBPATH:` somente no subprocesso. O diretório temporário de execução apontou os dados do teste para os cinco masters já existentes no laboratório.
- Addon compilado por `cmake --build X:/source/build --config Release --target skymp5-server --parallel 4`, SHA-256 `AE4F6342BBB26F005077F6832FD074B737FE339D6897C13487926562677E3B7A` em `source/build/dist/server/scam_native.node`. O patch 027 passou em `git apply --check --reverse` sobre a fonte ativa. Script e testes do cliente do gamemode conferidos byte a byte entre fonte e overlay. `tsc --noEmit`, webpack de produção com `DEPLOY_PLUGIN=false` e `ZIP_PLUGIN=false`, serviço, painel F7 e revisão F7 passaram.
- Pontos implementados em `source/server/cpp/addon/property_bindings/AppearanceBinding.cpp:44`, `source/server/cpp/server_guest_lib/Equipment.cpp:10`, `source/server/cpp/server_guest_lib/ActionListener.cpp:412` e `source/server/gamemode/werewolf/client.js:114`. O candidato permanece no laboratório. Revisão Gemini 4 Neon, distribuição do addon/ESP, medição da velocidade real e teste de ataques e observadores depois do Pandora continuam pendentes.
