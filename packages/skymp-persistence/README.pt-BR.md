# Persistência local em JSON com versão

[English](README.md) · [API](index.d.ts) · [MIT](LICENSE)

Use para salvar estados pequenos e pouco frequentes, como configurações de um editor ou cenários de teste. Entre na pasta do pacote com Node 22.14+ e rode `node --test`. Salve o exemplo em `try.mjs` aqui e execute `node try.mjs`.

```js
import { openSnapshots } from './index.js'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const path = mkdtempSync(join(tmpdir(), 'lab-'))
try {
  const store = openSnapshots(path)
  console.log(store.write('gate', 0, { open: false })) // { ok: true, version: 1 }
  console.log(store.write('gate', 0, { open: true }))  // { ok: false, actual: 1 }
  console.log(store.read('gate').data.open)           // false
} finally {
  rmSync(path, { recursive: true, force: true })
}
```

## Contrato

`openSnapshots(directory, { maxBytes: 262144 })` abre uma **pasta local privada e confiável**. Cada chave aceita de 1 a 64 letras ASCII minúsculas, dígitos, sublinhados ou hífens e começa por letra ou dígito. Mapeie as identidades no servidor. `read(key)` devolve `null` se o arquivo não existir ou `{schema:1, version, data}` se existir. UTF-8 inválido, JSON malformado e esquema desconhecido geram exceção. Valide à parte os campos específicos do jogo.

`write(key, expected, data)` espera versão zero na criação. Use uma árvore JSON simples de até 64 níveis. Lacunas em listas, ciclos, propriedades com acesso por função, números não finitos e zero negativo geram erro. O limite em bytes inclui o envelope. A leitura carrega o arquivo antes de conferir o tamanho, portanto restrinja o acesso à pasta. A escrita adquire uma trava exclusiva por chave e compara a versão em disco. Se houver conflito, retorna a versão real. Recarregue o registro e recalcule permissões e custos. Nunca use a versão nova com o cálculo antigo.

## Recuperação e limites

O pacote grava e sincroniza um arquivo temporário ao lado do destino antes de renomeá-lo. Todos os escritores devem compartilhar sistema de arquivos local, diretório e chave. `EEXIST` na trava indica ocupação. Após uma falha, pare todos os escritores, faça uma cópia e confira o registro final antes de remover uma trava abandonada. Mesmo que surja um erro após renomear, a alteração pode ter sido aplicada. Leia de novo antes de agir. O pacote não sincroniza o diretório pai, não faz transações entre chaves nem oferece travas distribuídas ou garantia contra perda de energia. A entrada e saída bloqueiam o laço de eventos. Para operações com recibos, veja o [laboratório SQLite](../../examples/storage/README.pt-BR.md) e a [documentação do Node](https://nodejs.org/api/fs.html).
