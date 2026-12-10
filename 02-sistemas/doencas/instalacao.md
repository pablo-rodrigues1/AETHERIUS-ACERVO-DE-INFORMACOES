---
titulo: Instalação do Sistema de Doenças no SkyMP (passo a passo)
tipo: processo
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-10
tags: [doencas, skymp, instalacao, dev]
relacionados: [README.md, guia-dev.md]
---

# Instalação no servidor SkyMP: passo a passo para o dev

Sistema de Doenças do Aetherius RP: **Peste do Sangue**, **Agonia Pestilenta** e **Praga Louca**.
Testado no servidor privado do Aetherius em 2026-12-10: 61 testes automáticos e 87 verificações das 3 doenças passaram.

Tempo estimado: 15 minutos, mais 5 minutos se for gerar a risada do Cicero.

---

## 0. O que você precisa

| Item | Obrigatório? | Para quê |
| --- | --- | --- |
| Servidor SkyMP com `gamemode.js` (skymp5-server) | Sim | O módulo é instalado pelo gamemode |
| `node.exe` da pasta `server` (Node 18 ou mais novo) | Sim | Rodar os testes e as ferramentas |
| `Skyrim.esm` no load order | Sim | Animações, efeito de insetos e a cura da Peste do Sangue |
| `Triumvirate - Mage Archetypes.esp` | Recomendado | Goodberry, a cura da Agonia Pestilenta |
| `Amol Village.esp` | Recomendado | Medicina de Sathare, a cura da Praga Louca |
| `ffmpeg` no PATH | Opcional | Gerar a risada do Cicero (passo 6) |
| Sistema de Morte (`skymp-aetheriu-death`) | Opcional | Se existir, a doença pausa quando o personagem está caído |
| Sistema Sobrenatural com a ponte `mp.__aetheriusSupernatural` | Opcional | Reconhecer jogador **bruxa** (passo 5) |

**Não precisa** de ESP novo, SKSE, Papyrus nem instalar nada no cliente. Tudo vai para os jogadores pelo próprio SkyMP.

Os plugins das curas precisam estar no load order **do servidor e dos jogadores**, como qualquer outro plugin do Aetherius.

---

## 1. Pare o servidor

> ⚠️ **Nunca salve o `gamemode.js` com o servidor ligado.** O SkyMP recarrega o gamemode ao salvar (hot reload), e os sistemas antigos do Aetherius (Social, Roubo, Casas, Guildas, Transformação) param até um reinício completo.

Feche o servidor antes do passo 3.

## 2. Copie a pasta

Descompacte o zip e copie a pasta `aetherius-doencas` para dentro de `server/systems/`:

```
server/
├─ gamemode.js
└─ systems/
   └─ aetherius-doencas/
      ├─ bootstrap.cjs
      ├─ config/doencas.json
      ├─ config/teste-privado.json      ← já vem com "enabled": false
      ├─ src/ … assets/sons/ … tools/ … tests/ … docs/
```

**Servidor oficial:** confira se `config/teste-privado.json` está com `"enabled": false`, ou apague o arquivo. Ligado, ele infecta o perfil 1, entrega poções e cria bonecos de teste.

## 3. Ligue no `gamemode.js`

Abra o `gamemode.js` com o servidor desligado. Coloque a linha abaixo **depois** da instalação do sistema de Morte, se ele existir, e no mesmo padrão `install('Nome', () => …)` dos outros módulos:

```js
install('Doenças', () => require(path.resolve('systems/aetherius-doencas/bootstrap.cjs')).install(mp, { serverRoot: process.cwd() }));
```

Se o seu `gamemode.js` não tem a função `install(...)`, use direto:

```js
require(require('path').resolve('systems/aetherius-doencas/bootstrap.cjs')).install(mp, { serverRoot: process.cwd() });
```

Salve o arquivo.

## 4. Rode os testes (antes de ligar)

Na pasta `server`:

```powershell
.\node.exe --test systems\aetherius-doencas\tests\client.test.cjs systems\aetherius-doencas\tests\engine.test.cjs systems\aetherius-doencas\tests\server.test.cjs
.\node.exe systems\aetherius-doencas\tools\verificar-doencas.cjs
```

O esperado é `# fail 0` e `Tudo certo: 87 verificações passaram`. No Windows, liste os 3 arquivos de teste como acima, porque o Node 22 não expande `*.test.cjs`.

## 5. (Opcional) Ponte com o Sobrenatural, para reconhecer bruxas

Vampiro e lobisomem já são reconhecidos pela raça e pelo SkyTransform. **Jogador bruxa** só é reconhecido se o sistema Sobrenatural expuser a keyword do personagem. No `supernatural-service.js`, depois de carregar o registro:

```js
// Ponte de leitura para o sistema de Doenças (só servidor; a keyword nunca vai ao cliente).
mp.__aetheriusSupernatural = mp.__aetheriusSupernatural || {};
mp.__aetheriusSupernatural.keywordOf = actorId => {
  const characterId = commands.getActiveCharacterData(actorId)?.id;
  const entry = characterId != null ? registry.get(characterId) : null;
  if (!entry) return null;
  return entry.lord ? 'JogadorLordeVampiro' : entry.keyword;   // JogadorVampiro | JogadorLobisomem | JogadorBruxa
};
```

Ajuste `registry.get` e `entry.lord` aos nomes reais do serviço. Detalhes estão no `GUIA-DEV.md`, seção "Ligar com o Sobrenatural".

## 6. (Opcional) Gere a risada do Cicero

