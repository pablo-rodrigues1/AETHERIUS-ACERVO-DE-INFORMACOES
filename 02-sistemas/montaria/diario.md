---
titulo: Diário da Montaria sincronizada
tipo: historico
status: ativo
responsaveis: [kdu]
atualizado: 2026-12-01
tags: [diario]
relacionados: [README.md]
---

# Diário da Montaria sincronizada

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-01, fim da tarde (kdu / Claude Opus 5.5)
- **Mods baixados pelo kdu:** Simplest Horses (54225) e CBPC (21224).
- **Feito:**
  - os mods instalados no perfil de teste e no servidor local, com 5 .esp no load order (boot OK, 437 plugins);
  - CBPC instalado só com a DLL 1.6.1170 e as configs de sistema, sem as de corpo;
  - roteiro de teste para o Mercurius (`COMO-TESTAR.md`, 16 itens).
- **Achado:** a tecla do Simplest Horses abre o inventário do cavalo (`OpenInventory`) só no cliente, e o servidor recusa pôr ou tirar item. O item some na tela e volta ao reconectar.
- **Bloqueios:** nenhum. O teste em jogo fica com o Mercurius.

## 2026-12-01, tarde (kdu / Claude Opus 5.5)
- **Mods baixados pelo kdu e avaliados** (leitura dos .esp):
  - Witcher Horse Expansion: `Witcher Horses 2.0.esp` (ESL) com 62 cavalos novos na raça vanilla, 54 atores e 97 objetos no mundo (santuários), magias "Conjure".
  - HorsePower: DLL SKSE, comportamento do cavalo, patches para o Pandora, 2 .esp ESL, SPID por `ActorTypeHorse`.
  - IED CBPC Horse Gear: precisa do CBPC.
  - Simplest Horses: só o patch de CTD.
- **Feito:**
  - catálogo de 30 cavalos (`montaria/catalogo.js`);
  - `/cavalo lista`, `/cavalo comprar <nome>` (ouro pelo `transaction-service`, estorno se falhar, limite 3) e `/cavalo criar <nome>`.
- **Ambiente de teste:**
  - mods `CAVALOS - ...` no MO2, ligados só no perfil TESTE SERVIDOR LOCAL;
  - os 3 .esp no fim do `aetherius-loadorder.json` do servidor local;
  - backups em `C:\aeth\backup\*.pre-cavalos`.
- **Testes:**
  - JS 16/16;
  - boot do servidor local: os 30 cavalos resolvem, e Pesadelo, Unicórnio Celestial e Zebra são reconhecidos como cavalo.
- **Decisão:** a venda é pelo comando, e não pelos santuários do mod (Papyrus). Os preços são provisórios.
- **Bloqueios:**
  - HorsePower precisa do Pandora pelo MO2 (pessoa);
  - os preços dependem do Mercurius.

## 2026-12-01 (kdu / Claude Opus 5.5)
- **Pedido:** Mercurius (08:15): "arruma os cavalos primeiro". Quer os mods HorsePower, Witcher Horse Expansion, Simplest Horses (+ patch CTD) e IED CBPC Horse Gear; depois os barcos.
- **Causa:** foram encontradas três falhas juntas:
  - o cliente bloqueia a ativação de NPC;
  - o servidor ignora a ativação de NPC vivo;
  - o cavalo é movido pelo hoster, não por quem monta. O pedido normal de host tem uma trava de 2 s.
- **Feito:**
  - C++ `MountHosting` (`IsHorse`, `ForceHoster`) e as propriedades `aetheriusIsHorse`/`aetheriusHoster`;
  - `montaria-service.js` com os trechos de cliente (dono monta, vizinhos põem o boneco na sela);
  - `/cavalo criar [baseId]` para a staff.
- **Descoberta:** a HorseRace do Skyrim.esm não tem a keyword `ActorTypeHorse`, só Animal e Creature. O reconhecimento usa o EditorID da raça.
- **Testes:**
  - C++ 3/3 (13 verificações);
  - JS 11/11;
  - boot do servidor local com o addon novo: cavalo reconhecido, NPC humano não.
- **Achado à parte:** o olhar sincronizado gravava o z em `Variable10`, e `< -999` congela o boneco remoto no SkyMP. Corrigido para `Variable05` (ver o diário do olhar).
- **Entrega:** `missoes/2026-12-01-cavalos` e o zip "AETHERIUS - CAVALOS 01-12" na área de trabalho.
- **Próximo:**
  - testar em jogo com 2 jogadores;
  - baixar os mods de cavalo e avaliar cada um.
- **Bloqueios:** não dá para baixar do Nexus daqui (precisa de login).
