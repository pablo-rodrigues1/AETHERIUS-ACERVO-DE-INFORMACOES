---
titulo: Guarda — sincronização entre jogadores
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, governos, skymp, servidor-publico, entrega]
relacionados: [README.md, 04-transporte-de-tributos.md, 07-pendencia-carroca.md]
---


# Sincronização da Guarda entre jogadores

## Resumo

O servidor guarda o estado e decide cargos, dinheiro e etapas. O jogo de cada pessoa mostra o resultado e envia intenções. O condutor também envia a posição da carroça, que o servidor limita. Parte da [entrega de 21/12/2026](README.md).

## Visão geral

```mermaid
sequenceDiagram
  participant A as Jogo do Guarda
  participant S as Servidor
  participant B as Jogo de quem está perto
  A->>S: evento (ação, tecla ou posição da carroça)
  S->>S: confere conexão, cargo, distância e estado
  S->>S: grava no diário ou em disco
  S-->>A: propriedade do dono
  S-->>B: propriedade de vizinho ou mundo próximo
```

## Propriedades

| Propriedade | Quem recebe | Conteúdo |
|---|---|---|
| `aetheriusGuarda` | O próprio jogador | Avisos nativos |
| `aetheriusGuardaWorld` | Cada jogador, com o que está perto dele | Carroças até 12.000 unidades, baús no chão até 8.000, dica e calibração |
| `aetheriusGuardaCarry` | O próprio e os vizinhos | Pose de carregar o baú |
| `aetheriusGuardaCuff` | O próprio e os vizinhos | Algemado ou solto |
| `aetheriusGuardaWitness` | Ninguém | Marca interna da testemunha do diário |

O painel usa `guardDuty`, dentro do modelo de Casas. Cada pessoa recebe só o próprio serviço. Guardas comuns não recebem o saldo do tesouro.

## Eventos

| Evento | Ações | Conferência do servidor |
|---|---|---|
| `_aetheriusGuardaAction` | Painel, turno, posto, patrulha, transporte e pose | Conexão, cargo e etapa |
| `_aetheriusGuardaCart` | `use`, `drop`, `picked`, `cuff`, `move`, `leave`, `fall` | Conexão, distância, posse e limites |

O evento nunca informa perfil, valor, dívida ou alvo da algema. O servidor obtém esses dados.

## Ritmo

| Atualização | Intervalo |
|---|---|
| Regras, missão e pagamentos | 1 segundo |
| Mundo próximo, só quando muda | 200 ms |
| Posição enviada por quem conduz | Cerca de 150 ms |
| Pose do posto | Ao mudar e a cada 2 segundos; vale por 3,5 segundos |

Quem observa vê a carroça interpolada entre as posições recebidas.

## Identidade

O cargo vem de `houses[].guards` e `houses[].commander` das Casas Maiores, em cada conferência. O Juramentado conta como Guarda. Rei e Mão só acompanham.

A chave é o `profileId`, que identifica a **conta**. Se o público permitir vários personagens por conta, o cargo e as algemas valem para todos eles. Casas usa a mesma regra.

## Entrada, saída e queda

| Situação | Resultado |
|---|---|
| Jogador entra na área | Recebe baú, carroça, pose e algemas no próximo ciclo |
| Guarda sai com o baú na mão | O baú cai no último lugar |
| Condutor sai | O banco fica livre e a carroça para |
| Toda a escolta sai por 10 minutos | A missão falha e o valor volta ao tesouro |
| Servidor reinicia | Missão, baú, prêmio e algemas voltam do disco |
| Servidor cai com a carroça andando | A carroça volta à última posição gravada, que pode ser mais antiga |

O último caso entra na [pendência da carroça](07-pendencia-carroca.md). O dinheiro não depende dele.

## Limites conhecidos

- **Algemas:** o cliente bloqueia luta e furtividade, e o jogador anda devagar. O servidor não veta o ataque de um cliente modificado. O público tem `RESTRAINED` em `core/character-state.js` e regras em `core/action-policy.js`. Ligar as algemas a esse estado é um reforço recomendado, com atenção porque ele usa a chave do personagem, e a Guarda usa a conta.
- **Pose do posto:** a animação é informada pelo cliente. O servidor confere conexão, cargo, posição e cidade.
- **Queda com o baú:** o aviso de queda do cliente dispensa o dano por 4 segundos.
