# Arquitetura de referência para um servidor SkyMP independente

[English](README.md) · [Catálogo de bibliotecas](../packages/README.pt-BR.md) · [Controle de entrada](operations.pt-BR.md)

[Percursos e laboratórios](../examples/README.pt-BR.md)

Construa um servidor pequeno em torno de uma ação que possa acompanhar do início ao fim. Aqui a ação é fabricar uma pipa de papel. A [oficina local](../examples/workshop/README.pt-BR.md) executa a regra, o [projeto inicial](../templates/skymp-server-starter/README.pt-BR.md) demonstra a comunicação com o jogo por um aviso simples e o [teste de reinício](../tests/replay.test.js) combina a regra com persistência local. São programas separados. Ligar a oficina ao jogo é um exercício de integração.

```mermaid
flowchart TD
  P["Client / Cliente"] -->|intent| H[GameMode]
  H --> V{"Session + policy"}
  V -->|denied| X["Reconcile / Corrigir"]
  V -->|ok| D["Domain / Regras"]
  D --> R{"Commit"}
  R -->|conflict| X
  R -->|ok| O["Receipt + outbox"]
  O --> S["Owner view"]
  O --> N["Public view"]
  S --> P
  X --> P
```

## Teste cada componente

```sh
node templates/skymp-server-starter/demo.cjs
node examples/operations/index.js
node examples/workshop/demo.js
node examples/expedition/demo.js
node examples/storage/demo.js
node --test tests/replay.test.js
```

| Programa | O que observar | Integração pendente |
|---|---|---|
| Projeto inicial | Uma gravação, repetição ignorada e argumento inesperado recusado | Vínculo real do ator, entrada, saída e visibilidade exclusiva do dono |
| Controle de entrada | A revisão avança e o aviso ocorre após a mudança | Mapear identidade para cargos e integrar a admissão |
| Oficina | Duas pipas custam seis créditos e repetir não muda o resultado | Conferir proximidade da estação e confirmar todos os efeitos juntos |
| Expedição | Reconectar preserva a vida e invalida a conexão antiga | Criar e sincronizar atores reais em uma instância isolada |
| SQLite | Abrir a cópia restaura a revisão anterior | Restaurar todo o serviço e reconciliar as mudanças posteriores |
| Repetição | Duas entregas abrem o armazenamento separadamente e debitam só uma vez | Usar um gerenciador de transações comum entre máquinas |

## Integre uma ação de ponta a ponta

1. **Receber.** Crie um evento com nome próprio. Consulte as [ligações do motor](../09-server-development/README.pt-BR.md) antes de definir o formato da mensagem. No adaptador, associe o remetente à sessão atual e à identidade persistente do personagem. Restrinja os IDs temporários do motor ao adaptador. Recuse dados excessivos ou inesperados antes de carregar o estado.
2. **Decidir.** Determine a estação e o cargo no servidor. Chame [workAtStation](../examples/workshop/station.js) com um pedido de quatro campos. Preços e resultados ficam fora do pedido. Uma falha deve preservar o registro original para corrigir a tela do dono. Mantenha a regra independente de `mp` para reproduzir o caso em Node.
3. **Confirmar.** A demonstração reúne um visitante e um clube no mesmo registro. Um clube compartilhado exige coordenação entre visitantes. Leia as versões das contas e do inventário e grave os dois saldos, pilhas, XP, recibo estável e evento de saída na mesma transação. Crie uma chave única por personagem, operação e pedido. Compare os campos normalizados antes de repetir o resultado. Reutilizar a chave com dados diferentes gera conflito.
4. **Entregar.** Envie recibo e versão atual ao dono. Aos observadores próximos e autorizados, envie apenas o evento curto da animação. Se o processo parar após gravar e antes de entregar, a fila de saída continua pendente. Um trabalhador tenta novamente pelo ID do evento. O receptor deve reconhecer repetições sem multiplicar efeitos. Após reconectar, o jogador solicita o estado do servidor.
5. **Recuperar.** Um cliente defasado exibe a última versão confirmada antes de enviar outra ação. Se o banco estiver ocupado, limite as tentativas. Se o resultado de uma escrita for desconhecido, consulte o recibo antes de tentar de novo. A ausência de recibo após reversão exige tratamento diferente de uma resposta perdida no transporte.

## Execução e armazenamento

Mantenha as chamadas ao motor na thread e no ambiente responsáveis por elas. Um cálculo puro pode rodar à parte com um estado de tamanho limitado, prazo e versão esperada. Confira a sessão e a versão de novo antes de aplicar o resultado. Limite a fila por ator. Serialize as ações do personagem e use restrições do banco nos objetos compartilhados. Meça com o [guia de desempenho](../17-performance/README.pt-BR.md) antes de dividir serviços.

Um arquivo local serve para estados pouco frequentes de um editor. Eventos em memória desaparecem quando o processo termina. Uma transação no banco consegue vincular um recibo à atualização de saldo. Uma chamada externa ao motor fica fora da transação SQL. Para itens do jogo, escolha um único inventário oficial e defina como conferir resultados incertos. Nunca credite de forma independente uma bolsa no SQL e um recipiente no jogo.

## Antes de aprovar uma versão

Registre em conjunto as revisões do motor, cliente, arquivos de dados, ordem de carregamento, catálogo e esquema. Teste com duas identidades locais. Reconecte o dono durante uma ação pendente, observe a tela do outro jogador, interrompa a entrega, restaure uma cópia em outra pasta e demonstre que a versão anterior consegue ler o estado esperado. Registre a revisão exata e as pendências. Consulte [rede](../11-networking/README.pt-BR.md), [implantação](../18-devops/README.pt-BR.md) e [testes](../19-testing/README.pt-BR.md).
