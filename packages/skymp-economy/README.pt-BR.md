# skymp-economy

[English](README.md) · MIT · ESM · Node.js ≥22.14

Transfira créditos inteiros entre contas existentes do jogo. Escolha uma unidade mínima por livro de saldos. Em uma moeda com duas casas decimais, o preço exibido de 1,25 custa 125 unidades. Converta textos decimais na entrada da aplicação e mantenha os cálculos em inteiros.

Nesta pasta, rode `node --test`. Salve o exemplo como `try.mjs` ao lado de `index.js` e execute `node try.mjs`.

```js
import { createLedger, balanceOf, transfer } from './index.js'

const before = createLedger([{ id: 'guest', balance: 200 }, { id: 'club', balance: 0 }])
const after = transfer(before, { from: 'guest', to: 'club', amount: 125 })
console.log(balanceOf(after, 'guest'), balanceOf(after, 'club')) // 75 125
```

## Contrato e falhas

- `createLedger(accounts)` copia e congela linhas de `{ id, balance }`. Use saldos iniciais confiáveis ou registros carregados. Cada saldo aceita inteiros entre zero e `Number.MAX_SAFE_INTEGER`.
- `balanceOf(ledger, id)` devolve o saldo registrado. Uma conta ausente gera `RangeError('UNKNOWN_ACCOUNT')`, permitindo distingui-la de uma carteira vazia.
- `transfer(ledger, { from, to, amount })` exige duas contas distintas já existentes e um inteiro positivo seguro. Confere o saldo e o limite do destino antes de calcular os novos valores. O estado anterior permanece intacto se a operação falhar.

Os identificadores começam por letra ASCII ou dígito, aceitam letras ASCII, dígitos e `_.:-`, diferenciam maiúsculas de minúsculas e têm até 64 caracteres. Chaves inválidas geram `TypeError`. Duplicidade, pagamento a si próprio, valores fracionários, dívida e estouro aritmético geram `RangeError`.

Toda transferência aceita desconta e acrescenta a mesma quantia. A soma pode ultrapassar o limite seguro mesmo se cada saldo for válido. Para auditar, use `accounts.reduce((s, a) => s + BigInt(a.balance), 0n)`.

## Integração

O cálculo em memória percorre e copia o conjunto de contas a cada operação. Restrinja esse conjunto às contas envolvidas. Obtenha o pagador pela sessão autenticada e o destinatário e o preço pela oferta do servidor. Na transação de banco, bloqueie as duas contas em ordem fixa de identificador ou compare ambas as revisões. Registre um recibo e grave os dois saldos juntos. Em uma repetição, confira o recibo antes de descontar. O módulo deixa o histórico persistente, a autenticação e os bloqueios distribuídos a cargo da aplicação.

Na raiz do repositório, execute a integração com `node examples/workshop/demo.js`.
