---
titulo: Alquimia (Guilda Alquimista, toxicidade e venenos)
tipo: sistema
status: ativo
fase: em-teste
responsaveis: [pablo-rodrigues1, NaoTemJuju]
repositorio: https://github.com/NaoTemJuju/GuildaAlquimista
depende_de: [../profissoes/README.md, ../ui-core/README.md, ../gameplay-core/README.md]
atualizado: 2026-12-13
tags: [alquimia, profissoes, pocoes, venenos, toxicidade, hearthbrew, skse, entrega-final]
relacionados: [diario.md, ../profissoes/README.md, ../../03-decisoes/ADR-0076-alquimia-autoridade-do-servidor-e-padroes.md, ../../07-guia-da-staff/profissoes/alquimia.md, ../../03-decisoes/ADR-0029-estacoes-por-profissao-e-bancadas-compartilhadas.md]
---

# Alquimia (Guilda Alquimista, toxicidade e venenos)

## Resumo
Esta é a profissão Alquimista completa. O jogador fabrica poções e venenos na bancada ou com o Kit Alquímico Portátil, faz refinos e pesquisa ingredientes. Há receitas seladas (Lua Cristalizada e Poção de Sangue), toxicidade acumulada por consumo, aplicação de veneno na arma com cargas por acerto e o minigame 3D opcional Hearthbrew. Todos os resultados são decididos no servidor. O sistema é um recorte da carreira Alquimista de [Profissões](../profissoes/README.md), documentado à parte por decisão do usuário em 13/12/2026.

