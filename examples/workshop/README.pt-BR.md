# Oficina de pipas de papel

[English](README.md) · [Engenharia de gameplay](../../12-gameplay-engineering/README.pt-BR.md)

Execute uma troca completa com os quatro pacotes locais. Basta Node.js ≥22.14. Na raiz do repositório, rode os comandos abaixo.

```sh
node examples/workshop/demo.js
node --test examples/workshop/workshop.test.js examples/workshop/station.test.js
```

Saída esperada da demonstração

```json
{"revision":1,"kites":2,"balance":4,"xp":16,"replayUnchanged":true}
```

## Acompanhe a transação

1. [demo.js](demo.js) envia apenas o identificador da operação, a chave da receita, a quantidade e a revisão exibida ao jogador.
2. [workshop.js](workshop.js) planeja duas pipas, troca materiais, transfere seis créditos e concede dezesseis pontos de experiência. Cada função devolve uma cópia separada. A aplicação substitui a referência ao estado somente após concluir todos os cálculos.
3. Repetir o último pedido idêntico devolve o mesmo objeto. Mudar o conteúdo mantendo o identificador gera `REQUEST_CONFLICT`. Usar outro identificador com a revisão antiga gera `STALE_REVISION`.
4. [station.js](station.js) é uma camada opcional. Use `workAtStation(state, request, context)` para exigir uma profissão e uma bancada. O servidor fornece o contexto separadamente. A demonstração chama a transação diretamente.

| Valor | Antes | Após duas pipas |
| --- | ---: | ---: |
| Folhas | 8 | 4 |
| Linhas | 4 | 2 |
| Pipas | 0 | 2 |
| Créditos do visitante | 10 | 4 |
| Créditos do clube | 0 | 6 |
| XP da oficina | 0 | 16 |

## Simule uma falha

Solicite mais duas pipas com um novo identificador e revisão 1. Sobram insumos, mas faltam créditos. O [teste de integração](workshop.test.js) confirma que os materiais permanecem na bolsa. Refazer o pedido com uma unidade funciona. Os [testes da bancada](station.test.js) verificam o nível mínimo e a rejeição de contexto inválido.

O exemplo pressupõe um único personagem confiável, acesso sequencial e dados em memória. O estado guarda somente o último recibo. Repetições exatas mais antigas falham pela revisão. Reutilizar um identificador antigo com uma revisão atual pode criar outra operação depois de uma venda intermediária. Em servidor compartilhado, mantenha recibos por personagem e use gravação condicional. Nunca receba o estado salvo ou o contexto profissional do jogador. Atualizar o inventário externo no SkyMP requer um adaptador e reconciliação.
