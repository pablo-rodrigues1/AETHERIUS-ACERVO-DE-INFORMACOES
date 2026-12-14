---
titulo: Progressão de inimigos e dungeons
tipo: sistema
status: ativo
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1, mercurius17, kdu, Melekyy]
repositorio: "camada local: Servidor_Local/camadas/inimigos; patches para aetherius-server sobre 149c377"
depende_de: [README.md, ../combate-sync-ng/README.md]
atualizado: 2026-12-13
tags: [gameplay, inimigos, dungeons, progressao, seguranca]
relacionados: [diario.md, ../../03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md, ../../03-decisoes/ADR-0078-sacerdotes-dragao-miticos.md, ../../03-decisoes/ADR-0079-boss-na-sala-do-bau-final.md, ../../07-guia-da-staff/dungeons/inimigos-e-masmorras.md]
---

# Progressão de inimigos e dungeons

## Resumo
Esta frente do `enemy-system` fixa o nível dos inimigos pelo perfil do encontro, sem escalar pelo nível do jogador. Também define cinco faixas de dificuldade para as dungeons, atributos autoritativos dos Sacerdotes Dragão míticos e a posição do boss na sala do baú final.

## Onde está o código
- Núcleo e configurações locais: `Servidor_Local/camadas/inimigos`.
- Integração local: aplicada por `Servidor_Local/scripts/montar-runtime.ps1`, com a configuração em `Servidor_Local/config.json`.
- Patches relativos ao repositório `aetherius-server`, sobre a base `149c377`:
  - `Progressao_Inimigos/inimigos-149c377.patch` — núcleo da progressão, níveis, perfis, chefes e âncoras;
  - `Progressao_Inimigos/pve-149c377.patch` — proposta opcional de PvE, desligada;
  - `Progressao_Inimigos/loot-149c377.patch` — proposta opcional de loot, desligada.
- Os patches foram conferidos separadamente e em conjunto numa cópia. Não estão integrados nos repositórios oficiais.

## Escopo
- Inclui: classificação de dungeons, resolução autoritativa dos níveis de combate dos inimigos, perfil dos chefes míticos e associação do boss à sala do baú final.
- Não inclui: nível de classe, perks, skills ou balanceamento do início do personagem (níveis 1–4); esses assuntos pertencem ao sistema de classes e ao GameplayCore. Também não inclui a ativação das propostas opcionais de combate PvE ou loot.

## Funcionamento
O mundo usa a filosofia **unleveled**: o nível de combate do inimigo vem da categoria e do perfil da dungeon, nunca do nível do jogador que observa, ataca ou derrota aquele inimigo. A seleção de inimigos e as informações exibidas devem usar a mesma fonte autoritativa do servidor.

As cinco categorias são:

| Categoria | Nível de combate | Meta de distribuição | Distribuição observada |
|---|---:|---:|---:|
| Muito Fácil | 1–10 | 20% | 49 de 239 (20,50%) |
| Fácil | 11–25 | 25% | 61 de 239 (25,52%) |
| Médio | 26–50 | 30% | 73 de 239 (30,54%) |
| Difícil | 51–60 | 15% | 37 de 239 (15,48%) |
| Muito Difícil | 61–100 | 10% | 19 de 239 (7,95%) |

Muito Difícil fica restrita às dungeons com Sacerdote Dragão colocado. O usuário aceitou os 7,95% encontrados: não serão criados sacerdotes para completar a meta de 10%. A distribuição observada refere-se aos 239 perfis técnicos examinados, não a uma contagem de todos os interiores jogáveis.

### Sacerdotes Dragão míticos
O servidor reconhece os Sacerdotes Dragão míticos como nível 100, HP máximo 100.000, armadura 500 e resistência mágica 75%. O dano que eles causam permanece inalterado. Como regra anti-trapaça, o servidor não usa o bônus de dano informado pelo cliente contra esses alvos; os resultados de dano ainda precisam ser conferidos em jogo.