## Onde está o código
- **Entrega do dev:** [NaoTemJuju/GuildaAlquimista](https://github.com/NaoTemJuju/GuildaAlquimista), commits `03cf158` e `005e1bc`, mais o módulo de venenos [NaoTemJuju/Aetherius_Veneno](https://github.com/NaoTemJuju/Aetherius_Veneno) (`a205fe3`).
- **Versão corrigida e auditada:** Entrega Final `ENTREGA_Alquimia_2026-12-13`, distribuída pelo responsável. Contém os patches sobre `aetherius-server` `149c377e` e `aetherius-client` `1bab0471`, os mods do MO2, as fontes e os guias.
- **Pontos de entrada no servidor:**
  - `server/gameplay/alchemy` (motor, pesquisa e trabalhos);
  - `server/ts/systems/aetheriusAlchemyUi.ts` (validação e UI);
  - `server/gamemode/alchemy` (débito verificado, consumo nativo, Catálogo 2 e toxicidade);
  - `server/gameplay/weapon-poison` com `aetheriusWeaponPoison.ts` (venenos).
- **Cliente:** a interface CEF `ui-core/modules/professions/alchemy`, os plugins SKSE `GuildAlchemy.dll` e `Hearthbrew.dll` e o `GuildAlchemy.esp` (ESL, 14 masters).

## Escopo
- **Inclui:**
  - preparo em bancada e kit;
  - refinos (Estabilizar, Purificar, Concentrar) e Frasco Cristalizado;
  - ofício auxiliar e receitas seladas;
  - pesquisa e transcrição;
  - toxicidade com exibição no SkyUI;
  - venenos em arma;
  - o minigame Hearthbrew, opcional.
- **Não inclui:**
  - o serviço da Lua dos Caçadores, que as Luas da Alquimia agora também usam: ressaca, debilidade, olhos e lobisomem (ver [ADR-0082](../../03-decisoes/ADR-0082-lua-psicodelica-unificada.md));
  - a simulação 3D autoritativa do Hearthbrew;
  - o bônus de vigor por natação ou corrida, que está desligado.

## Funcionamento
1. O cliente só envia **intenções**: abrir a bancada ou o kit, pedir uma prévia, iniciar, concluir, cancelar, aplicar veneno. O servidor valida carreira, patente, presença a até 280 unidades da bancada ou a posse do kit, e cria um trabalho com relógio próprio.
2. No fechamento, o servidor revalida a receita, trava as linhas do inventário (`FOR UPDATE`) e confere `GetItemCount` antes e depois de cada remoção nativa. Se a remoção vier parcial, ele veta a saída, desfaz a transação e repõe o que foi removido. O produto só sai depois da liquidação de vigor e XP em Profissões.
3. **Hearthbrew:** a nota do minigame vem do cliente e é tratada como `Unrated`. Ela não dá a marca (P) nem desconto de toxicidade. A falha da Lua Cristalizada é sorteada no servidor.
4. **Venenos:** o servidor resolve mão, arma, dose e cargas, gasta uma carga por acerto confirmado e envia ao cliente o snapshot visual `aetheriusAlchemySyncWeaponPoison`.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| Lote por operação | 5 na bancada, 3 com refino, 2 no kit | Limite de operações por preparo |
| Kit portátil | potência ×0,5, tempo ×6 | Sem Hearthbrew, refino, frasco cristalizado nem ofício auxiliar |
| Potência base | `4 × (1 + 0,5 × hab/100) × (1 + fort/100)` | Com perks; a Maestria multiplica por `1 + hab/100` |
| Tempo da operação `i` | `max(piso, base − passo × i)` s | Novato 10/0,25/8 … Mestre 4/1/2,5 |
| XP por operação | 10 / 15 / 22 / 32 / 45 | Da patente Novato até Mestre |
| Toxicidade por tier | T1 10, T2 20, T3 25, T4 32, T5 50 | Teto de 100; cai 1 ponto a cada 15 s; estágios em 21/41/66/90 |
| Falha da Lua Cristalizada | 4% Especialista, 2% Mestre | **Provisório**; sorteio por lote no servidor |
| Pesquisa | 120 s | Ajustável entre 5 e 86.400 s |
| Venenos | 1 carga base, teto 10 | Gasto por acerto confirmado; sem expirar por tempo |
| `ALCHEMY_MINIGAME_TRUST_CLIENT_RANK` | `false` | **Não ativar em produção**: com `true`, o cliente escolhe a própria nota |
| `ALCHEMY_RESEARCHER_CHARACTERS` | vazio | Lista de personagens com cargo de Pesquisador; vazio bloqueia o aparato avançado |

## Dependências
| Depende de | Por quê |
|---|---|
| [Profissões](../profissoes/README.md) | Carreira Alquimista, patente, vigor e XP |
| [UI Core](../ui-core/README.md) | Interface CEF da bancada e da bolsa |
| [GameplayCore](../gameplay-core/README.md) | Inventário autoritativo e combate (acertos de veneno) |
| SKSE, Address Library AE, SkyUI | DLLs `GuildAlchemy` e `Hearthbrew` e o ItemCard |

## Decisões relacionadas
- [ADR-0076](../../03-decisoes/ADR-0076-alquimia-autoridade-do-servidor-e-padroes.md): autoridade do servidor e os padrões mantidos (Hearthbrew opcional, vigor desligado).
- [ADR-0082](../../03-decisoes/ADR-0082-lua-psicodelica-unificada.md): Lua Psicodélica unificada. Os bônus vêm da Alquimia, os efeitos negativos vêm dos Caçadores, e a toxicidade +95 também se aplica. Substitui a parte da Lua do ADR-0076.
- [ADR-0029](../../03-decisoes/ADR-0029-estacoes-por-profissao-e-bancadas-compartilhadas.md): a alquimia é exclusiva do Alquimista.

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- **Teste em jogo:** não realizado. É a condição para o servidor oficial.
- **Débito:** confirmar em jogo que o inventário do servidor espelha o nativo.
- **Hearthbrew.dll:** ainda não recompilada (binário do dev).
- **Addon nativo:** recompilar só com a alquimia, para instalação isolada.
- **Taxas da Lua (4%/2%):** provisórias.
- **Pesquisador:** cargo ainda sem concessão definitiva.
- **Atomicidade:** não há transação única entre banco, JSON e inventário nativo; uma falha entre as etapas exige reconciliação manual.