A risada da **Praga Louca** que os jogadores ouvem é a do Cicero, em 4 trechos escolhidos pelo dono. Por ser áudio da Bethesda, **ela não vem no zip**. Cada servidor gera a sua a partir do próprio Skyrim. Sem esse passo, o jogo toca uma risada livre de reserva (`riso-coringa-*`) e funciona normalmente.

1. Instale o ffmpeg (https://ffmpeg.org/download.html) e deixe `ffmpeg.exe` no PATH, ou aponte a variável `FFMPEG` para ele.
2. Confira se `server/data` (o `dataDir` do `server-settings.json`) tem `Skyrim - Voices_en0.bsa` e `Skyrim.esm`.
3. Na pasta `server`:

   ```powershell
   .\node.exe systems\aetherius-doencas\tools\extrair-cicero.cjs
   ```

4. O esperado é ver `riso-cicero-1.ogg: ok` até `riso-cicero-4.ogg: ok`, e os 4 arquivos em `assets/sons/`.

Os trechos usados estão em `assets/sons/CREDITOS.md`.

## 7. Ligue o servidor e confira o log

No log de inicialização (`logs/boot-stdout.log` ou o console), deve aparecer:

```
[Doenças] instalado: 3 doença(s), direto 50%, jogador 30%, tosse a cada 3 min.
```

Se aparecer `INSTALL Doenças Error` ou `script … tem … caracteres (limite do SkyMP: 102400)`, algum script passou do limite do SkyMP. Isso acontece se alguém colocar som demais ou muito grande em `assets/sons`. Rode os testes do passo 4: eles apontam o problema.

`poção de cura de praga_louca ignorada (…)` quer dizer que o plugin daquela cura não está no load order. O sistema continua funcionando, mas essa doença fica sem cura até o plugin entrar.

## 8. Coloque as curas no mundo (staff)

| Doença | Cura | Onde já existe |
| --- | --- | --- |
| Peste do Sangue | Poção de Curar Doença (`0AE723`, Skyrim.esm) | Alquimistas e loot do jogo base |
| Agonia Pestilenta | Goodberry (`2844D3`, Triumvirate - Mage Archetypes.esp) | **Em lugar nenhum**: coloque em mercador ou baú |
| Praga Louca | Medicina de Sathare (`06B758`, Amol Village.esp) | **Em lugar nenhum**: coloque em mercador ou baú |

Para dar a cura no teste, no console do jogo: `help goodberry` (mostra o FormID com o índice do load order) e depois `player.additem <FormID> 1`.

## 9. Teste rápido em jogo

Faça num servidor de testes, com `config/teste-privado.json` em `"enabled": true` e o `profileId` do seu personagem. Ao entrar:

1. você fica doente e recebe as 3 curas;
2. aparecem 4 bonecos em volta: tosse, risada, braços cruzados com insetos, e um saudável;
3. **digite qualquer coisa no chat uma vez**, porque o navegador do jogo só libera áudio depois de uma interação;
4. espere até 3 minutos e veja e ouça os sintomas dos bonecos, vindos da direção certa;
5. o aviso nativo aparece no canto superior: "Você está doente, seus atributos e sua recuperação de … foram reduzidos.";
6. beba a cura **errada**: nada acontece. Beba a **certa**: cura, e o status volta a 100%.

Para trocar de doença, curar ou criar boneco sem reiniciar, use `config/comando-teste.json`. Veja `GUIA-DEV.md`, seção "Comando ao vivo". Depois, desligue o seed de novo.

## 10. Checklist de aceitação

- [ ] Log mostra `[Doenças] instalado: 3 doença(s)` e nenhum erro de Doenças
- [ ] `teste-privado.json` desligado no oficial
- [ ] Testes do passo 4 sem falhas
- [ ] Goodberry e Medicina de Sathare disponíveis no mundo
- [ ] (Opcional) ponte do Sobrenatural instalada; jogador bruxa transmite Praga Louca
- [ ] (Opcional) `riso-cicero-1..4.ogg` gerados
- [ ] `tools/scan-mascaras.cjs` rodado: as máscaras do servidor aparecem na lista (ajuste `masks.includeIds` se faltar alguma)

## 11. Regras do jogo (resumo para a staff)

- **Contágio:** sorteio único no primeiro contato a até 10 m. Jogador vampiro, lobisomem ou bruxa passa a doença dele com 50%. Jogador doente passa a dele com 30%, ou 50% no Crítico. Na incubação (10 min) ninguém transmite.
- **Perda de status:** os máximos de Vida, Magia e Vigor caem para 80% aos 10 min, 60% aos 25 min, 40% aos 40 min e 20% com 1 h (Crítico). Poções comuns enchem a barra só até esse teto. A regeneração do atributo da doença cai pela metade.
- **Tempo:** conta só online e vivo. Sair do jogo ou ficar caído pausa. Morrer não cura nem devolve o status perdido.
- **Máscara:** qualquer máscara, no saudável ou no doente, baixa o contágio para 10%.
- **Cura:** só a cura da própria doença. Dá 2 dias de imunidade; depois disso, quem chegar perto de um doente pode pegar de novo.
- **Sintomas a cada 3 min**, vistos e ouvidos por quem está perto: tosse (Peste), braços cruzados com insetos (Agonia), risada do Cicero (Praga). Na Praga, o doente ainda ouve risadas sinistras na cabeça.

## 12. Desinstalar

Pare o servidor, tire a linha do `gamemode.js` e apague a pasta. As propriedades `aetheriusDisease`/`aetheriusDiseasePrivate` que ficam salvas nos personagens não fazem nada sem o módulo.
