---
titulo: "INVESTIGAÇÃO — 15-11 — Bruxaria: concorrência de grants e upgrades"
tipo: "referencia"
status: "ativo"
responsaveis: ["pablo-rodrigues1","kdu"]
atualizado: 2026-11-15
tags: ["sobrenatural","documentacao","investigacao"]
relacionados: ["../README.md"]
metadados_atualizados: 2026-12-01
---

# INVESTIGAÇÃO — 15-11 — Bruxaria: concorrência de grants e upgrades

## Escopo e base

Consulta somente leitura em 15/11/2026. Servidor: `C:\Code\Aetherius - Servidor Local\source`, repositório externo ignorado pelo Git raiz; overlay em `C:\Code\Aetherius - Servidor Local\overlays\sobrenatural`. houseCARL 2.0.0+5e3c744862bc17c85ebe850830603a9a3e6f0779, perfil **AETHERIUS - LOCAL**, 436 plugins resolvidos, epoch e2-19efadcf06684844; não se trata de confirmação do perfil gráfico oficial.

## Achados

1. `server\gamemode\supernatural\client.js:22-30` adiciona ao conjunto próprio também uma perk que já existia (`hasPerk` evita `addPerk`, mas `owned.add` ocorre mesmo assim), e depois a remove. Os perks de Bruxa sobrepõem os de classe: a remoção pode retirar uma perk já recebida por classe. Simplesmente mudar o `owned.add` não resolve a ordem inversa (classe adquire perk enquanto a Bruxa já a concedeu). Isso requer arbitragem de ownership e entrega sincronizada entre os dois sistemas.
2. `server\gamemode\supernatural-service.js:87-101` reconcilia pela união de todos os spells, independentemente da origem anterior, removendo qualquer conhecido que não esteja no estado atual. Feitiços globais/vertentes da Bruxa existem também como magias normais, inclusive `MAG_Equilibrium`, reanimações e invocações; aplicar o padrão sem proveniência pode apagar magias aprendidas por outras fontes até de não bruxos. A prova de uma solução requer testes das duas ordens de aquisição, remoção e login.
3. `server\gameplay\core\modules\class-system\client\clientPerkApplier.ts:183-203` define o valor exatamente para `unlockedSkills`; o comentário de apenas elevar não corresponde ao código. `server\cpp\server_guest_lib\script_classes\PapyrusActor.cpp:85-106` afirma que `Actor.SetActorValue` executa localmente e não afeta cálculos do servidor. Decisão do dev transmitida pelo coordenador: coordenar no GameplayCore o maior valor da classe e piso da Bruxa 30/40/50/60/60/60, voltar ao valor da classe na remoção, sem C++.
4. O `MeridianController` em `server\gameplay\core\modules\class-system\client\meridianController.ts:22-26` chama `syncSkills` no recebimento de envelope da classe. Piso precisa chegar também quando XP/maldição muda, inclusive sem abrir a tela, e preservar isolamento por personagem; não basta alterá-lo apenas no snapshot da classe. Deve-se testar ordens de entrega, reset de classe, troca de personagem e reconexão.
5. Quest `001870:ShadowSpellPackage.esp`, `_SSPSpellManagerQuest`, possui flag StartGameEnabled e script `_SSPSpellManagerScript`, com referências às versões de Shadowbolt, Crushing Darkness, Atronach e maldições. houseCARL confirmou como vencedores loose `scripts/_sspspellmanagerscript.pex` e `scripts/source/_sspspellmanagerscript.psc` no mod Shadow Spell Package. O código-fonte em `C:\modOrganizer\mods\Shadow Spell Package\scripts\source\_sspspellmanagerscript.psc:38-146` agenda a cada 10 segundos, fora de combate troca Shadowbolt a Destruction 50/75, Atronach a Conjuration 50/75 e também Crush/Exhaustion/Fragility. A execução efetiva no ambiente multiplayer não foi validada. Interromper a quest inteira pode afetar inicialização de listas (linhas 50-68) e outras magias, portanto neutralização seletiva precisa projeto e validação; nenhuma escrita no modpack foi feita.
6. `Shadow Stride` encontrado no perfil consultado como `Triumvirate - Mage Archetypes.esp|381AF8|TVR_Shadow_A000_Spell_ShadowStride`, não no Shadow Spell Package. Perk +25%: `ShadowSpellPackage.esp|0028AE|_SSPDarkArts`, descrição conferida; `0028B0|_SSPDarkArts60` é +50%.

## Próximo passo

Reclassificar integração para Sol High conforme AGENTS.md (mais de três módulos, concorrência cliente-servidor, persistência de origem e risco alto de regressão). Concluir catálogo de records, investigar soluções de ownership que preservem concessões preexistentes e compartilhadas, desenhar transporte de piso e neutralização seletiva dos upgrades, e realizar revisão cruzada. `scripts\Build.ps1` recusa executar com servidor local ativo; não parar nem reiniciar sem autorização. Nenhum código foi alterado nem teste executado nesta investigação.
