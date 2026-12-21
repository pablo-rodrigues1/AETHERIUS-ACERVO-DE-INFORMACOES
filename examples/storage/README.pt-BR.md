# Exercício de recuperação com SQLite

[Português](README.pt-BR.md) · [English](README.md)

Use uma instalação independente de Node.js com `node:sqlite` (22.14 ou posterior na linha 22.x, ou 24.x). Execute na raiz do repositório com PowerShell ou terminal Linux. Dispensa instalação de pacotes, rede, jogo e configuração de produção. Algumas versões exibem um aviso de SQLite experimental.

```sh
node examples/storage/demo.js
node --test examples/storage/storage.test.js
```

```json
{"liveTotal":5,"restored":{"total":7,"revision":1},"replay":true}
```

A primeira gravação adiciona sete unidades. A cópia captura a revisão 1. A segunda gravação consome duas unidades. A recuperação abre **outro arquivo**, verifica estrutura e histórico e repete o primeiro comando. O total restaurado é sete, com a primeira gravação contabilizada uma única vez. A revisão 2 está fora do ponto de recuperação e precisa de conciliação separada. Cada script remove seu diretório temporário ao terminar normalmente.

## Interface e contrato

| Chamada em [ledger.js](ledger.js) | Comportamento |
|---|---|
| `openLedger(path)` | Abre ou inicializa um arquivo local confiável. Rejeita esquema alheio ou versão incompatível. |
| `read(owner)` | Retorna `{ total, revision }`, começando com zeros se o titular estiver ausente. |
| `apply({ owner, request, delta, expected })` | Ambos os identificadores usam 1 a 64 letras ASCII, dígitos, `-` ou `_`. `expected` é a última revisão conhecida, não negativa. `delta` é inteiro não nulo entre −1.000 e 1.000. O total fica entre 0 e 1.000.000. |
| `snapshot(file)` | Executa `VACUUM INTO` e valida o resultado. Use sempre um novo destino controlado pelo operador. |
| `verifySnapshot(file)` | Verifica uma cópia fechada em modo somente leitura. Retorna a quantidade de recibos. |
| `close()` | Libera a conexão em um bloco `finally`. |

## O que adaptar antes da integração

Resolva `owner` pela sessão confiável, calcule `delta` com as regras do servidor e use uma chave constante por ação pretendida. Em `replay: true`, quem chamou recebe o **recibo original**. Leia o estado atual antes de redesenhar a interface. O exemplo mantém os recibos e não dispara efeitos externos. Um serviço contínuo exige política de retenção, monitoramento de espaço, autorização e processamento separado para E/S bloqueante.

Veja o [protocolo de persistência](../../13-database/README.pt-BR.md), o [ensaio de desempenho](../../17-performance/README.pt-BR.md) e os [testes de falha](../../19-testing/README.pt-BR.md).
