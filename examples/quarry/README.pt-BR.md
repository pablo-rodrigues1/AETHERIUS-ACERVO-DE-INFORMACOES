# Pedreira de pigmento ocre

[English](README.md) · [Modelo do servidor](index.js) · [Guia prático](../../12-gameplay-engineering/quarry.pt-BR.md)

Três trabalhadores disputam duas vagas de coleta. Um ateliê compra pigmento e um ferreiro repara as ferramentas. Execute na raiz do repositório com Node 22.14+.

```sh
node examples/quarry/demo.js
node --test examples/quarry/quarry.test.js
```

```text
uma NO_FREE_SLOT
{"sameReceipt":true,"stock":6,"reserved":1,"studioUnits":1,"credits":2,"condition":3,"revision":2}
```

O ateliê inicia com 32 créditos. Após a primeira compra, ficam 28. Ria recebe quatro e gasta dois com o ferreiro. Uma cópia atrasada do pedido de coleta recebe o recibo original e preserva a ferramenta reparada na revisão dois. Uma ainda ocupa uma vaga no fim da simulação.

## Interface

Instancie `openQuarry()` de [index.js](index.js) uma vez. Use `dispatch(actor, request, now, body)` com o trabalhador autenticado (`ria`, `sol` ou `uma`), uma chave de pedido exclusiva de 1 a 40 letras minúsculas, dígitos, sublinhados ou hífens e o instante em milissegundos do servidor. Use somente os campos previstos em cada comando.

| Corpo | Efeito |
|---|---|
| `{kind:'reserve'}` | Reserva uma unidade. Leia `after.ticket.id` no recibo. |
| `{kind:'cancel',ticket:1}` | Libera a reserva daquele trabalhador. |
| `{kind:'collect',ticket:1,revision:0}` | Gasta uma unidade do ponto e uma da ferramenta, entrega um pigmento. |
| `{kind:'sell',units:1}` | Transfere itens ao ateliê e dinheiro ao trabalhador. |
| `{kind:'repair',units:1,revision:1}` | Paga ao ferreiro para restaurar a condição especificada. |

O pedido concluído devolve `{request, kind, after}`. Repetir o mesmo comando retorna o recibo antigo sem avançar o relógio. Consulte `view(actor)` para ler os dados pessoais atuais até o último avanço do relógio. Vincule a consulta à sessão do solicitante. Alterar o conteúdo de uma chave concluída gera `REQUEST_CONFLICT`. Pedidos recusados não deixam recibo. `audit()` exibe todas as contas e reservas somente para testes do operador.

O exercício mantém os recibos em memória durante a simulação. O mapa cresce a cada pedido aceito e reinicia com o processo. A implantação requer recibos persistentes, retenção limitada, validação espacial e testes com atores reais. Consulte os [casos de falha](quarry.test.js).
