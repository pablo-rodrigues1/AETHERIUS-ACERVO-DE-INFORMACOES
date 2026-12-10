---
titulo: Guia do dev — Sistema de Doenças no SkyMP
tipo: processo
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-10
tags: [doencas, skymp, instalacao]
relacionados: [README.md, instalacao.md]
---

# Guia do dev — Sistema de Doenças no SkyMP

Este pacote é **só o sistema de doenças** do Aetherius RP. Não traz território, rituais nem o ACS completo. Ele roda inteiro em JavaScript no servidor SkyMP (gamemode) e manda scripts pequenos para o cliente pelo próprio SkyMP. **Não precisa de ESP novo, de SKSE nem de Papyrus.**

> **Instalação passo a passo:** veja primeiro [`instalacao.md`](instalacao.md). Este guia explica como tudo funciona por dentro.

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
│     ├─ tests/                        ← node --test (não vai para produção, mas não atrapalha)
│     ├─ tools/
│     │  ├─ verificar-doencas.cjs      ← verificação completa das 3 doenças (relatório ✅/❌)
│     │  ├─ extrair-cicero.cjs         ← gera a risada do Cicero a partir do SEU Skyrim (ver INSTALACAO)
│     │  ├─ scan-plugins.cjs           ← lista poções de cura reais da load order
│     │  ├─ scan-idles.cjs / scan-visual.cjs ← animações de humano e efeitos de insetos/doença
│     │  └─ extract-ids.cjs            ← leitor simples do Skyrim.esm
│     └─ docs/
│        ├─ INSTALACAO.md              ← passo a passo para o dev
│        └─ GUIA-DEV.md                ← este arquivo
└─ world/
   └─ aetherius-doencas/state.json     ← criado sozinho (só guarda os bonecos de teste)
