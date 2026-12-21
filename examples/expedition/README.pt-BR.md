# Observatório do Brejo Salgado · encontro cooperativo

[English](README.md) · [Código](index.js) · [Casos de teste](expedition.test.js)

Sair do jogo evita um ataque? Um golpe atrasado pode consumir outro turno? A simulação local responde às duas perguntas com um relógio controlado pelo servidor. Mira acende um sinalizador enquanto Noa combate duas criaturas no observatório. A [demonstração](demo.js) usa o [kit de testes](../../packages/skymp-test-kit/) para entregar o mesmo comando três vezes. Execute na raiz do repositório com Node.js 22.14+.

```sh
node examples/expedition/demo.js
node --test examples/expedition/expedition.test.js
```

### Acompanhe a partida

| Tempo | Observação do servidor | Efeito |
|---|---|---|
| 0 ms | Mira acende o sinalizador. Noa atinge a mariposa dos juncos. | O bônus soma 2 aos 4 de dano. Resta 1 ponto de vida à mariposa. |
| 100 ms | Chega a primeira cópia do comando. | `replay`, sem dano adicional. |
| 240 ms | Noa perde a conexão. | O personagem continua na sala. |
| 500 ms | Mira derrota a mariposa. | Só o grou de latão pode revidar. |
| 800 ms | O grou causa 2 de dano ao grupo. | Ambos ficam com 16 de vida, inclusive Noa. |
| 820 ms | Noa retorna. | Nova sessão, com a vida e as recargas anteriores. |
| 900 ms | Chega um pacote antigo. Noa também envia um ataque novo. | `stale-session` para o pacote antigo. O golpe válido deixa o grou com 4 de vida. |
| 1000 ms | Mira desfere o último golpe. | `won`. Cada participante que contribuiu pode receber três fichas de vidro uma vez. |

### Configure outra sala

Salve este trecho em um arquivo local `.mjs` ao lado de `index.js` e execute com Node. O resultado esperado é `won`, um comprovante de cinco fichas e `null`.

```js
import { createExpedition } from './index.js'

const room = createExpedition({
  runId: 'tide-7',
  roster: ['mira', 'noa'],
  enemies: [{ id: 'lantern-heron', hp: 12, power: 3 }],
  playerHp: 25, strikeDamage: 4, swingMs: 500,
  flareBonus: 2, flareMs: 1200, flareCooldownMs: 3000,
  enemyMs: 800, durationMs: 10000, prize: 5
})
const m = room.join('mira')
const n = room.join('noa')
room.act('mira', m, { seq: 1, kind: 'flare' })
room.act('noa', n, { seq: 1, kind: 'strike', target: 'lantern-heron' })
room.advance(500)
room.act('noa', n, { seq: 2, kind: 'strike', target: 'lantern-heron' })
console.log(room.snapshot().status, room.claim('mira'), room.claim('mira'))
```

- Use um `runId` único para cada partida. Identificadores começam com uma letra minúscula e aceitam até 40 caracteres ASCII entre letras minúsculas, números e hífens. O grupo e a lista de inimigos admitem de um a oito identificadores distintos cada. A formação fica fixa na criação. Todos recebem dano desde o início, inclusive quem ainda não entrou.
- Os tempos usam milissegundos. Parâmetros numéricos aceitam inteiros de 1 a 600000. Limite a partida a 3600 ciclos inimigos e defina a recarga do sinalizador igual ou maior que sua duração. Os inimigos padrão são uma mariposa com 7 de vida e 1 de poder e um grou com 10 de vida e 2 de poder. Cada integrante recebe a soma do poder dos inimigos vivos.
- Tanto o golpe quanto o sinalizador ocupam um intervalo de ação. O grupo pode ter apenas um sinalizador ativo e o bônus vale até antes do instante da expiração. Quem o ativou ganha direito à recompensa quando alguém ataca sob o efeito. Quem causa dano também se qualifica.

### Integre ao servidor

Antes de processar um comando, chame `advance(ms)` com o tempo decorrido **no servidor**. O fim do prazo tem prioridade sobre um ataque inimigo simultâneo. O relógio para em `won`, `lost` ou `expired`. Use `snapshot()` para obter uma cópia isolada de diagnóstico. Selecione os campos adequados a cada destinatário antes de replicar.

Obtenha a identidade do jogador pela conexão autenticada. Associe a essa conexão o número devolvido por `join(id)`. Uma nova entrada invalida a anterior, então um `leave(id, oldSession)` atrasado não encerra a sessão mais recente. Entregue a `act(id, session, command)` apenas o comando decodificado. O servidor determina tempo, dano e recompensa. O modelo pressupõe um fluxo ordenado de comandos por sessão, iniciado em `seq: 1`. Uma lacuna exige o reenvio da tentativa ausente. Uma duplicata não tem efeito. Tentativas em ordem consomem o número mesmo quando a regra de jogo recusa a ação, inclusive durante uma recarga. Uma cópia atrasada não executa a ação depois.

Após a vitória, chame `claim(id)` para um integrante cuja identidade foi verificada. O comprovante é único **nesta partida em memória**. Reiniciar ou duplicar o processo perde essa garantia. Para inventário persistente, grave o identificador único do comprovante e a alteração de saldo na mesma transação do banco. Persista o encontro e a intenção de entrega antes de confirmar a operação. Nunca conceda itens diretamente a partir de uma solicitação do cliente. O exemplo é uma simulação sem conexão nativa com o SkyMP.
