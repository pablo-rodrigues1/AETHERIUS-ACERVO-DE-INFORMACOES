# Como vender a última unidade e recuperar o painel de vendas

[English](market.md) · [Persistência](README.pt-BR.md) · [Mercado local](../packages/skymp-market/README.pt-BR.md) · [Porto das Tintas](../examples/harbor/README.pt-BR.md)

Dois jogadores abrem a mesma vitrine. Ambos veem um frasco. Um deles compra, o painel confirma a venda no próprio banco e o processo encerra antes de avisar o mercado. Neste exercício há três problemas diferentes. O mercado deve escolher um comprador, reconhecer um pedido que já foi pago e entregar uma atualização que o painel talvez já conheça.

```sh
node examples/harbor/demo.js
node --test packages/skymp-market/market.test.js examples/harbor/harbor.test.js examples/harbor/race.test.js
```

## 1. Escolha o dono de cada valor

O [mercado](../packages/skymp-market/index.js) mantém carteiras, estoque, lotes, recibos e fila no mesmo arquivo SQLite. O [painel](../examples/harbor/projection.js) recebe apenas resultados confirmados. Se o painel ficar para trás, a decisão de compra continua consultando o lote no mercado. Um recibo antigo pode dizer que restavam duas unidades quando a vitrine atual já se esgotou.

Antes de plugar um inventário de jogo, escolha qual serviço detém as unidades. Um script que entrega o item no jogo e depois chama `execute` pode duplicá-lo se falhar entre as duas operações. O exemplo mantém tudo que tem valor dentro de uma transação local. Para estoques externos, desenhe primeiro um protocolo de reserva, confirmação e reconciliação com identificador persistente nos dois lados.

| Situação de Dara e Ivo | Tintas de Dara | Reservadas | Disponíveis de Dara | Tintas de Ivo | Créditos de Dara e Ivo |
| --- | ---: | ---: | ---: | ---: | --- |
| Início | 5 | 0 | 5 | 0 | 0 e 30 |
| Anúncio de 5 a 4 | 5 | 5 | 0 | 0 | 0 e 30 |
| Compra de 3 | 2 | 2 | 0 | 3 | 12 e 18 |
| Reenvio da compra | 2 | 2 | 0 | 3 | 12 e 18 |
| Se Dara cancelar o restante | 2 | 0 | 2 | 3 | 12 e 18 |

A soma dos créditos fica em 30. A soma das quantidades permanece em 5. Somar as reservas ao estoque contaria as mesmas unidades duas vezes.

## 2. Trate três identificadores separadamente

1. **Pedido**. O par `(actor, request)` identifica a intenção. A sessão fornece o ator. Normalize os campos antes de comparar o conteúdo com o recibo. Quando a conexão cai, conserve a chave e o conteúdo até obter o resultado.
2. **Revisão do lote**. Abra a transação com `BEGIN IMMEDIATE`. Procure o recibo antes de validar a revisão. Em uma compra inédita, confira revisão, vendedor, capacidade e preço armazenado. Mova os valores, avance a revisão e grave recibo e evento antes de confirmar.
3. **Evento**. O painel insere o identificador em `consumed` e atualiza `totals` no mesmo compromisso local. Só depois envia o aceite. Se repetir o evento, a inserção não altera linhas e o consumidor confirma sem somar a venda novamente.

O ID de evento é local ao arquivo de origem. O laboratório conserva todas as linhas. Não misture bancos recém-criados com painéis antigos. Ao incluir mais mundos, use uma identidade de origem estável junto com o ID em todas as chaves de entrega. Antes de apagar recibos, defina até quando um cliente pode reapresentar pedidos e como rejeitar pedidos anteriores a essa janela.

## 3. Reproduza a disputa e a interrupção

Em [race.test.js](../examples/harbor/race.test.js), cada [comprador](../examples/harbor/buyer.js) tem sua conexão em uma thread. Os dois informam que leram a revisão 1 antes do sinal de partida. Apenas uma venda deve concluir. Quem perdeu pode encontrar o banco ocupado ou enxergar uma revisão vencida. Com os dois escritores parados, repetir o pedido perdedor deve produzir `STALE` e preservar os cinco créditos dessa pessoa.

O segundo teste encerra um processo filho com código 37, após gravar o painel e antes de confirmar a mensagem. O processo pai reabre os arquivos e encontra uma entrega repetida, receita 4 e uma unidade transferida. O ensaio cobre encerramento de processo. Falha física de armazenamento exige testes próprios.

| Falha | Evidência esperada | Decisão |
| --- | --- | --- |
| Inserção na fila aborta | Débito, baixa e recibo ausentes | Corrigir a gravação e repetir o mesmo pedido |
| Banco ocupado | A tentativa não adquiriu a escrita ou falhou ao confirmar | Limitar tentativas, espaçá-las fora do ciclo de jogo e consultar o recibo |
| Revisão vencida | Oferta diferente da visualizada | Atualizar e pedir confirmação para uma nova intenção |
| Painel aplica revisão 3 antes da 2 | Estoque na revisão 3, receitas das duas vendas | Somar cada evento novo e atualizar saldo só pela revisão mais alta |
| Painel indisponível | Fila pendente cresce | Retomar lotes pequenos e observar o ID pendente mais antigo |

## 4. Investigue em uma cópia consistente

Abra uma cópia do arquivo do mercado em modo de leitura. A demonstração apaga os arquivos temporários ao terminar. Para praticar, use o [exemplo do pacote](../packages/skymp-market/README.pt-BR.md) com caminho local próprio, encerre a conexão e abra outra sobre a cópia. As duas primeiras consultas e a conferência de chaves devem retornar zero linhas. A terceira mostra o atraso da entrega em número de eventos.

```sql
SELECT g.actor, g.sku, g.qty, coalesce(sum(l.remaining),0) AS reserved
FROM goods AS g LEFT JOIN lots AS l
  ON l.seller=g.actor AND l.sku=g.sku AND l.state='open'
GROUP BY g.actor,g.sku,g.qty
HAVING reserved > g.qty;

SELECT r.actor, r.request
FROM receipts AS r LEFT JOIN outbox AS o USING(actor,request)
WHERE o.id IS NULL;

SELECT count(*) AS pending, min(id) AS oldest FROM outbox WHERE sent=0;
PRAGMA foreign_key_check;
```

A consulta de reservas parte do estoque existente. Verifique também lotes sem estoque correspondente se importar arquivos de outra versão. Na restauração, mantenha um par coerente de bancos ou reconstrua o painel percorrendo todos os eventos preservados, inclusive os confirmados. `pending()` sozinho não reconstrói o passado. Separe o trabalho síncrono em um processo ou thread de serviço, meça a fila sob carga e mantenha o acesso ao arquivo restrito ao servidor.

## Referências de implementação

- [Node.js 22.14 · DatabaseSync](https://nodejs.org/download/release/v22.14.0/docs/api/sqlite.html)
- [SQLite · Transactions](https://www.sqlite.org/lang_transaction.html)
- [SQLite · Foreign keys](https://www.sqlite.org/foreignkeys.html)
- [AWS · Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
