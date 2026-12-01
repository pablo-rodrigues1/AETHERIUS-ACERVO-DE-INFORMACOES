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
