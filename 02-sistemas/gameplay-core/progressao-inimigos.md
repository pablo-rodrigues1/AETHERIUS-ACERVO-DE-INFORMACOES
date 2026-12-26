---
titulo: Progressão de inimigos e dungeons
tipo: sistema
status: ativo
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1, mercurius17, kdu, Melekyy]
repositorio: "camada local: Servidor_Local/camadas/inimigos; patches para aetherius-server sobre 149c377"
depende_de: [README.md, ../combate-sync-ng/README.md]
atualizado: 2026-12-26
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

### Ajuste das masmorras (26/12/2026): em teste no servidor local
Ainda **não está no servidor oficial**. Níveis, categorias e teto 100 não mudam.

- **Vida:** 36% do valor da tabela do Poder V2, por decisão do diretor.
- **Armadura:** 60% do valor da tabela. Proposta, aguardando confirmação do diretor.
- **Onde vale:** inimigos de masmorra e invocações deles. O exterior, os Sacerdotes Dragão e os chefes fixos com estatística própria não mudam.
- **Nomeados:** 21 personagens, como Águia Vermelha e Rainha Potema, saem dos sorteios e só podem aparecer como chefes das próprias masmorras.
- **Dano:** a fórmula nova era recusada quando havia, por exemplo, armadura encantada ou registro sem palavras-chave. Os registros recusados caem de 7.737 para 343, quase todos cajados.

| Bleak Falls Barrow, medianas no motor | Antes | Depois |
|---|---:|---:|
| Vida do comum / elite / chefe | 1305 / 2716 / 4875 | 465 / 978 / 1580 |
| Golpes simples até matar | 59 / 147 / 278 | 18 / 42 / 70 |

Os golpes simples usam uma arma de base 20 e perícia 100, sem perks, crítico, refino ou ataque forte. Detalhes no [diário](diario.md).

### Versão 2.2 (15/12/2026)
- **Classes:** Baluarte, Algoz, Batedor, Sombra, Arauto, Arcano, Lâmina Arcana, Necromante e Invocador, escolhidas no servidor pelo kit do NPC. A força de sala fica dentro de ±5% do Poder V2.
- **Invocadores:** ondas a cada 6 s, limite 1/2/4/7/10 por faixa e 16 por dungeon, sem XP e sem saque.
- **População:** 10–20 / 15–30 / 25–40 / 35–60 / 55–70 nas normais; 0–8 nas 51 pequenas. Dificuldade crescente com a profundidade.
- **Máscaras:** equipadas e visuais nos sacerdotes; 5% de uma unidade Mítica com efeitos do Artificer.
- **Divino:** tier acima do Mítico, teto de 3. Miraak: 1.000.000 HP, armadura 1000, RM 90%, Magicka 50.000, dano ×3, escala 1,3, 30 itens e 5% de máscara e de espada.
- Detalhes no [diário](diario.md).

### Poder V2 (14/12/2026)
O perfil de poder passou a seguir uma curva por nível do NPC, interpolada entre pontos fixos. Dentro da mesma categoria, um NPC de nível mais alto é mais forte.

| Nível | HP | Armadura | Resist. mágica % | DPS |
|---:|---:|---:|---:|---:|
| 1 | 46 | 12 | 1 | 3 |
| 10 | 145 | 48 | 4 | 9 |
| 25 | 535 | 104 | 9,5 | 20 |
| 26 | 720 | 110 | 10 | 21 |
| 50 | 1.950 | 210 | 20 | 39 |
| 51 | 2.000 | 215 | 20,5 | 40 |
| 60 | 2.680 | 260 | 25 | 49 |
| 61 | 2.720 | 264 | 25,5 | 50 |
| 100 | 6.100 | 400 | 44 | 97 |

Papéis pelo kit real: guardião ×1,32 HP, +55 armadura, ×0,78 DPS; atirador ×0,87 HP, −15 armadura, ×1,08 DPS; conjurador ×0,83 HP, −30 armadura, +6 resistência, ×1,15 DPS. Elite ×1,42 HP, +20 armadura, +3 resistência, ×1,15 DPS. Boss ×2,5 HP, +35 armadura, +5 resistência, ×1,18 DPS. Afinidades de família mantidas (por exemplo, draugr −30% contra fogo). O perfil fica congelado por geração e não pode ser alterado pelo cliente. Pulso, selo e limite de cura passiva estão implementados, mas desligados até haver validação no servidor.

### Versão 2.1 (14/12/2026)
- Categoria da dungeon pela família predominante; 234 perfis em 46/59/63/42/24. Sedes de facções de jogadores sem spawn. Dragões e Thalmor nunca aparecem.
- Exterior criado só pelo servidor: fauna com curva própria até 50 (nível 50: 1.100 HP, 135 de armadura), raros a 0,25% cada, troll a 2%, bandidos em grupos de até 4. Ativação até 6.144 unidades dos jogadores, limite de 384 atores no exterior.
- Exclusões: portos (raio 8.192 nos três de chegada, 6.144/4.096 nos demais), cidades e vilas (6.144 nas capitais e em Raven Rock, 4.608 nas demais) e estradas (768).
- Cliente bloqueia NPCs e fauna colocados e preserva invocações e atores comandados.
- Reaparecimento no exterior volta a respeitar 1 hora.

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
- Entrega Final 2.1 pronta (`ENTREGA_ProgressaoInimigos21_2026-12-14`), aplicada depois da entrega de Classes. T1 a T12 passaram, e a revisão §4 não tem achados abertos. A 2.0 foi substituída. Falta o aceite em jogo no oficial.
- Sacerdotes nomeados com título nas suas dungeons, e mais cinco chefes com título (ver o diário de 14/12). Distribuição: 46/59/62/42/25.
- Validação em jogo no oficial com 1, 5 e 10 jogadores: combate, caça, densidade da fauna, invocações nativas (reanimação, bruxo, necromante) e o sumiço de inimigos em combate.
- Pulso, selo e limite de cura continuam desligados. Rastreamento de origem de temporários por SKSE fica para o futuro.
- Riscos herdados: loot (queda entre entrega e gravação) e combate (bônus do cliente contra alvos comuns).
