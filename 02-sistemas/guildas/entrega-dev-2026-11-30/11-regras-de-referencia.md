---
titulo: Uso correto das regras de referência H1
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Uso correto das regras de referência H1

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Limite e propósito

`src/extension-rules.js` é CommonJS sem dependências. Os testes H1 verificam regras de negócio puras e entradas/saídas imutáveis. **Não é serviço instalado no SkyMP** e não deve ser ligado diretamente a pedidos de clientes, sem identidade e transação. Todos os parâmetros de autoridade (`guardHold`, `isCurrentMember`, grupo, posição válida) têm de vir dos adapters de servidor dentro da operação final.

```js
const rules = require('./src/extension-rules');
const p0 = rules.policy('mages', activationTime, amountConfiguredByLeader);
const quote = rules.quote(p0, 'whiterun', serverTime);
// Na transação durável, depois de validar guarda/local/saldo/revisão:
const result = rules.settle(p0, {
  guardHold: authenticatedGuard.hold, holdId: 'whiterun',
  amount: quote.total, now: serverTime
});
// Persistir result.policy + débito de ouro + crédito de tesouro + audit/outbox
// juntos, sob lock/CAS. A função NÃO aplica nenhum desses efeitos.
```

## API e responsabilidades do adapter

| Export | Entrada/resultado | O que falta fora da função |
|---|---|---|
| `WEEK`, `HOLDS` | Constantes de calendário/chaves canônicas encontradas | Mapeamento do domínio público, sem alias arbitrário |
| `policy(guild,epoch,amount)` | Política inicial só das três oficiais | Líder autorizado, schema/armazenamento durável |
| `rate(policy,amount,now)` | Taxa entra no próximo período | Auditoria, revisão/lock e validação de liderança |
| `quote(policy,hold,now)` | Faturas vencidas, total e cooldown | Saldo/posição/identidade reais, expiração da cotação |
| `settle(policy,args)` | Nova política e crédito calculado; nega total errado | Débito/crédito/recibo/faturas em transação única |
| `claim(call,args)` | Estado CLAIMED e t+10s, só membro atual/OPEN não expirado | CAS em banco; dois candidatos sobre snapshot antigo não são exclusão real |
| `materialize(call,args)` | Estado COMPLETED só vencedor atual após prazo | ACK de carga/posição real, teleporte seguro e outbox |
| `audience(origin,players,unitsPerMeter)` | IDs na mesma instância/célula <=5m | Snapshot autêntico, calibração, envio de blackout com deadline |
| `cleanWithdrawal(entries,quantity)` | Quantidade limpa/estoque roubado remanescente, preserva variantes | Cargo, ponto central, seleção de stack, projeção ownership nativa, journal |
| `placement(args)` | Saldos materiais após custos agregados | Receita do servidor, autoridade grupo, colisão/terreno, commit/spawn |

`cleanWithdrawal` espera uma **seleção homogênea/autorizada de pilhas**; não decide item por preço/nome nem escolhe aleatoriamente todo inventário. A identidade histórica `provenance` permanece no item e a projeção limpa remove somente ownership de roubo da instância. Traduzir para os metadados reais do addon; não apagar ownership alheio/quest/bound. Operações de livro assinado continuam preservando `bookId`/edição no extra data.

Limite de 10.000 períodos na cotação é barreira explícita de migração/overflow, não perdão de dívida: retorna erro e exige revisão assistida. O JSON/SQL do host deve validar tipos/schema e coerência das taxas/faturas recuperadas antes de chamar a função. O relógio usado é do servidor com política de rollback documentada; não passar `Date.now()` vindo do cliente.

## Transação, CAS e outbox em pseudocódigo

```js
await database.serializable(async tx => {
  const actor = await identity.lockCurrent(tx, session);
  const operation = await receipts.find(tx, actor.characterId, requestId);
  if (operation) return operation.result;
  const row = await calls.lock(tx, callId);
  const next = rules.claim(row, {
    memberId: actor.internalNumericId,
    isCurrentMember: await membership.current(tx, actor, 'brotherhood'),
    now: clock.authoritativeNow()
  });
  // UPDATE ... WHERE revision=row.revision AND state='OPEN'; affectedRows===1
  await calls.compareAndSwap(tx, row, next);
  await outbox.enqueueUnique(tx, 'ritual-claimed', next.id, next);
  await receipts.insert(tx, actor.characterId, requestId, next);
});
```

Os objetos `database/identity/calls/receipts/outbox` do exemplo são **interfaces a implementar**, não exports deste pacote. Nunca copiar esse pseudocódigo e anunciar transação pronta sem ligá-lo ao banco e ao journal reais.

## Testes incluídos e extensão

`tests/handoff.test.js`: dívida exata/acumulada e taxa histórica; Holds independentes; cooldown; claim/materialização; raio/instância; preservação de metadados na lavagem; grupo/custos duplicados/posição; ponte Ferreiro+filiação com autoridade ausente/assíncrona/revogação. Os testes da ponte rodam com fake host, não com o Core oficial.

O próximo dev acrescenta testes de banco com dois writers, crash injection antes/depois dos recibos e ensaios de addon/cliente. Suíte pura passando não testa a atomicidade, a mão do inventário, o menu L ou o efeito visual. Os casos esperados estão no [roteiro de aceite](08-testes-e-aceite.md).
