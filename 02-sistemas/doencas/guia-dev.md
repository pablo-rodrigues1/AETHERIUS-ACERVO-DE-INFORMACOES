---
titulo: Guia do dev — Sistema de Doenças no SkyMP
tipo: processo
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-08
tags: [doencas, skymp, instalacao]
relacionados: [README.md]
---

# Guia do dev — Sistema de Doenças no SkyMP

Este pacote é **só o sistema de doenças** do Aetherius RP. Não traz território, rituais nem o ACS completo. Ele roda inteiro em JavaScript no servidor SkyMP (gamemode) e manda scripts pequenos para o cliente pelo próprio SkyMP. **Não precisa de ESP novo, de SKSE nem de Papyrus.**

## 1. Onde colocar cada arquivo

Copie a pasta `aetherius-doencas` inteira para dentro de `server/systems/`:

```
server/
├─ gamemode.js                         ← adicionar 1 linha (passo 2)
├─ systems/
│  └─ aetherius-doencas/
│     ├─ bootstrap.cjs                 ← ponto de entrada chamado pelo gamemode
│     ├─ package.json
│     ├─ README.md
│     ├─ config/
│     │  ├─ doencas.json               ← regras (chances, tempos, curas, tosse)
│     │  └─ teste-privado.json         ← SÓ no privado: infecta o dono, dá poções, cria boneco
│     ├─ src/
│     │  ├─ index.js                   ← servidor: ciclo, contágio, cura, persistência
│     │  ├─ engine.js                  ← regras puras (testáveis)
│     │  └─ client.js                  ← scripts do cliente: perda de status, HUD, tosse, poção
│     ├─ tests/                        ← node --test (não vai para produção, mas não atrapalha)
│     ├─ tools/extract-ids.cjs         ← lê o Skyrim.esm e lista IDs de poções/animações
│     └─ docs/GUIA-DEV.md              ← este arquivo
└─ world/
   └─ aetherius-doencas/state.json     ← criado sozinho (só guarda os bonecos de teste)
```

**No servidor oficial, deixe `config/teste-privado.json` com `"enabled": false` (é assim que vem no zip) ou apague o arquivo.** Sem ele, ninguém é infectado de graça, nenhum item é entregue e nenhum boneco é criado.

## 2. Ligar no `gamemode.js`

Adicione **depois** do sistema de Morte (`skymp-aetheriu-death`), porque a doença encadeia o gancho de golpe dele (`onSkyDeathHit`) sem substituir:

```js
install('Doenças',()=>require(path.resolve('systems/aetherius-doencas/bootstrap.cjs')).install(mp,{serverRoot:process.cwd()}));
```

**Reinicie o servidor** (não confie em recarga a quente do gamemode: Casas, Roubo, Social e Guildas não suportam). No log deve aparecer:

```
[Doenças] instalado: 1 doença(s), direto 50%, jogador 30%, tosse a cada 3 min.
```

O módulo aguenta recarregar o gamemode: remove o ciclo e os ganchos antigos antes de instalar de novo.

## 3. Como funciona

### Estágios (contam só tempo **online e vivo**)

| Estágio | Quando | Efeito |
| --- | --- | --- |
| Incubando | 0 a 10 min | Nada visível. Não transmite e não tosse. |
| Infectado | 10 a 25 min | −25% dos máximos de Vida/Magia/Vigor. Tosse. Transmite. |
| (a cada 5 min) | | Mais −25% sobre o que sobrou (0,75 → 0,56 → 0,42…) |
| Grave | 25 a 40 min | Continua caindo |
| Crítico | 40 min+ | Para no piso: nunca abaixo de **40%** dos máximos (`minMultiplier`) |

* **Offline**: o relógio para. Ao relogar, a doença volta de onde parou.
* **Caído/fantasma** (sistema de Morte): o relógio também para. **Morrer não cura.**
* A doença **nunca causa dano direto** e nunca mata sozinha. A perda de status cura antes o mesmo valor que tira, então um ferido não morre quando o máximo cai.

