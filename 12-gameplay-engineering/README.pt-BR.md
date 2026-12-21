# Engenharia de gameplay · um comando, quatro efeitos

[English](README.md) · [Outros sistemas de gameplay](systems.pt-BR.md) · [Código da oficina](../examples/workshop/README.pt-BR.md)

[Pedreira e ferramentas](quarry.pt-BR.md) · [Alquimia e atributos](effects.pt-BR.md) · [Masmorras e saques](ruins.pt-BR.md) · [Guildas e moradias](commons.pt-BR.md) · [Correio e mensageiros](mail.pt-BR.md)

O jogador pede duas pipas de papel. O clube cobra uma taxa e concede experiência de oficina. Um bom teste de aceitação é observar o que acontece quando o personagem tem material suficiente, mas poucos créditos. Espera-se que nenhum item seja consumido ou entregue, nenhum crédito mude de conta e nenhuma experiência seja concedida.

A [oficina](../examples/workshop/workshop.js) implementa o cálculo localmente. As propostas de hospedagem e armazenamento abaixo explicam como adaptá-lo. O exemplo funciona sem o jogo, sem servidor ativo e sem recursos privados.

## 1. Reproduza uma recusa

Com Node.js ≥22.14, rode `node examples/workshop/demo.js` na raiz do repositório. Salve este segundo experimento como `experiment.mjs` na raiz e execute `node experiment.mjs`. Remova o arquivo temporário antes de executar as verificações do acervo.

```js
import assert from 'node:assert/strict'
import { openWorkshop } from './examples/workshop/workshop.js'
import { workAtStation } from './examples/workshop/station.js'

const context = { role: 'paper-guide', station: 'club-table', inReach: true, supervisingXp: 12 }
const order = { id: 'flight1', recipe: 'paper-kite', count: 2, revision: 0 }
const a = workAtStation(openWorkshop(), order, context)
const retry = workAtStation(a, order, context)
assert.equal(a, retry)
const next = { ...order, id: 'flight2', revision: 1 }
assert.throws(() => workAtStation(a, next, context), /INSUFFICIENT_BALANCE/)
const b = workAtStation(a, { ...next, count: 1 }, context)
assert.deepEqual([a.revision, b.revision, a.xp, b.xp], [1, 2, 16, 24])
```

O segundo pedido aceito modifica uma solicitação recusada. Aqui funciona porque só pedidos concluídos deixam recibos. Se a sua aplicação guardar também as falhas, gere outro identificador ao mudar o conteúdo.

## 2. Defina quem controla cada dado

| Responsável | Dados | Decisão |
| --- | --- | --- |
| Cliente | `id`, `recipe`, `count`, `revision` | Propor uma ação sobre a última versão observada. |
| Adaptador da sessão | Personagem, bancada atual, distância, profissão | Determinar quem pode agir e onde. |
| Catálogo do servidor | Insumos, produtos, taxa, XP, lote máximo | Calcular os efeitos com uma versão fixa. |
| Camada de persistência | Pilhas, saldos, XP acumulado, versão, recibos | Decidir qual gravação prevalece e qual resposta repetir. |
| Interface | Resultado confirmado e revisão atual | Mostrar quantidades aceitas e corrigir telas desatualizadas. |

Mantenha o catálogo imutável durante cada comando. Em uma atualização sem reinício, compile a nova versão por completo antes de substituir a referência ativa. Inclua a versão do catálogo na cotação enviada pelo servidor e rejeite uma cotação expirada antes de cobrar. O exemplo com quatro campos usa um catálogo fixo. A aplicação que usar versões deve validar os dados adicionais separadamente.

## 3. Inventário e receitas

[compileBook e planCraft](../packages/skymp-crafting/README.pt-BR.md) conferem se a aritmética do maior lote autorizado é segura. Duas pipas consomem quatro folhas e duas linhas. Cada lote exige todos os insumos de uma vez. Se uma receita consome um molde reutilizável e o devolve, fabricar dez unidades no mesmo lote exige dez moldes. Para uma ferramenta compartilhada, prefira verificar a presença dela na estação e aplicar uma regra de desgaste separada.

[exchange](../packages/skymp-inventory/README.pt-BR.md) desconta todos os materiais de uma cópia, adiciona os produtos e confere a capacidade final. Assim, uma bolsa cheia pode trocar três insumos por uma unidade. O produto recebido jamais financia a própria fabricação. Confira a igualdade a seguir para cada chave de item.

```text
quantidade final = quantidade inicial − consumo + produção
```

Uma pilha reúne unidades equivalentes. Uma ferramenta com nome próprio, dano ou dono individual precisa de um identificador de instância e de uma restrição que garanta um único local atual. Em uma transferência, valide o proprietário e a capacidade do destino na mesma gravação. Se o jogo usa peso, adote uma unidade inteira consistente e confira o limite antes de confirmar.

**Exercício com o catálogo.** Represente cada receita por um vetor de variações líquidas por item. Some os vetores ao longo de um possível ciclo. Se todos os materiais iniciais voltam e ainda sobram mercadorias negociáveis, revise preço e acesso. Considere taxas, desgaste e tempo de espera antes de concluir que há lucro. O compilador de receitas só valida a forma dos dados e os cálculos.

## 4. Profissões e progressão

[workAtStation](../examples/workshop/station.js) exige a função `paper-guide`, a bancada `club-table`, o booleano `inReach` verdadeiro e pelo menos 12 pontos de experiência em supervisão. O servidor determina os quatro fatos. Ao fechar o menu, invalide permissões temporárias. Um menu aberto por si só é insuficiente para comprovar proximidade. Confira sala e alcance ao processar a solicitação.

