---
titulo: "Investigação 18/11/2026 — Exceções, HUD, Ritual e habilidades"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-19
tags: ["sobrenatural","documentacao","investigacao"]
relacionados: ["../README.md"]
metadados_atualizados: 2026-12-01
---

# Investigação 18/11/2026 — Exceções, HUD, Ritual e habilidades

**Autor:** Sol High. **Evidência original:** `C:\Code\Aetherius - New Systems\Sobrenatural\docs\TESTE-JOGO_18-11.md`, servidor local `764c46a` e cliente `6e011b3`. **Entrega:** laboratório `42315d16f657d67dab4e198e3de2435fbc5b42d1`, cliente `61d754731b9421fd152a390573b41c6c8460ed42`, patch `C:\Code\Aetherius - Servidor Local\overlays\cliente-local\030-hud-ritual-spawn.patch`.

## Exceções de Skyrim Platform e CustomEvent

- `C:\Users\pablo\Documents\My Games\Skyrim Special Edition\SKSE\skyrim-platform.log` contém o primeiro `indexInPool: 738` às 22:24:50.976, antes do Ritual. O índice permanece fixo enquanto a janela aumenta, em intervalos de cerca de 100 ms. Na base do teste, `C:\Code\Aetherius - Servidor Local\source\server\gamemode\supernatural\power-input.js` guardava o resultado nativo de `MagicEffect.from(...)` no setup e passava esse wrapper a `player.hasMagicEffect(power.effect)` no poll de 100 ms. O Opus confirmou que o arquivo é o mesmo de L1/V6 e ficou com o conserto. Seu commit `7435282` substituiu o wrapper por identificadores estáveis.
- A outra exceção começa às 22:24:51.485. `C:\Code\Aetherius - Servidor Local\source\server\cpp\messages\CustomEventMessage.h` declara `std::vector<std::string> argsJsonDumps`. O cliente fazia `args.map(arg => JSON.stringify(arg))`. Uma posição `undefined` vira um `null` JSON na serialização do array, reproduzindo a incompatibilidade com o parser nativo. `C:\Code\Aetherius - Servidor Local\client-source\client\src\services\services\gamemodeEventSourceService.ts` preserva posições usando a **string** `"null"` sempre que `JSON.stringify` não produz uma string e registra o nome da fonte uma vez. O log anterior não identifica o emissor concreto. No próximo teste, procurar `eventSource argument encoded as null` e verificar a ausência de `INCORRECT_TYPE`.

## V1 e B1 — Reserva de Sangue e selo

Na instalação testada, `C:\modOrganizer\mods\AETHERIUS - MERIDIAN - COMPATIBILIDADE (LOCAL)\MeridianUI\aetherius-client\index.html` tinha `setSurvivalHud` e carecia de `setBloodReserveHud` e dos arquivos do selo. `veil-hud.js` estava copiado para `AETHERIUS - UI CORE (LOCAL)`, cujo `frontend\hud.html` anterior não o carregava. Os updateOwner do código do laboratório tentavam chamar as funções no navegador de compatibilidade. Misturar arquivo e view de destino explica a ausência mesmo com estado do servidor.

Os pontos de entrada agora são `C:\Code\Aetherius - Servidor Local\client-source\client\src\sobrenatural\supernaturalHud.ts` e `client\ui-core\frontend\hud.html` no mesmo checkout. Propriedades de sangue e Vínculo continuam privadas ao dono. A view HUD recebe `payload.supernatural` pela rota existente `moduleId: "hud"` do bridge Meridian. Os scripts de sangue, selo, terror e timer ficam em `client\ui-core\modules\supernatural`. O HTML genérico apenas os monta e o render de necessidades ignora o envelope sobrenatural. A HUD mantém os dados existentes do survival isolados. O servidor segue enviando a lista vazia ao suspender necessidades do vampiro em `source\server\gamemode\survival-service.js`.

## B2–B5 e B7 — Ciclo do Ritual, som e runa

