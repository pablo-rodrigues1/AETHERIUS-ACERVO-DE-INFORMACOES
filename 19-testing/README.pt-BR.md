# 19 · Teste de mudanças multiplayer em condições de falha

[Português](README.pt-BR.md) · [English](README.md)

Comece por uma propriedade observável. Repetir o comando deve produzir uma única alteração confirmada por ator e ID de pedido, mesmo se a resposta se perder. O teste local cobre esse protocolo em um único banco. Carregamento nativo, transporte e experiência real dos jogadores exigem evidências próprias.

## Reproduza as verificações automatizadas

Use uma instalação independente de Node.js com SQLite na raiz do repositório. O primeiro comando mostra o ambiente real. O segundo executa a suíte completa de persistência. O terceiro isola a interrupção da transação. Na última execução, apenas os testes correspondentes devem rodar.

```sh
node -p "JSON.stringify({node:process.version,platform:process.platform,sqlite:process.versions.sqlite})"
node --test examples/storage/storage.test.js
node --test --test-name-pattern="receipt failure" examples/storage/storage.test.js
```

Os [testes](../examples/storage/storage.test.js) usam arquivos temporários por caso. Uma transação de gravação aberta provoca contenção de forma determinística, sem depender do tempo de esperas arbitrárias. Um gatilho de teste interrompe a inserção de recibo após a atualização provisória. O teste confere se o total permanece inalterado e se a repetição efetua a primeira escrita bem-sucedida.

| Risco | Estímulo controlado | Observação exigida |
|---|---|---|
| Resposta perdida | Reabra e repita um comando após uma segunda mudança. | O recibo histórico retorna e o estado mais recente é preservado. |
| Correlação errada | Mantenha a chave e altere a quantidade ou revisão esperada. | O recibo original permanece válido. O comando alterado falha. |
| Entrada inválida | Forneça frações, resultado negativo ou identificadores malformados. | Nenhum estado é criado. |
| Dois gravadores | Segure uma transação de escrita em outra conexão. | Erro de ocupação e sucesso após liberação e nova tentativa. |
| Decisão desatualizada | Duas conexões enviam alterações distintas para a revisão zero. | Exatamente uma revisão é confirmada. |
| Danos no backup | Altere totais de uma cópia ou forneça arquivo parcial. | A verificação rejeita a cópia antes do uso. |
| Esquema divergente | Forneça tabelas alheias ou versão futura. | A abertura falha sem rebaixar a versão automaticamente. |

## Planeje a aceitação em jogo

Use duas contas de teste autorizadas em um mundo isolado e um adaptador sob seu controle. O roteiro abaixo é manual para sua própria integração. O contador independente não se conecta ao jogo.

1. Fixe versões e comece com dados conhecidos. Confira se ambos os clientes veem a revisão esperada da sala.
2. Faça A executar uma ação permitida. Observe a revisão confirmada em A e B. Suprima a primeira resposta em um adaptador de teste e repita o mesmo pedido. Conte recibos e efeitos visíveis separadamente.
3. Retire a função de B com o menu ainda aberto. Confira se a ação seguinte de B é recusada e se nenhuma revisão é criada. Restaure a função de teste.
4. Desconecte A, altere o estado por B e reconecte A. Confirme que A descarta dados antigos e recebe a visão autorizada mais recente.
5. Reinicie o serviço isolado de forma controlada. Confira ambos os clientes, a quantidade de recibos e a revisão restaurada. Repita com uma [cópia de recuperação](../18-devops/README.pt-BR.md) e registre o ponto exato de restauração.

## Registre evidências reproduzíveis

Para cada falha, guarde os menores dados sintéticos que a reproduzam, comando exato, commit, sistema, runtime, resultado esperado e observado e ID de correlação sanitizado. Repita o caso após a correção e depois a suíte completa. Registre `aprovado`, `falhou` ou `não verificado` por ambiente. Mantenha experimentos de tempo instáveis no [relatório de desempenho](../17-performance/README.pt-BR.md), separados das verificações determinísticas. Uma reversão provocada no SQLite não simula perda de energia nem falha física.

[Node test runner](https://nodejs.org/download/release/v22.14.0/docs/api/test.html) · [SQLite transactions](https://sqlite.org/lang_transaction.html) · [SQLite checks](https://sqlite.org/pragma.html)