```

**No servidor oficial, apague `config/teste-privado.json`** (ou deixe `"enabled": false`). Sem ele, ninguém é infectado de graça, nenhum item é entregue e nenhum boneco é criado.

## 2. Ligar no `gamemode.js`

Adicione **depois** do sistema de Morte (`skymp-aetheriu-death`), porque a doença encadeia o gancho de golpe dele (`onSkyDeathHit`) sem substituir:

```js
install('Doenças',()=>require(path.resolve('systems/aetherius-doencas/bootstrap.cjs')).install(mp,{serverRoot:process.cwd()}));
```

Se o seu `gamemode.js` usa caminhos absolutos nas outras linhas `install(...)`, use o mesmo estilo:

```js
install('Doenças',()=>require("C:\\CAMINHO\\DO\\SEU\\server\\systems\\aetherius-doencas\\bootstrap.cjs").install(mp,{serverRoot:process.cwd()}));
```

Reinicie o servidor. No log deve aparecer:

```
[Doenças] instalado: 3 doença(s), direto 50%, jogador 30%, tosse a cada 3 min.
```

O módulo aguenta recarregar o gamemode: remove o ciclo e os ganchos antigos antes de instalar de novo.

> ⚠️ **Nunca salve o `gamemode.js` com o servidor ligado.** O SkyMP vigia esse arquivo e, ao salvar, recarrega o gamemode inteiro na hora (hot reload). Vários sistemas antigos do Aetherius (Social, Roubo, Casas, Guildas, Transformação) não aguentam esse recarregamento e param de funcionar até um reinício. Sempre: **pare o servidor → edite → ligue de novo**. Arquivos dentro de `systems/aetherius-doencas/` podem ser trocados com o servidor ligado; eles só valem no próximo reinício.

## 3. Como funciona

### As 3 doenças

| Doença (id) | Quem transmite direto | Sintoma (a cada 3 min) | Efeito próprio |
| --- | --- | --- | --- |
| **Peste do Sangue** (`peste_do_sangue`) | Vampiros: NPC com keyword `Vampire`, raça `DLC1VampireBeastRace` (Lorde Vampiro), jogador `JogadorVampiro` / `JogadorLordeVampiro` | **Tosse** (`IdleUncontrollableCough` + tosse gravada) | Regeneração de **Vida** 50% mais lenta |
| **Agonia Pestilenta** (`agonia_pestilenta`) | Lobisomens: raça `WerewolfBeastRace` ou `DLC2WerebearBeastRace`, jogador `JogadorLobisomem` | **Coceira/pulgas**: animação `IdleWarmArms` (braços cruzados esfregando, Skyrim.esm 019793) + **enxame de insetos** em volta do corpo por 6 s (ARTO `FXSprigganSwarmObject` 09AA42) + som de coçar. Volta ao normal com `IdleForceDefaultState` aos 8 s | Regeneração de **Vigor** 50% mais lenta |
| **Praga Louca** (`praga_louca`) | Bruxas: raça `HagravenRace` (Corvo-Bruxa), jogador `JogadorBruxa` | **Risada do Cicero** (4 trechos sorteados, homem e mulher) com `IdleLaugh`, que todos ouvem. O próprio doente ainda ouve **risadas sinistras** (`riso-sinistro-*`) em volta da cabeça (só ele) | Regeneração de **Magia** 50% mais lenta |

* As três têm os mesmos estágios, perda de Vida/Magia/Vigor máximos, contágio e cura. A regeneração lenta (`diseases.<id>.regen`, 0.5 = metade) só vale depois da incubação; é aplicada nos valores `HealRateMult` / `StaminaRateMult` / `MagickaRateMult` do jogo e some na cura.
* Quem pega de outro jogador pega a **mesma** doença dele.
* Quem já estava com a doença antiga `aetherius_corruption` continua doente, agora com a **Peste do Sangue** (`renamed` no config).

### Estágios (contam só tempo **online e vivo**)

Degraus fixos de perda (`diseases.<id>.steps`, pedido do dono em 2026-12-10):

| Estágio | Quando | Vida/Magia/Vigor máximos | Outros efeitos |
| --- | --- | --- | --- |
| Incubando | 0 a 10 min | 100% | Nada visível. Não transmite e não tem sintoma |
| Infectado | 10 min | **80%** | Sintoma a cada 3 min, regeneração da doença −50%, transmite 30% |
| Grave | 25 min | **60%** | Sintoma mais forte |
| Grave | 40 min | **40%** | |
| Crítico | **1 h** | **20%** | Transmite **50%** (`contagion.critical`) |

* **Poções comuns** (Vida, Magia, Vigor) continuam funcionando: enchem a barra, mas **só até o máximo reduzido**. O máximo só volta a 100% com a **cura certa** da doença.

* **Offline**: o relógio para. Ao relogar, a doença volta de onde parou.
* **Caído/fantasma** (sistema de Morte): o relógio também para. **Morrer não cura e não tira a perda de status.** Se o jogo zerar os modificadores ao renascer, o cliente percebe (os três máximos voltam de uma vez exatamente o que a doença tinha tirado) e aplica a perda de novo.
* A doença **nunca causa dano direto** e nunca mata sozinha. A perda de status cura antes o mesmo valor que tira, então um ferido não morre quando o máximo cai.

### Contágio (foco: jogador → jogador no SkyMP)

* **Máscara:** quem estiver usando qualquer máscara (o saudável ou o doente) tem o contágio reduzido para **10%**, inclusive de sobrenatural e de golpe. Vale qualquer armadura cujo EditorID ou nome tenha "mask", "máscara", "bandana", "balaclava" etc. (`masks.namePattern`). Rode `tools/scan-mascaras.cjs` na pasta `server` para ver a lista das máscaras do seu load order e as peças de rosto (slot 44) que talvez precisem entrar em `masks.includeIds`.

A chance é sorteada **uma vez, no primeiro contato**: no momento em que um jogador saudável chega a até **10 m** (`contagion.radiusMeters`) da fonte. Quem continua perto não é sorteado de novo; afastar e voltar conta como contato novo (no máximo 1 sorteio a cada 10 min pelo mesmo par, `pairCooldownMs`, e 60 s por vítima, `targetCooldownMs`). Golpe também sorteia (60 s por vítima, `hitCooldownMs`).

| Fonte | Chance | Doença que passa |
| --- | --- | --- |
| **Jogador sobrenatural** (vampiro, lobisomem, bruxa) | **50%** (`contagion.directChance`) | A da maldição dele: vampiro → Peste do Sangue, lobisomem → Agonia Pestilenta, bruxa → Praga Louca |
| **Jogador doente** (Infectado/Grave) | **30%** (`contagion.playerChance`), até 10 m | A mesma doença dele |
| **Sobrenatural doente** | 50% da maldição e, se falhar, 30% (50% crítico) da que carrega (`contagion.sickSupernatural`) | Uma só: a primeira que pegar |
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

* **Uma cura para cada doença** (decisão do dono, 2026-12-09). Só ela cura; as outras não:

| Doença | Cura | FormID | Plugin |
| --- | --- | --- | --- |
| Peste do Sangue | Poção de Curar Doença | `0AE723` | Skyrim.esm (vendida em todo alquimista) |
| Agonia Pestilenta | Goodberry | `2844D3` | Triumvirate - Mage Archetypes.esp |
| Praga Louca | Medicina de Sathare | `06B758` | Amol Village.esp |

* São as **únicas 3 ALCH com efeito Curar Doença** nos 132 plugins do Aetherius (conferido com `tools/scan-plugins.cjs`). Goodberry e Medicina de Sathare **não têm venda nem loot**: a staff precisa colocá-las em mercadores/baús. Se um desses plugins não estiver no load order, o módulo avisa no log (`poção de cura de X ignorada`) e continua funcionando.
* Configurado em `diseases.<id>.cureItems` (`"hexId:Plugin.esp"` ou `{ "id", "name" }`) com `"acceptCureDiseaseEffect": false`. Com `true`, qualquer poção de Curar Doença também curaria.
* Depois de curar: **2 dias (48 h, tempo real) de imunidade** (`cure.immunityMs`), status volta ao normal. Passado esse prazo, contato com doente volta a sortear normalmente.
* Segurança: o cliente só avisa "bebi a poção X". O servidor confere se a poção existe no inventário do personagem e se ela cura essa doença. Se o SkyMP já debitou a poção, aceita; se não, o servidor debita uma.

### Sintoma: tosse, coceira ou riso (a cada 3 min)

* O servidor conta 3 minutos online de cada infectado (depois da incubação) e incrementa um contador na propriedade pública `aetheriusDisease`. O sintoma vem da doença (`diseases.<id>.symptom`: `cough`, `scratch` ou `laugh`), e cada sintoma tem animação e sons em `symptoms.<sintoma>`.
* **Todos os clientes que têm o infectado carregado** (vizinhos do SkyMP, inclusive o próprio) tocam:
  * **animação** vanilla `IdleUncontrollableCough` (Skyrim.esm `000D8736`), tocada com `PlayIdle` no ator; o esqueleto feminino usa a variante feminina. Masculino e feminino são configuráveis em separado (`symptoms.<sintoma>.male` / `female`; `idle` pode ser uma lista, e uma é sorteada);
  * **som gravado de verdade** em `assets/sons/`: tosses (2 masc., 2 fem.), risos (2 masc., 2 fem.) e coceira, sorteados a cada vez com variação leve de tom. O sexo vem do NPC base do personagem;
  * as gravações vão para o cliente **uma vez**, divididas em partes de ~90 KB nas propriedades `aetheriusDiseaseSnd0..N` (visíveis só ao dono). Cada parte guarda o seu pedaço em `sp.storage`; quando todas chegam, o cliente monta o banco. Os scripts do dono e dos vizinhos não carregam áudio.
  * **Áudio travado no início da sessão:** o Chromium do SkyrimPlatform (CEF 108) segue a política de autoplay do Chrome e não tem a opção que a desliga. O áudio do navegador só começa depois que o jogador interage com a interface (abre o chat e digita, ou clica num menu da UI). Até lá, o cliente não agenda nenhum som, para que as tosses perdidas não toquem todas juntas depois. Para conferir: `http://localhost:9000/json` no PC do jogador abre o DevTools remoto do jogo; `window.__aetheriusCoughAudio.state` deve ser `running`.
  * **Direção:** o som de outro jogador é posicionado em relação ao ouvinte com HRTF. Em 3ª pessoa a orientação vem da câmera (via `sp.worldPointToScreenPoint`), não da frente do corpo; em 1ª pessoa, ou se a projeção falhar, usa `getAngleZ`. Frente/atrás só se percebe bem com fone.
  * **Limite do SkyMP:** cada script `updateOwner`/`updateNeighbor` aceita no máximo 102400 caracteres. Se passar, `makeProperty` recusa e o módulo inteiro não instala (aconteceu em 2026-12-09 com o banco de sons inteiro num script só). `client.build` agora falha com mensagem clara e há teste cobrindo isso. Ao adicionar sons, rode `npm test`.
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
* Textos em `labels.notify`: um texto ou uma lista (cada item vira uma mensagem nativa, na ordem). `{doenca}` vira o nome da doença, `{sintoma}` o texto de `labels.symptom`, e `{recuperacao}` o atributo cuja regeneração a doença reduz (`labels.recovery`: Vida, Magia ou Vigor). Pedido do dono: a 1ª mensagem é sempre "Você está doente, seus atributos e sua recuperação de {recuperacao} foram reduzidos."

