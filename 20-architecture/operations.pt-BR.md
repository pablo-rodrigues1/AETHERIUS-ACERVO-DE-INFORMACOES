# Operação do controle de entrada por revisão

[Arquitetura](README.pt-BR.md) · [English](operations.md) · [Execute o exemplo](../examples/operations/README.pt-BR.md)

Um moderador pausa novas entradas durante a manutenção de uma região. Os jogadores atuais continuam conectados. O exemplo implementa o comando administrativo localmente. Uma implantação ainda precisa da integração com a entrada de jogadores, de um provedor de identidade, de persistência e de um painel de operação.

## Defina quais operações precisam ser consistentes entre si

O serviço responsável mantém um registro por região. Um operador lê `{ revision, value }` e envia o booleano desejado com a revisão exibida. O servidor identifica o papel e a região pela sessão. Aplica a política, valida o booleano e compara a revisão na mesma operação que grava o registro. Devolva a revisão aceita ao operador. Quem estiver com uma cópia desatualizada deve recarregar antes de decidir se a mudança ainda faz sentido.

| Etapa | Responsável | Sinal para recuperação |
| --- | --- | --- |
| Inicialização | [Configuração](../packages/skymp-config/README.pt-BR.md) | Campos desconhecidos ou inválidos interrompem o início |
| Comando | [Política de papéis](../packages/skymp-permissions/README.pt-BR.md) | A recusa mantém a revisão gravada |
| Gravação | [Gerenciador de estado](../packages/skymp-state-manager/README.pt-BR.md) | Um conflito informa as revisões esperada e atual |
| Apresentação | [Barramento de eventos](../packages/skymp-event-bus/README.pt-BR.md) | As falhas são contadas após as demais entregas |
| Telemetria | [Registro estruturado](../packages/skymp-logger/README.pt-BR.md) | Uma falha do destino precisa ser visível independentemente da entrada |

Defina o momento em que a admissão se torna efetiva. Para um fechamento estrito, consulte o estado e reserve a vaga na mesma operação serializada. Uma consulta seguida de reserva assíncrona separada abre uma janela para o fechamento. Defina políticas específicas para sessões ativas, reconexões e exceções da equipe. Se o serviço estiver indisponível, deixe novas admissões pendentes ou recusadas conforme uma regra documentada.

## Reproduza uma inversão de entregas

O barramento executa os assinantes em sequência dentro de uma emissão. Uma segunda emissão pode terminar antes. Este exercício ESM atrasa um registro e observa a ordem em que a tela receberia as mudanças. Execute na raiz com `node --input-type=module` pela entrada padrão.

```js
import { createGate } from './examples/operations/index.js'

let resume
const wait = new Promise(resolve => { resume = resolve })
const seen = []
const gate = createGate({
  sink: line => JSON.parse(line).data.revision === 2 ? wait : undefined,
  notify: ({ revision }) => seen.push(revision)
})

const first = gate.set(['operator'], { expected: 1, open: true })
await gate.set(['operator'], { expected: gate.read().revision, open: false })
resume()
await first
console.log(seen, gate.read()) // [3, 2] { revision: 3, value: { open: false } }
```

O estado gravado mais recente indica entrada fechada. Uma tela que aceitasse a última mensagem recebida exibiria entrada aberta. Guarde a última revisão aplicada por região e descarte cópias anteriores. Após uma reconexão, busque o estado completo no serviço responsável. Se usar contadores locais, reinicie a comparação após confirmar a reinicialização do serviço. Para projeções de longa duração, persista um identificador de geração. O contador do exemplo abrange várias chaves. Saltos de numeração isolados não comprovam perda de mensagens.

## Migre para um banco compartilhado

Este exercício PostgreSQL usa tabelas temporárias em uma sessão nova. É uma proposta de migração que exige validação no banco. A demonstração JavaScript continua em memória. A [atualização condicional](https://www.postgresql.org/docs/current/sql-update.html) e a inclusão da mudança na fila formam um único comando. Em [Read Committed](https://www.postgresql.org/docs/current/transaction-iso.html), uma atualização concorrente reavalia a condição na linha modificada após a confirmação da transação conflitante.

```sql
CREATE TEMP TABLE gate (
  region text PRIMARY KEY,
  is_open boolean NOT NULL,
  revision bigint NOT NULL CHECK (revision > 0)
);
CREATE TEMP TABLE pending_change (
  region text NOT NULL,
  revision bigint NOT NULL,
  is_open boolean NOT NULL,
  PRIMARY KEY (region, revision)
);
INSERT INTO gate VALUES ('harbor', false, 1);

PREPARE set_gate (text, bigint, boolean) AS
WITH changed AS (
  UPDATE gate
     SET is_open = $3, revision = revision + 1
   WHERE region = $1 AND revision = $2
   RETURNING region, revision, is_open
)
INSERT INTO pending_change (region, revision, is_open)
SELECT region, revision, is_open FROM changed
RETURNING region, revision, is_open;

EXECUTE set_gate('harbor', 1, true);
EXECUTE set_gate('harbor', 1, false);
SELECT * FROM pending_change;
DEALLOCATE set_gate;
```

O resultado esperado é uma linha na fila para a revisão 2. Se a segunda execução não retornar linhas, a região estava ausente ou a revisão divergiu. Uma falha na inclusão em fila também desfaz a atualização. Em produção, adote tabelas permanentes. Mantenha a revisão crescente entre reinicializações e evite reutilizar o mesmo identificador de região.

Um processo lê as pendências, envia as mensagens, registra confirmações e repete tentativas após erros transitórios. Uma falha após o envio e antes da confirmação pode gerar duplicatas. Os consumidores devem deduplicar por região e revisão. Use um identificador de solicitação e um recibo persistente caso o operador precise recuperar o resultado exato após perder a conexão. Consulte o [padrão de caixa de saída transacional](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).

## Simule a recuperação

1. Inicie duas edições com a mesma revisão. Confira uma mudança aceita, um conflito e um evento.
2. Desconecte o destino dos registros. Confira se o estado continua legível e a resposta indica `delivered: false`. A demonstração informa apenas a contagem. Para repetir envios, persista a fila e o estado por destino.
3. Atrase a primeira notificação como no exercício. Verifique se o painel ainda exibe a revisão 3 depois de receber a revisão 2.
4. Reinicie o processo. A demonstração volta ao padrão configurado. Uma implantação persistente deve ler a revisão gravada antes de aceitar novos jogadores.
5. Reverta um fechamento acidental gravando o booleano anterior sobre a revisão mais recente. Preserve a nova revisão e o histórico. Acompanhe separadamente recusas, conflitos, idade da pendência mais antiga e atraso dos consumidores.
