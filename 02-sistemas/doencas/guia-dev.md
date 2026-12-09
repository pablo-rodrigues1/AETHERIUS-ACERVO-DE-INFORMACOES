---
titulo: Guia do dev — Sistema de Doenças no SkyMP
tipo: processo
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-09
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
│     │  ├─ client.js                  ← scripts do cliente: perda de status, aviso, tosse, poção
│     │  └─ sounds.js                  ← carrega os sons gravados de assets/sons
│     ├─ assets/sons/                  ← tosses, risos e coceira prontos (.ogg) + CREDITOS.md
│     ├─ assets-src/                   ← gravações originais (só referência, pode apagar no servidor)
│     ├─ tests/                        ← node --test (não vai para produção, mas não atrapalha)
│     ├─ tools/extract-ids.cjs         ← lê o Skyrim.esm e lista IDs de poções/animações
│     └─ docs/GUIA-DEV.md              ← este arquivo
└─ world/
   └─ aetherius-doencas/state.json     ← criado sozinho (só guarda os bonecos de teste)
```

**No servidor oficial, apague `config/teste-privado.json`** (ou deixe `"enabled": false`). Sem ele, ninguém é infectado de graça, nenhum item é entregue e nenhum boneco é criado.

## 2. Ligar no `gamemode.js`

Adicione **depois** do sistema de Morte (`skymp-aetheriu-death`), porque a doença encadeia o gancho de golpe dele (`onSkyDeathHit`) sem substituir:

```js
install('Doenças',()=>require(path.resolve('systems/aetherius-doencas/bootstrap.cjs')).install(mp,{serverRoot:process.cwd()}));
```

No privado do Aetherius a linha usa o caminho absoluto, igual às outras:

```js
install('Doenças',()=>require("<pasta do servidor>\\systems\\aetherius-doencas\\bootstrap.cjs").install(mp,{serverRoot:process.cwd()}));
```

Reinicie o servidor. No log deve aparecer:

```
[Doenças] instalado: 1 doença(s), direto 50%, jogador 30%, tosse a cada 3 min.
```

O módulo aguenta recarregar o gamemode: remove o ciclo e os ganchos antigos antes de instalar de novo.

> ⚠️ **Nunca salve o `gamemode.js` com o servidor ligado.** O SkyMP vigia esse arquivo e, ao salvar, recarrega o gamemode inteiro na hora (hot reload). Vários sistemas antigos do Aetherius (Social, Roubo, Casas, Guildas, Transformação) não aguentam esse recarregamento e param de funcionar até um reinício. Sempre: **pare o servidor → edite → ligue de novo**. Arquivos dentro de `systems/aetherius-doencas/` podem ser trocados com o servidor ligado; eles só valem no próximo reinício.

## 3. Como funciona

### As 3 doenças

| Doença (id) | Quem transmite direto | Sintoma (a cada 3 min) | Efeito próprio |
| --- | --- | --- | --- |
| **Peste do Sangue** (`peste_do_sangue`) | Vampiros: NPC com keyword `Vampire`, raça `DLC1VampireBeastRace` (Lorde Vampiro), jogador `JogadorVampiro` / `JogadorLordeVampiro` | **Tosse** (`IdleUncontrollableCough` + tosse gravada) | Regeneração de **Vida** 50% mais lenta |
| **Agonia Pestilenta** (`agonia_pestilenta`) | Lobisomens: raça `WerewolfBeastRace` ou `DLC2WerebearBeastRace`, jogador `JogadorLobisomem` | **Coceira** (sorteia `IdleScratching` 000F5BB8, `IdleScratch` 000A67E2 ou `idle_A_scratch_back` 000515A0 + som de coçar) | Regeneração de **Vigor** 50% mais lenta |
| **Praga Louca** (`praga_louca`) | Bruxas: raça `HagravenRace` (Corvo-Bruxa), jogador `JogadorBruxa` | **Risos macabros** (`IdleLaugh` 00075C5F ou `IdleCiceroAgitated` 00103655 + risada gravada). O próprio doente ainda ouve **ecos alucinados** do riso vindos de direções aleatórias ao redor (só ele) | Regeneração de **Magia** 50% mais lenta |

* As três têm os mesmos estágios, perda de Vida/Magia/Vigor máximos, contágio e cura. A regeneração lenta (`diseases.<id>.regen`, 0.5 = metade) só vale depois da incubação; é aplicada nos valores `HealRateMult` / `StaminaRateMult` / `MagickaRateMult` do jogo e some na cura.
* Quem pega de outro jogador pega a **mesma** doença dele.
* Quem já estava com a doença antiga `aetherius_corruption` continua doente, agora com a **Peste do Sangue** (`renamed` no config).

### Estágios (contam só tempo **online e vivo**)

| Estágio | Quando | Efeito |
| --- | --- | --- |
| Incubando | 0 a 10 min | Nada visível. Não transmite e não tosse. |
| Infectado | 10 a 25 min | −25% dos máximos de Vida/Magia/Vigor. Tosse. Transmite. |
| (a cada 5 min) | | Mais −25% sobre o que sobrou (0,75 → 0,56 → 0,42…) |
| Grave | 25 min a 1 h | Chega ao piso de **40%** dos máximos (`minMultiplier`) e para. Tosse mais forte |
| Crítico | **1 h+** (`criticalMs`) | Vida, Magia e Vigor máximos caem para **20%** (`criticalMultiplier`). Transmite **50% a até 10 m** (`contagion.critical`). Tosse no máximo |

* **Offline**: o relógio para. Ao relogar, a doença volta de onde parou.
* **Caído/fantasma** (sistema de Morte): o relógio também para. **Morrer não cura.**
* A doença **nunca causa dano direto** e nunca mata sozinha. A perda de status cura antes o mesmo valor que tira, então um ferido não morre quando o máximo cai.

### Contágio (foco: jogador → jogador no SkyMP)

A chance é sorteada **uma vez, no primeiro contato**: no momento em que um jogador saudável chega a até **10 m** (`contagion.radiusMeters`) da fonte. Quem continua perto não é sorteado de novo; afastar e voltar conta como contato novo (no máximo 1 sorteio a cada 10 min pelo mesmo par, `pairCooldownMs`, e 60 s por vítima, `targetCooldownMs`). Golpe também sorteia (60 s por vítima, `hitCooldownMs`).

| Fonte | Chance | Doença que passa |
| --- | --- | --- |
| **Jogador sobrenatural** (vampiro, lobisomem, bruxa) | **50%** (`contagion.directChance`) | A da maldição dele: vampiro → Peste do Sangue, lobisomem → Agonia Pestilenta, bruxa → Praga Louca |
| **Jogador doente** (Infectado/Grave) | **30%** (`contagion.playerChance`) | A mesma doença dele |
| **Jogador doente no Crítico** | **50%** (`contagion.critical.playerChance`) | A mesma doença dele |
| NPC vampiro/lobisomem/Corvo-Bruxa (só no golpe) | 50% | A da criatura |

Como o servidor sabe quem é jogador sobrenatural (`diseases.<id>.carriers`), nesta ordem:
1. **Ponte do Sobrenatural** (`mp.__aetheriusSupernatural.keywordOf(id)` → `JogadorVampiro`, `JogadorLordeVampiro`, `JogadorLobisomem`, `JogadorBruxa`) — quando o sistema Sobrenatural estiver instalado;
2. **Marca de outro sistema** (`carriers.playerFlags`): no privado, o SkyTransform grava `private.skyTransformAllowed = true` em quem é **lobisomem**;
3. **Raça atual do jogador** (`appearance.raceId`): raças de vampiro (`NordRaceVampire` etc.) têm a keyword `Vampire`; lobisomem transformado é `WerewolfBeastRace`; Lorde Vampiro é `DLC1VampireBeastRace`.

* **Bruxa** só é reconhecida pela ponte do Sobrenatural (o privado ainda não tem sistema de bruxas).

#### Ligar com o Sobrenatural no servidor oficial (dev)

Pelo Acervo (`02-sistemas/sobrenatural/decisoes.md` e `funcionamento.md`), a maldição de cada **personagem** fica no `supernatural-service.js`, no registro `data/aetherius-supernatural.json`, com a keyword `JogadorVampiro`, `JogadorLobisomem`, `JogadorBruxa` (e `JogadorLordeVampiro` na concessão de Lorde). A keyword é **só do servidor** e nunca vai ao cliente; a doença também só a lê no servidor.

No `supernatural-service.js`, depois de carregar o registro, exponha uma leitura (não muda nada no Sobrenatural):

```js
// Ponte de leitura para o sistema de Doenças (só servidor).
mp.__aetheriusSupernatural = mp.__aetheriusSupernatural || {};
mp.__aetheriusSupernatural.keywordOf = actorId => {
  const characterId = commands.getActiveCharacterData(actorId)?.id;   // mesma identidade que o serviço usa
  const entry = characterId != null ? registry.get(characterId) : null;    // registro carregado de data/aetherius-supernatural.json
  if (!entry) return null;
  return entry.lord ? 'JogadorLordeVampiro' : entry.keyword;             // JogadorVampiro | JogadorLobisomem | JogadorBruxa
};
```

Ajuste `registry.get` e `entry.lord` aos nomes reais do serviço. A doença chama `keywordOf` no máximo a cada 10 s por jogador (cache), então pode ser uma leitura simples em memória. Sem a ponte, vampiro e lobisomem ainda são reconhecidos pela raça/SkyTransform; bruxa não.
* Só transmite depois da incubação (jogador doente). Jogador sobrenatural transmite sempre.

### Cura

* Beber **qualquer poção cujo efeito seja Cure Disease** cura **todas** as doenças do pacote. A principal é a **Poção de Curar Doença** do Skyrim: `ALCH 000AE723` (editor id `CureDisease`, efeito `AlchCureDisease 000AE722`). Console: `player.additem 000AE723 5`.
* Para uma poção exclusiva por doença, ponha o FormID em `diseases.<id>.cureItems` (ex.: `["0x000AE723"]` ou `["800:AETHERIUS - SOBREVIVENCIA.esp"]`). Para aceitar **só** a poção exclusiva, use `"acceptCureDiseaseEffect": false`.
* Depois de curar: **30 min de imunidade** (`cure.immunityMs`), status volta ao normal.
* Segurança: o cliente só avisa "bebi a poção X". O servidor confere se a poção existe no inventário do personagem e se ela cura essa doença. Se o SkyMP já debitou a poção, aceita; se não, o servidor debita uma.

### Sintoma: tosse, coceira ou riso (a cada 3 min)

* O servidor conta 3 minutos online de cada infectado (depois da incubação) e incrementa um contador na propriedade pública `aetheriusDisease`. O sintoma vem da doença (`diseases.<id>.symptom`: `cough`, `scratch` ou `laugh`), e cada sintoma tem animação e sons em `symptoms.<sintoma>`.
* **Todos os clientes que têm o infectado carregado** (vizinhos do SkyMP, inclusive o próprio) tocam:
  * **animação** vanilla `IdleUncontrollableCough` (Skyrim.esm `000D8736`), tocada com `PlayIdle` no ator; o esqueleto feminino usa a variante feminina. Masculino e feminino são configuráveis em separado (`symptoms.<sintoma>.male` / `female`; `idle` pode ser uma lista, e uma é sorteada);
  * **som gravado de verdade** em `assets/sons/`: tosses (2 masc., 2 fem.), risos (2 masc., 2 fem.) e coceira, sorteados a cada vez com variação leve de tom. O sexo vem do NPC base do personagem;
  * as gravações vão para o cliente **uma vez**, divididas em partes de ~90 KB nas propriedades `aetheriusDiseaseSnd0..N` (visíveis só ao dono). Cada parte guarda o seu pedaço em `sp.storage`; quando todas chegam, o cliente monta o banco. Os scripts do dono e dos vizinhos não carregam áudio.
  * **Direção:** o som de outro jogador é posicionado em relação ao ouvinte com HRTF. Em 3ª pessoa a orientação vem da câmera (via `sp.worldPointToScreenPoint`), não da frente do corpo; em 1ª pessoa, ou se a projeção falhar, usa `getAngleZ`. Frente/atrás só se percebe bem com fone.
  * **Limite do SkyMP:** cada script `updateOwner`/`updateNeighbor` aceita no máximo 102400 caracteres. Se passar, `makeProperty` recusa e o módulo inteiro não instala. `client.build` falha com mensagem clara e há teste cobrindo isso. Ao adicionar sons, rode `npm test`.
* **Som ambiente com direção** (navegador do SkyMP, WebAudio):
  * a posição do infectado é convertida para o referencial de quem ouve (direita/esquerda, frente/trás, altura) e tocada com **HRTF**: quem está à sua direita tosse no ouvido direito, atrás soa atrás;
  * **distância**: volume cai com a distância, agudos são abafados (ar), até `hearingUnits` (≈ 50 m);
  * **ambiente**: reflexões curtas (7–23 ms) e eco gerado — de sala em interiores, aberto em exteriores. Isso "tira o som de dentro da cabeça";
  * **entrada e saída suaves** (`fadeInMs` / `fadeOutMs`) e **intensidade gradual**: em *Infectado* a tosse é mais contida (60% do volume), em *Grave* e *Crítico* fica mais forte e vem precedida de um pigarro baixo (`cough.stages`);
  * a **própria tosse** sai da boca (1ª pessoa) ou do corpo à frente da câmera (3ª pessoa), nunca do centro da cabeça;
  * o áudio só viaja para o navegador na 1ª vez de cada gravação; depois fica em cache.
* Se quiser usar um som de ESP no lugar (`symptoms.cough.male.sound = { "id": "0x800", "file": "Plugin.esp" }`), ele toca 3D no ator pelo motor do jogo. Sem gravações em `assets/sons`, cai numa tosse sintetizada.
* Quem entra no alcance depois não ouve uma tosse antiga.

### Aviso "estou doente" (nativo do Skyrim)

* Sem HUD fixo na tela. O aviso aparece **no canto superior esquerdo**, na notificação nativa do jogo (`Debug.Notification`), só para o próprio doente.
* Aparece quando os sintomas começam ou o estágio piora, e depois **uma vez a cada 5 minutos** (`notice.intervalMs`). Também avisa uma vez quando a poção cura e quando a imunidade acaba.
* Textos em `labels.notify` (`{doenca}` vira o nome da doença).

### Persistência

* `aetheriusDiseasePrivate` (só servidor): doença, tempo acumulado, fonte, imunidade.
* `aetheriusDisease` (dono + vizinhos): nome, estágio, multiplicador, contador de tosse e contador de aviso.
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
| `diseases.*.severeMs` / `criticalMs` | 25 min / 1 h | Quando começam o Grave e o Crítico |
| `diseases.*.criticalMultiplier` | 0.2 | Status no Crítico (20% dos máximos) |
| `contagion.critical` | 50% / 10 m | Chance e raio de quem está no Crítico |
| `diseases.*.carriers` | vampiro/lobisomem | Quem transmite no golpe |
| `cure.immunityMs` | 30 min | Imunidade após curar |
| `cough.intervalMs` | 180000 | Tosse a cada 3 min |
| `cough.volume` | 0.3 | Volume geral da tosse (0 a 1). Baixado de 0.45 a pedido do dono em 2026-12-09 |
| `cough.stages` | 0.6 / 0.85 / 1.0 | Intensidade por estágio e pigarro antes (Grave/Crítico) |
| `cough.fadeInMs` / `fadeOutMs` | 120 / 450 | Entrada e saída suaves do som |
| `cough.hearingUnits` | 3500 | Até onde a tosse é ouvida (≈ 50 m) |
| `symptoms.<sintoma>.files` | listas | Arquivos de `assets/sons/` sorteados (masc./fem.) |
| `symptoms.<sintoma>.volume` | coceira 0.55 | Volume extra do sintoma |
| `symptoms.laugh.hallucination` | 2 ecos, 2,5–7 m | Ecos alucinados que só o doente da Praga Louca ouve |
| `diseases.<id>.regen` | 0.5 | Regeneração que sobra (Vida/Vigor/Magia) |
| `diseases.<id>.symptom` | cough / scratch / laugh | Sintoma da doença |
| `notice.intervalMs` | 300000 | Aviso nativo "você está doente" a cada 5 min |

Para criar outra doença, copie um bloco de `diseases` com outro id (minúsculas e `_`), outros `carriers`, `regen` e `symptom`, e um texto em `labels.symptom.<id>`.

## 5. API para admin e outros módulos

Disponível no servidor como `mp.__aetheriusDiseases`:

```js
const d = mp.__aetheriusDiseases;
d.infect(actorId);                                  // incubando, doença padrão
d.infect(actorId, 'praga_louca', {type:'admin'}, 'INFECTED');    // ou peste_do_sangue / agonia_pestilenta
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