### Persistência

* `aetheriusDiseasePrivate` (só servidor): doença, tempo acumulado, fonte, imunidade.
* `aetheriusDisease` (dono + vizinhos): nome, estágio, multiplicador, contador de tosse e contador de aviso.
* As duas são propriedades do SkyMP salvas no personagem (changeForms), como `skyDeath`. Sobrevivem a logout, morte e reinício. Gravação a cada mudança de estágio e a cada 30 s.

## 4. Configuração (`config/doencas.json`)

| Campo | Padrão | Para que serve |
| --- | --- | --- |
| `contagion.directChance` | 0.5 | Chance do golpe de vampiro/lobisomem |
| `contagion.playerChance` | 0.3 | Chance entre jogadores |
| `contagion.sickSupernatural` | both | Sobrenatural que também está doente: `both` sorteia a doença da maldição e, se não pegar, a que ele carrega; `curse` só a da maldição; `carried` só a que carrega (proposta 2026-12-09, aguardando decisão do dono) |
| `contagion.radiusMeters` / `unitsPerMeter` | 10 / 70 | Distância da proximidade (1 m ≈ 70 unidades do Skyrim) |
| `contagion.exposureMs` | 0 | 0 = sorteia no primeiro contato |
| `diseases.*.incubationMs` | 10 min | Incubação |
| `diseases.*.steps` | 10 min 80%, 25 min 60%, 40 min 40%, 1 h 20% | Degraus de perda de status (`[[aPartirDeMs, multiplicador], …]`). Sem `steps`, vale o modelo antigo `remainingMultiplier`/`minMultiplier` |
| `diseases.*.severeMs` / `criticalMs` | 25 min / 1 h | Quando começam o Grave e o Crítico |
| `diseases.*.criticalMultiplier` | 0.2 | Status no Crítico (20% dos máximos) |
| `contagion.critical` | 50% / 10 m | Chance e raio de quem está no Crítico |
| `diseases.*.carriers` | vampiro/lobisomem | Quem transmite no golpe |
| `cure.immunityMs` | 48 h (172800000) | Imunidade após curar, em tempo real |
| `masks` | 10%, `who: both` | Qualquer máscara vestida baixa o contágio para 10% (`chance`). `who`: `both` (máscara no saudável **ou** no doente), `target` (só no saudável) ou `source` (só no doente). Máscara = armadura cujo EditorID ou nome bate com `namePattern`; `includeIds`/`excludeIds` (`"61C8B:Skyrim.esm"`) ajustam. Liste as do seu load order com `tools/scan-mascaras.cjs` |
| `cough.intervalMs` | 180000 | Tosse a cada 3 min |
| `cough.volume` | 0.3 | Volume geral da tosse (0 a 1). Baixado de 0.45 a pedido do dono em 2026-12-09 |
| `cough.stages` | 0.6 / 0.85 / 1.0 | Intensidade por estágio e pigarro antes (Grave/Crítico) |
| `cough.fadeInMs` / `fadeOutMs` | 120 / 450 | Entrada e saída suaves do som |
| `cough.hearingUnits` | 3500 | Até onde a tosse é ouvida (≈ 50 m) |
| `symptoms.<sintoma>.files` | listas | Arquivos de `assets/sons/` sorteados (masc./fem.) |
| `symptoms.<sintoma>.fallbackFiles` | riso-coringa-* | Reserva livre quando os arquivos principais não estão na pasta (ex.: Cicero não gerado) |
| `symptoms.<sintoma>.<sexo>.animation` / `art` / `shader` / `effectMs` / `stopAfterMs` | ver config | Evento de animação, efeito visual (ArtObject ou EffectShader) no corpo, duração e volta ao normal |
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

