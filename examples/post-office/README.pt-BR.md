# Laboratório de mensageiros com dois balcões

[English](README.md) · [Pacote postal](../../packages/skymp-mail/README.pt-BR.md) · [Projeto](../../12-gameplay-engineering/mail.pt-BR.md)

Juno posta uma carta no cais. Spar assume a rota e viaja ao salão. Elva retira o envelope. A [demonstração](demo.js) envia duas cópias do mesmo pedido de depósito com um [relógio virtual](../../packages/skymp-test-kit/README.pt-BR.md).

## Execução

Rode estes dois comandos na raiz do repositório com Node 22.14+. O primeiro exibe o JSON abaixo. O segundo executa os testes unitários e de integração.

```sh
node examples/post-office/demo.js
node --test examples/post-office/counter.test.js packages/skymp-mail/index.test.js
```

```json
{"station":"hall","copies":2,"counterVersion":3,"letters":1,"status":"received","paragraphs":2,"signed":true}
```

O autor gera a versão 1. A reserva pelo mensageiro avança para 2. Os dois depósitos devolvem o mesmo recibo da versão 3. Elva então retira a versão 4. A demonstração exibe quantidades e a presença da assinatura, sem imprimir o texto no console.

## Entenda o adaptador do servidor

[createCounter()](counter.js) devolve `open(actor, station)` para o **código confiável do servidor**. Abrir um balcão substitui a visita anterior daquele personagem. Fechar uma visita antiga preserva a nova. Chame `close()` na desconexão, ao sair do alcance ou ao fechar o menu. Todos do elenco fictício recebem no mesmo destino. Adapte essa escolha antes de adicionar novas cidades.

| Visita | Comandos | Motivo para recusa |
|---|---|---|
| `dock` | `send`, `take`, `release`, `collect` para devoluções | Apenas o autor recupera a devolução aqui. |
| `hall` | `deliver`, `return`, `collect` para chegadas | Só o destinatário retira a correspondência recebida. |

`board()` e `inbox()` fornecem cópias dos dados permitidos. `read(id)` requer visita ativa e permissão. Os [testes de integração](counter.test.js) exercitam as regras dos balcões e as visitas encerradas. O adaptador opcional `renderLetter` usa o DOM. O teste usa um documento simulado e dispensa navegador e jogo.

**Experimento.** Aumente o segundo atraso, avance até a primeira entrega, deixe Elva retirar e então entregue a cópia atrasada. Confira se Spar recebe o recibo original enquanto Elva conserva uma única carta recebida. O teste chamado “a repeated deposit and collection” demonstra essa ordem.