São 35 testes: primeiro contato a 10 m, jogador lobisomem/vampiro/bruxa contaminando jogador comum, as 3 doenças por fonte (vampiro/lobisomem/bruxa), regeneração lenta e cura, risos com alucinação, coceira, 50%/30%, distância, incubação, tosse a cada 3 min, direção do som (direita/esquerda), própria tosse fora da cabeça, aviso a cada 5 min, crítico (1 h, 20%, 50% a 10 m), morte pausando o relógio, logout, poção certa/errada, perda de status sem matar ferido, seed do privado e reload do gamemode.

### No jogo (privado)

Com `config/teste-privado.json` ativo, ao entrar o **perfil 1**:

1. já começa **Infectado** com a **Peste do Sangue** (aviso nativo no canto superior esquerdo, repetido a cada 5 min);
2. recebe as **poções de cura** no inventário;
3. ganha um **boneco vítima** na frente (cópia do NPC base do jogador). Fique a até 3 m dele por 15 s: a cada tentativa há 30% de chance de ele pegar a doença. No privado os cooldowns caem para 60 s/30 s para testar mais rápido;
4. em até 3 min você e quem estiver perto ouvem a **tosse**, vindo da direção do personagem que tossiu;
5. beba a poção: aparece o aviso de cura e o status volta.