São 61 testes automáticos, mais `node tools/verificar-doencas.cjs` (87 verificações das 3 doenças com a config real). Os testes cobrem: primeiro contato a 10 m, jogador lobisomem/vampiro/bruxa contaminando jogador comum, as 3 doenças por fonte (vampiro/lobisomem/bruxa), regeneração lenta e cura, risos com alucinação, coceira, 50%/30%, distância, incubação, tosse a cada 3 min, direção do som (direita/esquerda), própria tosse fora da cabeça, aviso a cada 5 min, crítico (1 h, 20%, 50% a 10 m), morte pausando o relógio sem tirar a doença, renascer sem perder a perda de status, máscara baixando o contágio para 10%, imunidade de 2 dias, logout, poção certa/errada, perda de status sem matar ferido, seed do privado e reload do gamemode.

### No jogo (privado)

Com `config/teste-privado.json` ativo, ao entrar o **perfil 1**:

1. já começa **Infectado** com a doença de `infect.diseaseId` (aviso nativo no canto superior esquerdo, repetido a cada 5 min);
2. recebe as **poções de cura** no inventário;
3. ganha **bonecos de teste** em volta (cópia do NPC base do jogador), cada um com uma doença, e um saudável. Chegar a até 10 m de um doente sorteia 30% uma vez por contato. No privado os cooldowns caem para 60 s/30 s para testar mais rápido;
4. em até 3 min você e quem estiver perto veem e ouvem o **sintoma** (tosse, braços cruzados com insetos, risada), vindo da direção do personagem;
5. beba a **cura certa** da sua doença: aparece o aviso de cura e o status volta. A cura das outras doenças não faz nada.