- O commit testado desmontava o TAB no aceite de `ritual.start` e destruía o polling do status. O timer agora consome `aetheriusVeilRitualStatus`, propriedade privada publicada no início, a cada segundo enquanto ativo e no fim. O cliente desenha duração, decorrido e restante fora da tela do Ritual. Desconexão e ausência de atualização têm limpeza. O servidor segue dono do tempo e da recompensa.
- O cliente aplica `setDontMove(true)` durante a execução ativa. Movimento mapeado ou analógico envia `ritual.cancel { ritualId, reason: "movement" }` pelo envelope autenticado do UI Core. K não interrompe. O servidor cancela também por deslocamento acima de 12 unidades ou troca de célula, conferidos a cada 250 ms. Resultado segue o `endReason` do contrato v2. Cancelamento não credita nem reutiliza ingredientes como confirmação de sucesso.
- `C:\Code\Aetherius - Servidor Local\source\server\gamemode\supernatural\veil-ritual-fx.js` antes guardava `Actor` no estado e capturava `Actor` e `Spell` para a limpeza em outros frames. Agora armazena form ID, célula, ID do Ritual, amostra e o número da instância de áudio. Cada limpeza resolve novamente os FormIDs, dispensa o efeito e remove a Ability visual `00083A:AETHERIUS - SOBRENATURAL.esp` se presente. O servidor limpa a projeção em todo fim e o cliente expira após 2,5 s sem amostra, inclusive após sair do raio de observação. A projeção expirou para uma amostra específica e uma atualização nova pode restaurá-la durante a mesma execução.
- O setup anterior iniciava `MLh_SpellAimedConcentrationStart` e a limpeza tentava `MLh_Equipped_Event` com o wrapper vencido. Esse par podia deixar o grafo de conjuração ativo, coerente com B7. O candidato remove os dois eventos. A Ability de arte mantém apenas a runa e o jogador pode acionar emotes. Confirmar em jogo o isolamento do grafo após a limpeza.
- houseCARL confirmou Charge do Fire Storm, `073FD9:Skyrim.esm` `MAGDestructionFireCharge300`. O novo SOUN `000843:AETHERIUS - SOBRENATURAL.esp` `SN_Veu_RitualCharge` referencia esse descriptor. O SOPM `07E5DC:Skyrim.esm` `SOMMono01800` atenua com a distância, de 150 a 1.800 unidades. Cada réplica toca o trecho vanilla uma vez ao montar durante o Ritual, inclusive vizinho que chega depois. A saída, morte ou fim encerra o handle local e remove a runa. A nova entrada durante a mesma execução pode tocar uma vez na nova réplica.

## B8 — Sussurros

Os SNDR `00083D` e `00083E` do plugin apontavam para `Sound\FX\Aetherius\Witch\whisper2_witch.wav` e `whispering_witch.wav`. Antes do deploy, houseCARL reportava ausência dos dois WAVs e o código já tinha agendamento privado e alternância por SOUN `000841`/`000842`. Copiei os quatro WAVs do overlay para o mod `AETHERIUS - SERVIDOR LOCAL` autorizado pelo Opus. A leitura após instalação confirma os quatro arquivos como vencedores. A cadência de sobrecarga continua com primeira tentativa em 30–90 s e as seguintes em 180–360 s. Sem teste de reprodução no motor nesta sessão.

## B9 — Pisos das escolas da Bruxa

O bundle do GameplayCore em `C:\Code\Aetherius - Servidor Local\runtime\server\gameplay\core\aetherius-gameplay-core.cjs` da rodada contém `witchSkillFloorForXp` e coincide com o de `source\server\gameplay\core\dist`. Em `logs\server-20261118-222056.stdout.log` aparece `type: 'begin'` no canal `aetherius.gameplay.grants` no login e não há `type: 'ready'` nesse canal durante a sessão. A projeção de skills exige `cycle.ready`. O caminho `loadGame` podia concluir `placement` antes de o jogador estar disponível. Além disso, um `UpdateAppearance` mais recente cancelava o callback de aparência vinculado à barreira inicial sem substituí-lo.

Em `C:\Code\Aetherius - Servidor Local\client-source\client\src\services\services\remoteServer.ts`, o ramo `loadGame` espera o jogador com 3D antes de certificar a colocação. A aparência vencedora do servidor assume o mesmo task do spawn e o contexto é invalidado ao destruir ou substituir o player. `gameplayGrantService.ts` permite que o task mais recente recupere uma falha transitória antes de `ready`. O teste chama o callback real de `RemoteServer` para simular a ordem de chegada. O cálculo do Core segue `Math.max(classe, piso)` nas escolas Alteration, Conjuration, Destruction e Illusion, com `30/40/50/60/60/60`. A causa exata de o spawn específico não ter enviado `ready` continua pendente de reprodução. O aviso separado de falha no reset de classe já existia no log e o teste B9 deve verificar as escolas mesmo num personagem que permaneça sem classe.

## Sincronização pública, revisão e reteste

`C:\Code\Aetherius - Servidor Local\source\server\gamemode\supernatural\veil-visuals.js` atualiza a aura para dono e vizinhos, inclusive removendo a réplica persistida na primeira leitura de um ator sem sobrecarga. `veil-eyes.js` agora aceita a chave UUID usada pelos personagens ativos e chaves numéricas legadas no ledger de restauração. Os olhos trafegam pela aparência autoritativa. `C:\Code\Aetherius - Servidor Local\source\server\gamemode\skysocial\src\identity.js` e `native-plates.js` já aplicam `BRUXA` violeta a observadores elegíveis até 4.096 unidades enquanto há sobrecarga. O teste integra esses pontos com vizinhos presente, tardio e que sai da área.

**Validação:** 335/335 overlay por modo de alimentação, 13/13 Core (skills/delivery), 102/102 survival/magia em cada modo, serviço e F7 aprovados, TypeScript e webpack aprovados. Os seis scripts editados têm bytes iguais em `source` e `overlays\sobrenatural\files`. O patch 030 passou no reverse-check. Revisão independente do lote pendente com o coordenador. Nenhum jogo ou servidor iniciado. O roteiro de um jogador e o roteiro oficial dos observadores estão em `C:\Code\Aetherius - New Systems\Sobrenatural\docs\ETAPA-4_bruxaria-vinculo-do-veu.md`.