### Contágio

| Tipo | Chance | Regra |
| --- | --- | --- |
| **Direto** | **50%** (`contagion.directChance`) | Golpe de um NPC com keyword `Vampire` (Skyrim.esm `000A82BB`, presente nas raças vampiro) ou raça `WerewolfBeastRace` (`000CDD84`), `DLC1VampireBeastRace` (Lorde Vampiro, Dawnguard) ou `DLC2WerebearBeastRace`, ou de um jogador cuja keyword do Sobrenatural seja `JogadorVampiro`, `JogadorLobisomem` ou `JogadorLordeVampiro` |
| **Jogador → jogador** | **30%** (`contagion.playerChance`) | Ficar 15 s seguidos a até 3 m de um infectado (mesma célula/mundo), ou levar golpe de um infectado |

* Uma rolagem por golpe a cada 60 s por vítima (`hitCooldownMs`). Na proximidade: no máximo uma rolagem a cada 60 s por vítima e 10 min pelo mesmo par (`targetCooldownMs`, `pairCooldownMs`).
* Só transmite depois da incubação.
* Os jogadores sobrenaturais só contam quando a ponte privada do Sobrenatural (`mp.__aetheriusSupernatural.keywordOf`) estiver carregada. Sem ela, NPCs e jogadores infectados continuam funcionando normalmente.
* Bruxas não são fonte (decisão do ACS).

### Cura

* Beber **qualquer poção cujo efeito seja Cure Disease** cura **todas** as doenças do pacote. A principal é a **Poção de Curar Doença** do Skyrim: `ALCH 000AE723` (editor id `CureDisease`, efeito `AlchCureDisease 000AE722`). Console: `player.additem 000AE723 5`.
* Para uma poção exclusiva por doença, ponha o FormID em `diseases.<id>.cureItems` (ex.: `["0x000AE723"]` ou `["800:AETHERIUS - SOBREVIVENCIA.esp"]`). Para aceitar **só** a poção exclusiva, use `"acceptCureDiseaseEffect": false`.
* Depois de curar: **30 min de imunidade** (`cure.immunityMs`), status volta ao normal.
* Segurança: o cliente só avisa "bebi a poção X". O servidor confere se a poção existe no inventário do personagem e se ela cura essa doença. Se o SkyMP já debitou a poção, aceita; se não, o servidor debita uma.

### Tosse (a cada 3 min)

* O servidor conta 3 minutos online de cada infectado (depois da incubação) e incrementa um contador na propriedade pública `aetheriusDisease`.
* **Todos os clientes que têm o infectado carregado** (vizinhos do SkyMP, inclusive o próprio) tocam:
  * **animação** vanilla `IdleUncontrollableCough` (Skyrim.esm `000D8736`), tocada com `PlayIdle` no ator; o esqueleto feminino usa a variante feminina. Masculino e feminino são configuráveis em separado (`cough.male` / `cough.female`);
  * **som**: se houver um som de ESP configurado (`cough.male.sound = { "id": 2048, "file": "Plugin.esp" }`), toca 3D no ator. Senão, o cliente sintetiza uma tosse no navegador do SkyMP: grave para masculino, aguda para feminino, mais baixa quanto mais longe (até `hearingUnits`, ≈ 50 m).
* Quem entra no alcance depois não ouve uma tosse antiga.

### Persistência

* `aetheriusDiseasePrivate` (só servidor): doença, tempo acumulado, fonte, imunidade.
* `aetheriusDisease` (dono + vizinhos): nome, estágio, multiplicador e contador de tosse.
* As duas são propriedades do SkyMP salvas no personagem (changeForms), como `skyDeath`. Sobrevivem a logout, morte e reinício. Gravação a cada mudança de estágio e a cada 30 s.

## 4. Configuração (`config/doencas.json`)

