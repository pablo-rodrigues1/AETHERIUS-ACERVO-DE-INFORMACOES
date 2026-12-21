---
titulo: Guarda — configuração
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, governos, skymp, servidor-publico, entrega]
relacionados: [README.md, 01-instalacao-servidor.md, 04-transporte-de-tributos.md]
---


# Configuração da Guarda

## Resumo

Variáveis de ambiente, valores e arquivos em `server/gamemode/aetherius-guarda/config/`. Mudanças pedem reinício, exceto a calibração da carroça. Parte da [entrega de 21/12/2026](README.md).

## Ambiente

| Variável | Padrão | Uso |
|---|---|---|
| `ENABLE_GUARDA` | `false` | Liga o módulo |
| `GUARDA_DIR` | `storage/aetherius-guarda` | Pasta dos dados |

## Posto e patrulha

Arquivo `guarda.json`.

| Chave | Valor | Uso |
|---|---|---|
| `testMode` | `false` | Encurta o posto para 15 segundos; proibido no público |
| `watchMinutes` | 15 | Tempo parado para receber |
| `watchReward` | 5 | Septims por período |
| `patrolReward` | 5 | Septims por povoado e pela volta |
| `witness` | FormIDs do `Skyrim.esm` | Referência interna do diário; não alterar |

- **Posto:** só na capital do Guarda, parado e com a pose Mãos para trás (tecla K, Diálogo). Andar, sair da pose ou da cidade pausa a contagem.
- **Patrulha:** começa na capital e segue a rota. Passar em um ponto de passagem não paga.
- **Salário:** continua na folha de Casas, a cada 30 minutos. A Guarda não paga salário.

O valor da patrulha fica gravado em cada ponto de `guard-routes.json`. Se mudar `patrolReward`, confira também o campo `reward` das rotas.

## Regras do transporte

Arquivo `transport.json`, bloco `rules`.

| Chave | Valor | Uso |
|---|---|---|
| `maxParty` | 10 | Pessoas na missão |
| `escortRadius` | 1400 | Distância da escolta, cerca de 20 m |
| `escortMinutes` | 8 | Tempo mínimo para o prêmio |
| `rewardFixed` | 20 | Prêmio por guilda paga |
| `returnFixed` | 60 | Prêmio pela volta |
| `bankMinutes` | 30 | Prazo para chegar ao banco |
| `bankReach` | 450 | Distância do saque |
| `doorReach` | 420 | Distância da porta para pagar |
| `returnRadius` | 1800 | Chegada na origem |
| `abandonSeconds` | 60 | Baú sem ninguém perto |
| `offlineFailSeconds` | 600 | Toda a escolta fora do jogo |
| `weekMs` | 604800000 | Uma semana por região |
| `carryMaxSpeed` | 260 | Velocidade com o baú |
| `maxCartSpeed` | 1100 | Limite aceito da carroça |
| `pickChance` | 0,5 | Chance da gazua |
| `forceFactor` | 0,5 | Multiplica a chance ao forçar |

`rewardPercent` e `returnPercent` só valem se os valores fixos forem zero.

## Regiões e saídas da carroça

Bloco `holds` de `transport.json`. Os nomes diferem entre os sistemas; não unifique sem ajustar os três.

| Capital | Casas | Guildas | Saída da carroça |
|---|---|---|---|
| `whiterun` | `whiterun` | `whiterun` | Estrebaria |
| `solitude` | `haafingar` | `haafingar` | Estrebaria |
| `windhelm` | `eastmarch` | `eastmarch` | Estrebaria |
| `riften` | `rift` | `the-rift` | Estrebaria |
| `markarth` | `reach` | `the-reach` | Estrebaria |
| `morthal` | `hjaalmarch` | `hjaalmarch` | Posto da Guarda |
| `dawnstar` | `pale` | `the-pale` | Posto da Guarda |
| `falkreath` | `falkreath` | `falkreath` | Posto da Guarda |
| `winterhold` | `winterhold` | `winterhold` | Posto da Guarda |

As quatro saídas em Posto da Guarda são as mais importantes de conferir no mundo, porque essas capitais não têm estrebaria nesta configuração.

## Arquivos gerados

| Arquivo | Conteúdo | Ferramenta |
|---|---|---|
| `city-areas.json` | Ruas e interiores de cada capital | `tools/scan-cities.cjs` |
| `holds-map.json` | Mapa das regiões | `tools/scan-holds.cjs` |
| `guard-routes.json` | Pontos de patrulha | `tools/build-routes.cjs` |

Gere `city-areas.json` de novo quando mudar plugin de cidade ou a ordem de carga.

## Calibração da carroça

O `cart-tune.json` é relido a cada 2 segundos, sem reiniciar. Os campos estão em [07-pendencia-carroca.md](07-pendencia-carroca.md).

## Algemas

Os valores são padrão em `src/cuffs.cjs`: alcance de 170 unidades, frente de 75 graus, espera de 700 ms e soltura automática em 60 minutos.
