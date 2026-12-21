---
titulo: Diário da Corrupção Sobrenatural
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-20
tags: [diario, corrupcao-sobrenatural, essencia-da-vida]
relacionados: [README.md]
---

# Diário da Corrupção Sobrenatural

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-20 — Impacto a verificar na v0.54.0 (Codex)

- O Eclipse do Sangue continua suspendendo a exposição solar. A runa visual do Véu acompanha apenas o ritual.
- Próximo passo — Conferir a saída do Eclipse sem dano solar duplicado e a interrupção do ritual.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-13 — Entrega liberada para integração
- O projeto confirmou a permissão do áudio do uivo, e o ícone foi aprovado.
- A homologação em jogo fica com o dev que integra no oficial, pelo roteiro da entrega.

## 2026-12-13 — Entrega Final 1.0.0 (com Doenças 2.0.0)
- **Pasta:** `ENTREGA_CorrupcaoSobrenatural_2026-12-13`, no padrão de Entrega Final: 8 patches sobre o oficial limpo e o mod MO2 `AETHERIUS - CORRUPCAO SOBRENATURAL`.
- **Mod MO2:** substitui a ponte da interface, a ficha, o cliente e o painel; nenhum ESP alterado.
- **Prova limpa:** 192 testes, 0 falhas; boot só com a entrega, sem falhas.
- **Pendências:** teste em jogo, provedor de facções e confirmação dos direitos do áudio do uivo.

## 2026-12-12 — Revisão aprovada e segunda rodada (T2)
- **Correções da revisão:**
  - a condição de "desperto" passou a ser avaliada no golpe letal, e não ao virar fantasma, até 180 s depois;
  - a corrupção máxima deixou de trocar a cada evento isolado;
  - a staff ganhou "Cancelar PD pendente";
  - a ficha ganhou um ícone novo e o layout padrão.
- **Regras novas do usuário:**
  - vampiro desperto por 5 min depois de se alimentar de um jogador (NPC não conta);
  - bruxa desperta durante o ritual e por 5 min depois dele.
- **Facções:** contrato `keywordsOf` com o painel de guildas de outro dev.
- **Resultados:** 114 testes, 0 falhas; boot local com 23 módulos ativos e 0 falhas.

## 2026-12-12 — Primeira implementação (T1)
- Camada local `corrupcao-sobrenatural`, com rastreio de mortes, saldo de Essência persistido, avisos, ficha, painel e efeitos de corrupção máxima.
- Resultados: 94 testes, 0 falhas; dois boots sem falhas.

## 2026-12-12 — Abertura
- O sistema nasce do pedido de Essência da Vida e dos efeitos de corrupção máxima. Ele agrupa também as Doenças.
- Nome definido pelo usuário: **Corrupção Sobrenatural**.