O XP de supervisão controla o acesso. O XP da oficina mede a prática. Separar os dois evita uma exigência circular em que o único treino disponível já depende de treinamento prévio. O [módulo de progressão](../packages/skymp-progression/README.pt-BR.md) trabalha com marcos acumulados. Receber 16 pontos partindo de zero cruza os marcos 6 e 15. Se ambos desbloquearem recompensas, registre as duas na mesma transação do XP. Mantenha uma chave única por personagem, versão da curva e nível. O personagem no nível máximo ainda pode acumular pontos.

Ao revisar uma curva, simule o nível antigo e o novo de cada jogador antes de publicar. Defina como tratar benefícios já retirados e desbloqueios pendentes. Grave a versão da migração para que uma segunda execução preserve os resultados anteriores.

## 5. Economia e gravações compartilhadas

[transfer](../packages/skymp-economy/README.pt-BR.md) move créditos entre duas contas existentes. Uma taxa creditada ao clube conserva o total em circulação. Retirar créditos de circulação exige uma política separada e auditável. O visitante começa com dez créditos e o clube com zero. Depois de duas pipas, os saldos são quatro e seis.

Use a menor unidade monetária inteira e confira os [limites seguros de inteiros](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger) ao converter dados. Valide inteiros de banco que admitem valores superiores antes de convertê-los para números JavaScript. Na demonstração existe um visitante. Em um servidor multiplayer, muitos visitantes podem pagar o mesmo clube simultaneamente. Conferir só a revisão do visitante pode fazer uma atualização do saldo compartilhado sobrescrever outra.

Um adaptador PostgreSQL pode seguir o fluxo abaixo. Esta integração fica fora da demonstração local.

1. Vincule o personagem à sessão autenticada. Abra uma transação. Serialize as gravações do personagem e do clube em ordem consistente ou use atualizações condicionais em **todos** os recursos alterados.
2. Busque um recibo por personagem e identificador de operação. Se encontrar, compare os campos normalizados, incluindo a versão do catálogo. Devolva o resultado gravado somente quando tudo coincidir. Conteúdos diferentes geram conflito.
3. Leia os registros atuais e valide permissões, revisão da cotação e catálogo. Execute as funções puras sobre esses registros. Mantenha os novos estados privados até a confirmação.
4. Aplique gravações condicionais. O exemplo abaixo pressupõe uma tabela de personagens com dados JSONB. Vincule os parâmetros pelo driver de banco. Se nenhuma linha voltar, a versão esperada estava indisponível. Desfaça todas as alterações relacionadas, recarregue e confira o recibo.
5. Insira o recibo único e um registro de entrega pendente na mesma transação. Se duas operações disputarem a chave única, desfaça a perdedora e recupere o recibo vencedor. Confirme o sucesso ao jogador depois do commit.

```sql
UPDATE workshop_actor
SET payload = $3::jsonb, revision = revision + 1
WHERE actor_id = $1 AND revision = $2
RETURNING revision;
```

O SQL altera apenas uma linha de personagem. Aplique o mesmo controle de concorrência ao saldo compartilhado do clube. Mantenha o registro do clube fora dos dados individuais. Consulte a documentação do PostgreSQL sobre [atualizações condicionais](https://www.postgresql.org/docs/current/sql-update.html), [isolamento de transações](https://www.postgresql.org/docs/current/transaction-iso.html), [ordem de bloqueios](https://www.postgresql.org/docs/current/explicit-locking.html) e [restrições de unicidade](https://www.postgresql.org/docs/current/ddl-constraints.html).

## 6. Recuperação e aceitação

Escolha uma fonte de verdade por recurso. Se o banco controla o inventário, o adaptador pode refletir no jogo o estado confirmado. Quando houver falha depois do commit, recarregue a última revisão e reconcilie a representação antes de aceitar novos comandos. Repetir uma entrega aditiva sem conferir o estado pode duplicar itens. Preserve a pendência até confirmar a sincronização. Se o jogo controla o inventário, as alterações externas ficam fora da transação SQL. Defina reservas e compensações ou recuse a operação até ser possível reconciliar os estados.

| Falha a reproduzir | Resultado esperado | Cobertura |
| --- | --- | --- |
| Repetir o pedido mais recente | Mesmo resultado, uma cobrança | [Testes da oficina](../examples/workshop/workshop.test.js) |
| Mesmo identificador com outra quantidade | Conflito | Testes da oficina |
| Falha no pagamento ou XP | Bolsa e saldos originais intactos | Testes da oficina |
| Profissão ausente, bancada errada ou experiência insuficiente | Recusa antes da troca | [Testes da bancada](../examples/workshop/station.test.js) |
| Duas sessões usam a mesma revisão | Uma confirma e a outra recarrega | Requer teste no servidor |
| Gravação concluída sem resposta ao cliente | Recibo vence após reconexão | Requer teste de persistência |
| Clube recebe taxas simultâneas | Cada taxa aceita entra uma vez | Requer teste de concorrência |

Rode `node --test examples/workshop/workshop.test.js examples/workshop/station.test.js` para validar a parte local ou `npm test` para testar todo o repositório. Registre categoria de recusa, versão do catálogo, identificador de operação e mudança de revisão. Acompanhe repetições e entregas pendentes separadamente. Muitas revisões antigas em pouco tempo podem indicar uma interface desatualizada.
