# skymp-progression

[English](README.md) · MIT · ESM · Node.js ≥22.14

Defina a curva de progressão informando a experiência acumulada ao alcançar cada nível. Os valores deste exemplo pertencem a uma oficina de papel local. Configure sua própria curva e suas regras de recompensa.

Nesta pasta, rode `node --test`. Salve o exemplo como `try.mjs` ao lado de `index.js` e execute `node try.mjs`.

```js
import { createTrack, levelAt, grantXp } from './index.js'

const track = createTrack([0, 6, 15, 36])
console.log(levelAt(track, 5)) // 1
const result = grantXp(track, 5, 10)
console.log(result) // { xp: 15, previousLevel: 1, level: 3, untilNext: 21 }
```

## Interpretação

| XP acumulado | Nível | XP até o próximo nível |
| --- | --- | --- |
| 0 | 1 | 6 |
| 6 | 2 | 9 |
| 15 | 3 | 21 |
| 40 | 4 | `null` |

- `createTrack(thresholds)` valida e congela uma cópia por curva configurada. Comece em zero e use inteiros seguros em ordem estritamente crescente. Lista vazia, valores repetidos ou fracionários geram `RangeError`.
- `levelAt(track, xp)` devolve a quantidade de marcos alcançados. A busca binária tem custo logarítmico em relação ao número de marcos. Ao atingir o valor exato, o personagem já entra no novo nível.
- `grantXp(track, xp, points)` aceita XP acumulado a partir de zero e acréscimo positivo, ambos inteiros seguros. Preserva o excedente após o nível final e gera `RangeError('XP_OVERFLOW')` se a soma ultrapassar o limite seguro.

Só a instância do módulo que compilou a curva a reconhece. Depois de carregar dados ou enviá-los a outro processo, chame `createTrack` com os valores originais. Usar uma lista comum na consulta gera `TypeError('UNCOMPILED_TRACK')`.

## Entrega de recompensas

Em um salto do nível 1 para o 3, conceda as recompensas dos níveis 2 e 3. Percorra os níveis desde `previousLevel + 1` até `level`, inclusive. Valide a origem da concessão no servidor e grave experiência e recompensas na mesma transação. Mantenha um registro único por personagem, versão da curva e nível desbloqueado. Use uma chave distinta para cada concessão de XP, inclusive quando o nível permanecer igual.

Grave a versão da curva com o personagem. Ao alterar os marcos, defina na migração como tratar os benefícios já entregues. Na raiz do repositório, rode `node examples/workshop/demo.js` para acompanhar uma concessão de XP com pagamento e inventário.