| Campo | Padrão | Para que serve |
| --- | --- | --- |
| `contagion.directChance` | 0.5 | Chance do golpe de vampiro/lobisomem |
| `contagion.playerChance` | 0.3 | Chance entre jogadores |
| `contagion.radiusMeters` / `unitsPerMeter` | 3 / 70 | Distância da proximidade (1 m ≈ 70 unidades do Skyrim) |
| `contagion.exposureMs` | 15000 | Tempo junto para rolar |
| `diseases.*.incubationMs` / `tickMs` | 10 min / 5 min | Ritmo da doença |
| `diseases.*.remainingMultiplier` / `minMultiplier` | 0.75 / 0.4 | Quanto o status cai por etapa e o piso |
| `diseases.*.carriers` | vampiro/lobisomem | Quem transmite no golpe |
| `cure.immunityMs` | 30 min | Imunidade após curar |
| `cough.intervalMs` | 180000 | Tosse a cada 3 min |

Para criar outra doença, copie o bloco `aetherius_corruption` com outro id (minúsculas e `_`) e outros `carriers`.

## 5. API para admin e outros módulos

Disponível no servidor como `mp.__aetheriusDiseases`:

```js
const d = mp.__aetheriusDiseases;
d.infect(actorId);                                  // incubando, doença padrão
d.infect(actorId, 'aetherius_corruption', {type:'admin'}, 'INFECTED');
d.cure(actorId);                                    // cura + imunidade
d.status(actorId);                                  // { stage, multiplier, record }
d.giveItem(actorId, 0x000AE723, 3);
d.spawnVictim(actorId);                             // boneco de teste na frente
d.stats;                                            // contadores
```

## 6. Testar

```powershell
cd 'server\systems\aetherius-doencas'
& '..\..\node.exe' --test tests/*.test.cjs
```

São 20 testes: 50%/30%, distância, incubação, tosse a cada 3 min, morte pausando o relógio, logout, poção certa/errada, perda de status sem matar ferido, seed do privado e reload do gamemode.

### No jogo (privado)

Ponha `"enabled": true` em `config/teste-privado.json` (vem desligado no zip). Ao entrar, o **perfil 1**:

1. já começa **Infectado** (HUD no canto inferior esquerdo: "Corrupção de Aetherius — Infectado (−25% de status)");
2. recebe as **poções de cura** no inventário;
3. ganha um **boneco vítima** na frente (cópia do NPC base do jogador). Fique a até 3 m dele por 15 s: a cada tentativa há 30% de chance de ele pegar a doença. No privado os cooldowns caem para 60 s/30 s para testar mais rápido;
4. em até 3 min você e quem estiver perto ouvem a **tosse**;
5. beba a poção: HUD mostra "Imune" e o status volta.

O seed roda uma vez por personagem (`version`). Para repetir, aumente `version`.

## 7. Limites conhecidos

* **Som**: os masters do Skyrim (Skyrim/Update/Dawnguard/Dragonborn) **não têm som de tosse humano**; conferimos com `tools/extract-ids.cjs`. Por isso o padrão é a tosse sintetizada no navegador do SkyMP (masculina grave, feminina aguda). Para um som gravado, crie um `SNDR` num ESP carregado no servidor e nos clientes e preencha `cough.male.sound` / `cough.female.sound` com `{ "id": "0x800", "file": "SeuPlugin.esp" }`; aí ele toca em 3D no ator.
* **Animação feminina diferente**: o idle vanilla é o mesmo evento para os dois sexos. Para uma animação própria, instale um `.hkx` por OAR com condição *IsFemale* ou aponte `cough.female.idle` para outro IDLE.
* **Linha de visão**: o SkyMP não dá LOS no servidor; a proximidade usa mesma célula/mundo + 3 m.
* **Poção criada por alquimia** (FormID dinâmico `FF…`): o servidor não consegue ler o efeito. Use a poção pronta ou cadastre a sua em `cureItems`.
