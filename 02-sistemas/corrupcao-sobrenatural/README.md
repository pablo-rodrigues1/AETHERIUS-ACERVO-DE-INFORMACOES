---
titulo: Corrupção Sobrenatural
tipo: sistema
status: rascunho
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1]
repositorio: monorepo:Servidor_Local/camadas/corrupcao-sobrenatural
depende_de: [../sobrenatural/README.md, ../doencas/README.md, ../northstar/README.md, ../painel-adm/README.md, ../guildas/README.md, ../profissoes/README.md]
atualizado: 2026-12-13
tags: [sobrenatural, essencia-da-vida, corrupcao, permadeath, clima, servidor]
relacionados: [diario.md, ../../03-decisoes/ADR-0073-essencia-da-vida-e-corrupcao-maxima.md, ../../07-guia-da-staff/sobrenatural/essencia-e-corrupcao.md, ../doencas/README.md]
---

# Corrupção Sobrenatural

## Resumo
Sistema que reúne as [Doenças](../doencas/README.md), a **Essência da Vida** e os **efeitos de corrupção máxima** no mapa. A Essência é uma reserva finita de vidas, perdida em mortes entre jogadores que envolvem sobrenaturais despertos ou caçadores. Quem morre com zero essências tem perda permanente do personagem (PD). Quando um reino chega à corrupção máxima, o clima fica preso e regras novas passam a valer só nele.

## Onde está o código
- Camada local do servidor de testes: `Servidor_Local/camadas/corrupcao-sobrenatural` (patches do gamemode, addon nativo, clima e ficha).
- Fontes: `codigo/` da pasta do sistema; relatório técnico em `IMPLEMENTACAO.md`.
- **Entrega Final 1.0.0 (13/12/2026):** pasta `ENTREGA_CorrupcaoSobrenatural_2026-12-13`, que inclui as Doenças 2.0.0.
  - Traz 8 patches sobre aetherius-server `149c377` e aetherius-client `1bab047`, o mod MO2 `AETHERIUS - CORRUPCAO SOBRENATURAL`, guias para o servidor oficial e para o local, testes e SHA256SUMS.
  - Nenhum ESP alterado.
  - A aplicação no oficial depende de autorização.

## Escopo
- **Inclui:**
  - rastreio de quem matou quem, com as keywords dos dois;
  - saldo de Essência por personagem, persistido e com histórico só de inserção;
  - avisos na tela;
  - linha "Essência da Vida" na ficha (TAB > Personagem);
  - ações da staff;
  - efeitos de corrupção máxima.
- **Não inclui:**
  - exclusão automática do personagem: a PD bloqueia o retorno e um superadmin conclui no painel;
  - a concessão das keywords de facção, que vem do painel de guildas de outro dev.

## Funcionamento

### Essência da Vida
| Categoria | Keywords | Essências |
|---|---|---|
| Comum | demais facções (Mago, Alquimista, Companheiro, Irmandade Sombria, Ladrão, Bardo, Orc) ou nenhuma | 20 |
| Caçador | JogadorVigilanteStendarr, JogadorMaoDePrata, JogadorThalmor, JogadorDawnguard | 10 |
| Sobrenatural | JogadorVampiro, JogadorLordeVampiro, JogadorLobisomem, JogadorBruxa | 5 |

**Sobrenatural desperto (ativo):**
- **Lobisomem:** enquanto estiver transformado.
- **Bruxa:** em Sobrecarga, durante o Ritual do Véu e nos 5 min depois que ele termina ou é interrompido.
- **Vampiro:** nos 5 min depois de usar um poder vampírico ou de se alimentar de um **jogador**.

**Perda de 1 essência** (só entre jogadores; NPCs não contam):
- sobrenatural ativo mata qualquer jogador, exceto um sobrenatural do mesmo tipo (Lorde e vampiro são o mesmo tipo);
- caçador mata sobrenatural ativo.
- **Não há perda quando:** caçador mata comum; comum mata comum; alguém se mata; a morte é para NPC.

