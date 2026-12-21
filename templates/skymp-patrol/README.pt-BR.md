# Patrulha do estuário · GameMode de treinamento

[English](README.md) · MIT · [Entrada autocontida](gamemode.js) · [Contrato](gamemode.d.ts) · [Testes](patrol.test.cjs)

Use a patrulha para ensinar um guarda a visitar três postos em ordem. Cada personagem acompanha a própria rota pelo console. A área e as coordenadas são fictícias. A demonstração usa Node.js 22.14+ e um servidor simulado.

```sh
node templates/skymp-patrol/demo.cjs
node --test templates/skymp-patrol/patrol.test.cjs
```

No [roteiro](demo.cjs), o guarda começa na área errada, acerta o primeiro posto, tenta pular o segundo e desconecta. Ao retornar ele conclui o circuito. Espere `outside, advanced, outside, inactive, advanced, finished, complete`. A saída final registra `step: 3`.

## Crie outra ronda

Salve este código em `trial.cjs` ao lado de `demo.cjs` e rode `node trial.cjs`.

```js
const { host } = require('./demo.cjs')
const { install } = require('./gamemode.js')
const mp = host()
const visit = install(mp, {
  id: 'courtyard-1', cell: 'lab:yard', radius: 5,
  points: [[0, 0, 0], [20, 10, 0]]
})
mp.move(11, [3, 4, 0], 'lab:yard')
console.log(visit(11))  // advanced
mp.move(11, [20, 10, 6], 'lab:yard')
console.log(visit(11))  // outside
mp.move(11, [20, 10, 2], 'lab:yard')
console.log(visit(11))  // finished
```

A rota aceita de 2 a 32 trios de coordenadas finitas, um único descritor de área e um raio positivo. Mantenha a distância entre quaisquer centros maior que o dobro do raio. Use identificador de até 32 caracteres, letra minúscula inicial e apenas letras ASCII minúsculas, números e hífen. Troque a versão no identificador quando alterar o trajeto.

## Servidor de laboratório

Em uma cópia de `gamemode.js`, substitua `example` pelos dados de um mundo descartável e aponte `gamemodePath` para essa entrada única. O carregamento com `globalThis.mp` registra a rota automaticamente. Mantenha a verificação de scripts do seu cliente. Reserve `labPatrol` e `_labPatrol`. O exemplo termina após 60 pedidos ou 3.600 atualizações do cliente, o que vier primeiro. Reconecte para outra janela de observação.

Só o servidor grava o progresso. A propriedade usa o formato `{route, step, total}`. O modelo não entrega prêmios, não limita tráfego hostil e não confirma a legitimidade do deslocamento. Para validar a integração use um cliente e um observador reais em ambiente isolado.