### Boss e baú final
Somente o boss do perfil é colocado na sala do baú final; os demais inimigos continuam seguindo a distribuição normal da dungeon. Quando há um Sacerdote Dragão na dungeon, ele é o boss. A sonda local encontrou âncora para 227 dos 239 perfis. As 12 restantes usam o ponto normal da categoria, por decisão do usuário.

### Poder além do nível
Perks e skills de NPC não entram no cálculo de dano do servidor. Por isso, os inimigos genéricos de dungeon recebem um perfil numérico do servidor por família ou papel e por categoria: armadura (limitada a 80–120% do centro da faixa), dano físico e mágico (aplicados uma vez), resistência mágica e afinidades elementais. O custo de magia fica neutro. A tabela está em `poder.json`, na camada `inimigos`. Ver [ADR-0080](../../03-decisoes/ADR-0080-perfil-de-poder-dos-inimigos-no-servidor.md).

### Loot por categoria
| Categoria | Ouro × |
|---|---:|
| Muito Fácil | 1 |
| Fácil | 1,5 |
| Médio | 2 |
| Difícil | 3 |
| Muito Difícil | 4 |

Os 25 Sacerdotes Dragão são bosses e dão 10 itens cada, inclusive em dungeons com mais de um sacerdote. Há 245 bosses em 239 dungeons, nenhum das famílias de Coleta ou Caçador.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---:|---|
| Nível de combate | 1–100 | Escala independente do nível de classe dos jogadores. |
| Sacerdote Dragão mítico | nível 100 | Nível imposto no servidor. |
| HP máximo do mítico | 100.000 | Valor imposto pelo servidor. |
| Armadura do mítico | 500 | Valor definido para o alvo mítico. |
| Resistência mágica do mítico | 75% | Valor definido para o alvo mítico. |
| Categorias | 5 | Faixas fixas descritas acima. |

## Dependências
| Depende de | Por quê |
|---|---|
| [GameplayCore](README.md), especialmente `enemy-system` | Compartilha as projeções de nível, perfis de dungeon e integração dos serviços de progressão. |
| [Sincronização de Combate NG](../combate-sync-ng/README.md) | Sincronização e conferência de dano, vida e host durante os testes com dois jogadores. |
| Sistema de classes (`class-progression-system`) | Responsável pelo balanceamento inicial dos jogadores; esta frente não altera níveis 1–4, skills ou perks. |
| Equipe de combate | Revisão da proposta opcional de PvE antes de qualquer ativação. |
| Equipe de loot | Revisão da proposta opcional de reserva e persistência de loot antes de qualquer ativação. |

## Decisões relacionadas
- [ADR-0077 — Faixas unleveled de inimigos](../../03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md)
- [ADR-0078 — Sacerdotes Dragão míticos](../../03-decisoes/ADR-0078-sacerdotes-dragao-miticos.md)
- [ADR-0080 — Perfil de poder dos inimigos no servidor](../../03-decisoes/ADR-0080-perfil-de-poder-dos-inimigos-no-servidor.md)
- [ADR-0079 — Boss na sala do baú final](../../03-decisoes/ADR-0079-boss-na-sala-do-bau-final.md)

## Diário
Ver [`diario.md`](diario.md).

## Estado e pendências
- Configuração local: `camadas.inimigos=true`, `camadas.inimigos-pve=false` e `camadas.inimigos-loot=false`. A camada principal está habilitada no servidor local; os patches não estão integrados nos repositórios oficiais.
- Testes automatizados da rodada 2: regressão 37/37 e combat-sync 8/8. O boot local registrou 239 bosses, 227 âncoras e nenhum módulo com falha.
- Falta testar em jogo com dois jogadores, incluindo níveis, HUD, HP, dano físico/mágico, troca de host, morte, saque e XP.
- Doze dungeons seguem sem âncora de baú final identificada; validar as posições, geometria, navegação e gatilhos de quest.
- `pve-149c377.patch` e `loot-149c377.patch` permanecem desligados, aguardando revisão das equipes de combate e loot. Não ativar sem essa revisão.
- Balanceamento do início (níveis 1–4) é responsabilidade do sistema de classes.