**Regras da decisão:**
- Vale o **último golpe**, inclusive feitiços e invocações (contam para quem invocou).
- O estado de cada um é o do **momento do golpe letal**, não o da confirmação da morte.
- Com 0 essências, a próxima morte nas mesmas condições gera PD pendente e bloqueia o retorno do personagem.
- A essência não se regenera.
- Ao mudar de categoria, o saldo é limitado ao novo teto.

**Avisos na tela:**
- quem perde: "Algo se desprende de você... uma Essência da Vida se esvai. Restam {n}." Ao chegar a zero: "Sua última Essência da Vida se apagou. A próxima morte será a derradeira.";
- quem tira: "Você arrancou uma Essência da Vida de sua vítima.";
- concessão da staff: "Uma Essência da Vida retorna a você. Agora são {n}."

**Painel da staff (aba Sobrenatural):**
- **Dar Essência da Vida:** de 1 a 20, limitado ao teto da categoria.
- **Cancelar PD pendente:** só superadmin.
- As duas ações são auditadas.

### Corrupção máxima (faixa 4 do mapa)
- Os efeitos valem só dentro da hold corrompida.
- Só uma corrupção máxima por hold. Vence a mais recente a chegar ao máximo, e ela só troca quando outra maldição passa a atual.

| Corrupção | Clima | Efeitos |
|---|---|---|
| Bruxas | Névoa intensa | Terror (vozes e sussurros) a cada 30 min, com 30% por jogador na hold; Sobrecarga com o custo do ritual comum |
| Vampiros | Eclipse (Dawnguard) | Sem dano de sol |
| Lobisomens | Chuva pesada | Uivo distante a cada 30 min à noite; lobisomens com +100 de vida e +100 de vigor, mesmo na forma humana |
| Qualquer uma | — | Coleta (mineração, ervas, madeira, fazenda, caça) com metade do rendimento na hold |

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| Janela do vampiro | 300 s | Depois de usar poder ou de se alimentar de jogador |
| Janela da bruxa | 300 s | Depois do fim ou da interrupção do ritual |
| Sorteio do Terror | 30% a cada 30 min | Por jogador, na hold de bruxas |
| Uivo | a cada 30 min, das 20h às 5h | Jogadores na hold de lobisomens |
| Bônus do lobisomem | +100 de vida, +100 de vigor | Renovado pelo servidor enquanto estiver na hold |
| Coleta | ×0,5 | Unidade ímpar sorteada no servidor |

## Dependências
| Depende de | Por quê |
|---|---|
| [Sobrenatural](../sobrenatural/README.md) | Keywords, poderes, alimentação, transformação, Sobrecarga, ritual e Terror |
| Mapa de corrupção (sky-houses / [Northstar](../northstar/README.md)) | Faixa e maldição de cada hold |
| SkyDeath | Queda, golpe letal e transição para fantasma |
| [Painel ADM](../painel-adm/README.md) | Ações da aba Sobrenatural |
| Painel de guildas (outro dev) | Keywords de facção, pelo contrato `mp.__aetheriusFactionKeywords.keywordsOf(actorId)` |
| [Profissões](../profissoes/README.md) | Rendimento da coleta |

## Decisões relacionadas
- [ADR-0073 — Essência da Vida e corrupção máxima](../../03-decisoes/ADR-0073-essencia-da-vida-e-corrupcao-maxima.md)
- [ADR-0072 — Doenças: contágio passivo](../../03-decisoes/ADR-0072-contagio-passivo-um-vinculo-por-alvo.md)

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Aprovar o ícone da Essência na ficha.
- Testar em jogo com duas sessões: PvP, ficha, avisos, clima, uivo e Terror.
- Integrar o provedor de keywords do painel de guildas. Sem ele, só Vigilantes e Dawnguard são reconhecidos como caçadores.
- Gerar os patches para o servidor oficial quando houver autorização.
