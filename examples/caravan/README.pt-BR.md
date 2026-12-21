# Caravana · duas cenas e uma resposta perdida

[English](README.md) · [Autorizações de montaria](../../packages/skymp-mounts/README.pt-BR.md) · [Guia de integração](../../11-networking/leases.pt-BR.md)

Execute a partir da raiz do repositório com Node.js 22.14+, sem instalar pacotes.

```sh
node examples/caravan/demo.js
node --test examples/caravan/caravan.test.js packages/skymp-mounts/lease.test.js
```

Mira deixa um posto costeiro na coordenada 30 e chega à serra na posição 200. Seu animal de carga ocupa uma vaga no estábulo. Cada região simulada mantém a própria lista de animais que criou. O servidor mostra uma representação pública do animal ativo para observadores da mesma região em um raio de 20 unidades.

| Tempo simulado | Observação | Explicação |
|---|---|---|
| 0 ms | A baía vê a geração 1. | A criação inicial foi confirmada. |
| 10 ms | As cenas têm dois atores, os observadores não veem nenhum. | A remoção e a resposta da cena de destino se perderam. |
| 13 ms | Resta apenas a geração 2. | Uma repetição confirma o ator que já existia no destino. A conferência do inventário remove a cópia antiga. |
| 80 ms | Uma criação atrasada da geração 1 provoca uma remoção compensatória. | A geração encerrada não pode substituir a montaria na serra. |
| 2.000 ms | O animal está guardado e as cenas estão vazias. | A transferência começou no instante zero e não houve renovação. |

## Mude o experimento

O [adaptador do laboratório](caravan.js) devolve efeitos em `dispatch(event)`. Enfileire cada um com `send(effect, requestDelays, replyDelays, outcome)`. Os tempos de cada lista contam a partir do envio correspondente. Uma lista vazia descarta a mensagem. O [kit de testes](../../packages/skymp-test-kit/README.pt-BR.md) atribui uma identidade própria a cada entrega.

Em uma cópia da demonstração, substitua `lab.send(remove, [])` por `lab.send(remove, [12])`. Observe a lista de atores em 11 e 12 ms. Depois, perca a resposta inicial outra vez e retire a nova tentativa. A chamada a `reconcile()` ainda pode confirmar a reserva porque as duas cenas estão disponíveis no exercício.

`advance(ms)` aceita avanços de 0 a 10.000 ms. O valor zero processa as mensagens já vencidas. O laço avança um milissegundo por vez para manter o teste determinístico. A tabela de cenas, as posições e a lista de atores são locais e fictícias. O exercício não usa o jogo nativo, conexões reais ou dados de jogadores.
