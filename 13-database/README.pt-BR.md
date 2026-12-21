# 13 · Persistência de comandos multiplayer

[Português](README.pt-BR.md) · [English](README.md)

[Mercado de consignação](market.pt-BR.md)

O jogador confirma uma ação, perde a conexão e tenta de novo. O servidor precisa responder a duas perguntas independentes. O comando foi confirmado? Qual é o estado atual? Um único horário `lastSavedAt` não responde às duas. O [laboratório SQLite](../examples/storage/README.pt-BR.md) implementa um protocolo didático para um contador genérico. Execute com Node.js independente, fora do processo do jogo.

```sh
node examples/storage/demo.js
node --test examples/storage/storage.test.js
```

## Delimite a gravação

`counters` mantém um estado materializado por `owner` estável. `receipts` guarda cada mudança aceita. A chave primária `(owner, request)` atribui um significado único à operação. O índice único separado `(owner, revision)` ordena as gravações. A chave estrangeira vincula o histórico ao contador atual. Para personagens com vários recursos, inclua mundo, personagem e recurso no escopo de ambas as chaves. Evite IDs de conexão transitórios que possam ser reutilizados após a saída.

1. Autentique e autorize a ação. Valide a solicitação e derive a quantidade no servidor.
2. Obtenha a transação de gravação com `BEGIN IMMEDIATE`. Deixe chamadas de rede fora dela.
3. Consulte o recibo **antes** de comparar revisões. Uma repetição idêntica recupera o resultado original. Alterar os dados sob a mesma chave gera erro.
4. Para um novo pedido, compare a revisão esperada, verifique o intervalo resultante e atualize o contador. Insira o recibo na mesma transação.
5. Confirme a transação antes de responder. Se uma escrita falhar, reverta. Uma resposta perdida permite repetir a chave e os parâmetros originais.

## Concilie uma cópia fechada

Execute estas consultas no esquema do laboratório em um cliente SQLite. Espere `ok` e nenhuma linha nas duas verificações seguintes. O verificador completo também confere o saldo acumulado em cada revisão. Um arquivo íntegro ainda pode conter saldos logicamente incorretos.

```sql
PRAGMA integrity_check;
PRAGMA foreign_key_check;
SELECT c.owner, c.total, c.revision
FROM counters c LEFT JOIN receipts r ON c.owner = r.owner
GROUP BY c.owner, c.total, c.revision
HAVING c.total <> coalesce(sum(r.delta), 0)
   OR c.revision <> count(r.request)
   OR c.revision <> coalesce(max(r.revision), 0);
```

## Resolva conflitos explicitamente

| Resultado | Conduta |
|---|---|
| `STALE_REVISION` | Consulte o estado atual. Peça confirmação do usuário diante de uma decisão alterada antes de criar outro pedido. |
| `REQUEST_CONFLICT` | Rejeite a reutilização. Descubra onde o cliente perdeu o comando original. |
| `SQLITE_BUSY` | Limite as tentativas por prazo e use esperas crescentes no chamador. A repetição imediata bloqueia outras sessões. |
| `HISTORY_MISMATCH` | Isole a cópia. Compare com um backup anterior e concilie as mudanças ausentes. |

## Adapte à implantação

SQLite serializa gravações. Mantenha o arquivo em armazenamento local. O laboratório usa o diário de reversão padrão em arquivos novos e solicita `synchronous=FULL`. Ao avaliar WAL, confira a versão incluída do SQLite nos alertas atuais do projeto, mantenha conexões no mesmo host e meça os checkpoints com leituras longas. Copiar só o arquivo principal ativo pode perder dados confirmados. Use uma cópia consistente e ensaie a [recuperação](../18-devops/README.pt-BR.md).

Para efeitos externos, grave uma entrega pendente junto com a alteração de estado, envie após a confirmação e deduplique no receptor pelo ID de entrega. Uma queda após o envio e antes da baixa pode repetir a entrega. Preserve os registros de deduplicação pelo menos pelo prazo de repetição e recuperação. Para migrações, teste uma cópia, exija a `user_version` anterior exata, aplique a mudança de esquema e de versão em conjunto e verifique antes de reabrir escritas. O laboratório rejeita esquemas desconhecidos.

[Node SQLite](https://nodejs.org/download/release/v22.14.0/docs/api/sqlite.html) · [Transactions](https://sqlite.org/lang_transaction.html) · [PRAGMA](https://sqlite.org/pragma.html) · [WAL](https://sqlite.org/wal.html) · [VACUUM INTO](https://sqlite.org/lang_vacuum.html) · [SQLite file safety](https://www.sqlite.org/howtocorrupt.html)