O seed roda uma vez por personagem (`version`). Para repetir, aumente `version`. O seed atual (v3) cria 4 bonecos: um com cada doença e um saudável.

#### Comando ao vivo (só com o seed ligado)

Grave `config/comando-teste.json` com o servidor ligado. Em ~2 s o módulo aplica e renomeia para `comando-teste.aplicado.json` com o resultado:

```jsonc
{ "profileId": 1, "infect": "praga_louca" }                 // troca a doença do jogador
{ "profileId": 1, "cure": true }                            // cura
{ "profileId": 1, "spawn": { "distanceUnits": 150, "angleDeg": 90 } }   // boneco saudável ao lado
{ "near": "ff000131", "spawn": [{ "distanceUnits": 140 }] } // boneco perto de outro boneco, sem jogador online
{ "profileId": 1, "anim": "IdleWipeBrow", "art": { "id": "0x09AA42", "file": "Skyrim.esm" }, "seconds": 6 }  // testar animação/efeito
{ "profileId": 1, "symptomNow": true }                      // sintoma agora
```

Um objeto por arquivo. **No servidor oficial o seed fica desligado e esse comando não existe.**

## 7. Limites conhecidos

* **Coceira de NPC não serve para jogador**: `idle_A_scratch_back` e `idle_A_swat_flies` ficam sob `NPCIdleRoot` (14 condições de IA) e não tocam em jogador, nem pelo evento. Por isso a Agonia usa `IdleWarmArms` + insetos.
* **Risada do Cicero**: é áudio da Bethesda, então não vai no zip nem no Acervo. Cada servidor gera a sua com `tools/extrair-cicero.cjs` (precisa do ffmpeg). Sem ela, toca a reserva livre `riso-coringa-*`.
* **Som**: os masters do Skyrim **não têm som de tosse humano** (conferido com `tools/extract-ids.cjs`), por isso usamos gravações livres tocadas no navegador do SkyMP. A direção usa o ângulo do personagem de quem ouve; em 3ª pessoa com a câmera girada sem andar, o lado pode ficar levemente diferente do que se vê. Para trocar uma tosse, ponha outro `.ogg` em `assets/sons/` e liste em `cough.files`.
* **Créditos dos sons**: ver `assets/sons/CREDITOS.md` (domínio público e CC0, crédito não obrigatório).
* **Animação feminina diferente**: o idle vanilla é o mesmo evento para os dois sexos. Para uma animação própria, instale um `.hkx` por OAR com condição *IsFemale* ou aponte `cough.female.idle` para outro IDLE.
* **Linha de visão**: o SkyMP não dá LOS no servidor; a proximidade usa mesma célula/mundo + 10 m.
* **Poção criada por alquimia** (FormID dinâmico `FF…`): o servidor não consegue ler o efeito. Use a poção pronta ou cadastre a sua em `cureItems`.
