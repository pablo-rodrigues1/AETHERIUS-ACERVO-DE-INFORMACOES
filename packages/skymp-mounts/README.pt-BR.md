# Vagas do estábulo e autorização temporária de montarias

[English](README.md) · [TypeScript](index.d.ts) · [Laboratório da caravana](../../examples/caravan/README.pt-BR.md) · [Projeto de rede](../../11-networking/leases.pt-BR.md)

Atribua cada vaga do estábulo a um único servidor responsável. O cavaleiro chama um animal de carga, troca de região e depois o guarda. Uma cena ainda pode confirmar uma criação antiga após a saída do cavaleiro. A função de transição identifica exatamente qual ator antigo remover.

Rode `node --test` nesta pasta com Node.js 22.14+. Salve o exemplo ao lado de `index.js` como `try.mjs` e rode `node try.mjs`.

```js
import assert from 'node:assert/strict'
import {createStable, transition} from './index.js'

const initial = createStable({slot:'willow',owner:'mira',leaseMs:1000})
const linked = transition(initial, 0, {type:'connect',actor:'mira',region:'bay'})
const order = transition(linked.state, 5, {type:'summon',session:1,generation:0})
const ready = {...order.effects[0],type:'ack',outcome:'ready'}
const ride = transition(order.state, 15, ready)
assert.equal(ride.state.status,'active')
const stop = transition(ride.state, 20, {type:'store',session:1,generation:1})
assert.equal(stop.state.status,'stabled')
assert.deepEqual(transition(stop.state, 30, ready).effects,stop.effects)
```

## Limites e API

- `createStable({slot, owner, leaseMs})` cria um registro desconectado. O identificador começa com uma letra ASCII minúscula e aceita até 47 letras minúsculas, dígitos ou hífens adicionais. A duração é positiva e vale 10.000 ms por padrão.
- `transition(state, now, event)` devolve um registro congelado com `state`, `result` e `effects`. O relógio do servidor avança em milissegundos inteiros. A autorização vale até o instante anterior a `until`. Formatos inválidos, recuo do relógio e contadores inseguros lançam exceção antes da mudança.
- Consulte os [tipos de eventos e resultados](index.d.ts). Processe o estado e os efeitos **mesmo em uma recusa** porque a autorização anterior pode ter vencido. Serialize as gravações por vaga. Elimine duplicatas de conexão antes de chamar a função. Cada nova conexão aceita invalida a anterior.

| Evento | Campos além de type | Consequência |
|---|---|---|
| connect | actor, region | Conferir titular, encerrar a autorização anterior e avançar a sessão. |
| disconnect | session | Encerrar o vínculo e guardar o animal. |
| summon / store | session, generation | Reservar a próxima geração ou encerrar a atual. |
| travel | session, generation, region | Trocar de região avança a sessão e substitui uma reserva vigente no destino. |
| renew | session, generation, until | Conferir o vencimento observado e renovar a autorização ativa até `now + leaseMs`. |
| tick / retry | nenhum | Conferir o vencimento ou pedir outra vez uma criação pendente sem prolongar o prazo. |
| ack | region, slot, generation, outcome | Ativar se ready, encerrar se rejected, aguardar se unavailable. |

Se a autorização de 100 ms vence aos 110 ms, uma renovação aos 20 ms muda o prazo para 120 ms. Repetir o prazo antigo devolve `stale-deadline`. Uma segunda renovação aos 20 ms com o prazo atualizado devolve `unchanged`. Aos 120 ms a autorização já venceu.

O servidor identifica o personagem, a sessão, a posição e o destino. Somente o adaptador confiável da cena deve emitir confirmações. O módulo não lê pacotes, não persiste dados nem chama o jogo. Após reiniciar, preserve os contadores e use um relógio comparável aos prazos salvos ou encerre as autorizações antigas antes de reabrir o tráfego. Consulte a [licença](LICENSE).
