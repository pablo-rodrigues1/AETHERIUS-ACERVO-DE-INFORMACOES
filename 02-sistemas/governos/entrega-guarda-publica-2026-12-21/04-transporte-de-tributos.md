---
titulo: Guarda — caminho do pagamento de tributos
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, tributos, guildas, tesouro, skymp]
relacionados: [README.md, 03-sincronizacao-entre-jogadores.md, 07-pendencia-carroca.md, ../../guildas/entrega-publica-2026-12-17/04-guildas-e-sistemas.md]
---


# Caminho do pagamento de tributos

## Resumo

O Guarda saca no banco da capital o tributo vencido, leva o baú de carroça e paga na porta de cada guilda. Este guia descreve etapas, movimentos de dinheiro, falhas e o contrato com Casas e Guildas. Parte da [entrega de 21/12/2026](README.md).

## Quem participa

| Sistema | Responsabilidade |
|---|---|
| Guildas | O líder define o valor semanal; o sistema calcula a dívida e guarda o pago |
| Casas | Cargo da Guarda, tesouro da Casa Maior e ponto do banco |
| Guarda | Missão, baú, escolta, entrega e prêmio |
| SkySocial | Diário que move os septims |

As três guildas são Companions, Colégio de Winterhold e Alquimistas.

## Etapas

```mermaid
stateDiagram-v2
  [*] --> banco: Guarda inicia no painel
  banco --> carga: saque no banco
  banco --> [*]: cancelado ou 30 min
  carga --> rota: baú na carroça
  rota --> volta: todas as guildas pagas
  volta --> [*]: carroça na origem
  carga --> [*]: falha
  rota --> [*]: falha
```

| Etapa no código | O que acontece |
|---|---|
| `bank` | Quem iniciou vai ao banco; o saque é automático ao chegar |
| `load` | O baú está na mão e a carroça espera na estrebaria |
| `route` | A escolta leva o baú às guildas |
| `return` | Tudo pago; a carroça volta à origem |

## Condições para iniciar

- Ser Guarda ou Juramentado de uma Casa Maior.
- O Rei já ter fixado o banco da capital.
- Existir tributo vencido, e nenhuma das guildas devidas ter recebido da região na semana.
- O tesouro cobrir **todo** o valor vencido.
- Não haver transporte aberto na região nem outro saque nos últimos 7 dias.

O painel mostra o motivo quando não dá para iniciar.

## Movimentos de dinheiro

```mermaid
flowchart LR
  T[Tesouro da Casa] -->|saque| B[Valor no baú]
  B -->|na porta| G[Guarda portador]
  G -->|mesmo passo| C[Cofre da guilda]
  B -->|falha| T
  B -->|arrombamento| L[Ladrão]
```

| Movimento | Por onde passa | Identificador |
|---|---|---|
| Saque | `houses.banks.commit` | `tribute-transport:<missão>` |
| Baú para o portador | `journal.commit` | `aetherius-guarda-transporte-entrega` |
| Portador para a guilda | `guildTributes.pay` | `transporte-<missão>-<guilda>` |
| Estorno do portador | `journal.commit` | `aetherius-guarda-transporte-estorno` |
| Devolução ao tesouro | `houses.banks.commit` | `tribute-refund:<missão>` |
| Prêmio da escolta | `journal.commit` | `aetherius-guarda-transporte` |

O prêmio é dinheiro novo; não sai do tesouro nem do tributo.

## Contrato com as Guildas

A Guarda usa `mp.__skyGuilds.guildTributes`:

```js
const divida = guildTributes.quote('companions', 'whiterun'); // { owed, nextPaymentAllowedAt, ... }
guildTributes.pay(actorId, 'companions', {
  requestId: 'transporte-<missão>-companions', // repetir não cobra duas vezes
  expected: divida.owed,                       // recusa se a dívida mudou
});
```

A região vem de `holdOf`, que a Guarda define só durante a chamada e depois restaura. O cliente nunca informa região nem valor.

No saque, a Guarda chama `shipments.announce({ hold, source: 'tribute-transport', guild })`. Os Ladrões recebem o aviso 3, 13 e 23 minutos depois.

| Guilda | Nome no código | Carroça precisa estar em | Raio |
|---|---|---|---|
| Companions | `companions` | Estrebaria de Whiterun | 2.500 |
| Colégio de Winterhold | `mages` | Ponte do Colégio | 3.200 |
| Alquimistas | `alchemists` | Forte Ghostshelf | 2.500 |

Para pagar, o Guarda leva o baú na mão até a porta da sede, com a carroça dentro do raio. Setenta unidades equivalem a cerca de um metro.

## Escolta e prêmio

- Guardas da mesma Casa entram sozinhos ao chegar a 20 metros da carroça, até 10 pessoas.
- Recebe quem somou **8 minutos** perto da carroça. O condutor recebe mesmo sem os 8 minutos.
- São **20 septims por guilda paga** e **60 na volta**, para cada um.
- Quem está fora do jogo recebe quando voltar.

## O que derruba o baú

Soltar com X, levar dano, correr, morrer, sair do jogo, ser algemado ou usar outra animação. Queda de lugar alto não derruba.

## Falhas

| Situação | Destino do valor que resta |
|---|---|
| Ninguém da missão a 20 metros do baú por 60 segundos | Volta ao tesouro |
| Toda a escolta fora do jogo por 10 minutos | Volta ao tesouro |
| Baú arrombado por alguém de fora | Fica com o ladrão |
| Tributo alterado antes do saque | Nada sai; cancele e inicie de novo |

O que já foi pago a uma guilda não volta. Depois do saque não dá para cancelar. Uma missão que falhou depois do saque também ocupa a semana da região.

O arrombamento gasta gazua: 50% de chance, ou 25% ao forçar. A gazua quebra quando falha.

## Queda do servidor

Na subida, a Guarda compara a missão com os identificadores gravados por Casas, Guildas e diário.

| Queda depois de | O que acontece na volta |
|---|---|
| Debitar o tesouro | Continua sem debitar de novo |
| Entregar septims ao portador | A mesma pessoa conclui, sem receber de novo |
| Pagar a guilda | A missão marca como paga |
| Devolver ao tesouro | A missão é encerrada sem segunda devolução |
| Pagar o prêmio | O prêmio sai da fila sem repetir |

Isso depende de restaurar os arquivos juntos. Voltar só um deles a uma data antiga quebra a comparação.

## O que o pagamento usa da carroça

Só `cart.cell`, `cart.pos`, `cart.yaw` e `cart.driver`. Trocar modelo ou física não muda este fluxo, se o [contrato da carroça](07-pendencia-carroca.md) for mantido.