O seed roda uma vez por personagem (`version`). Para repetir, aumente `version`. Para testar outra doença, troque `infect.diseaseId` para `agonia_pestilenta` ou `praga_louca` (e aumente `version`).

## 7. Limites conhecidos

* **Som**: os masters do Skyrim **não têm som de tosse humano** (conferido com `tools/extract-ids.cjs`), por isso usamos gravações livres tocadas no navegador do SkyMP. A direção usa o ângulo do personagem de quem ouve; em 3ª pessoa com a câmera girada sem andar, o lado pode ficar levemente diferente do que se vê. Para trocar uma tosse, ponha outro `.ogg` em `assets/sons/` e liste em `cough.files`.
* **Créditos dos sons**: ver `assets/sons/CREDITOS.md` (domínio público e CC0, crédito não obrigatório).
* **Animação feminina diferente**: o idle vanilla é o mesmo evento para os dois sexos. Para uma animação própria, instale um `.hkx` por OAR com condição *IsFemale* ou aponte `cough.female.idle` para outro IDLE.
* **Linha de visão**: o SkyMP não dá LOS no servidor; a proximidade usa mesma célula/mundo + 3 m.
* **Poção criada por alquimia** (FormID dinâmico `FF…`): o servidor não consegue ler o efeito. Use a poção pronta ou cadastre a sua em `cureItems`.
