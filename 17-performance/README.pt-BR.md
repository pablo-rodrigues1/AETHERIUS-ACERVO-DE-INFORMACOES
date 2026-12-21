# 17 · Medição de latência sob carga

[Português](README.pt-BR.md) · [English](README.md)

Uma chamada longa ao banco em uma thread compartilhada atrasa jogadores sem relação com a operação. Meça a duração da gravação e o tempo de espera das demais tarefas. A CPU média do host pode ocultar uma thread saturada em uma máquina com várias vCPUs.

## Experimente um gravador local

Na raiz do repositório, com Node.js 22.14+ e SQLite, execute o [ensaio](../examples/storage/bench.js) abaixo. Os argumentos indicam o número de gravações e quantas ocorrem entre oportunidades de o laço de eventos atender outras tarefas. Cada execução cria um banco temporário isolado, faz uma transação por escrita e limpa o diretório.

```sh
node examples/storage/bench.js 1000 1000
node examples/storage/bench.js 1000 10
node examples/storage/bench.js 1000 1
```

1. Registre versão do Node, sistema, CPU, tipo do volume, espaço disponível e se o diretório temporário fica na memória. Execute uma vez cada configuração para aquecer os caches.
2. Alterne a ordem em pelo menos cinco rodadas medidas. Guarde os resultados brutos. Compare mediana de vazão, maior atraso do laço e p95 por escrita entre rodadas. Preserve o p99 de cada execução separadamente.
3. `writeMs` usa a posição do percentil arredondada para cima nos tempos de `apply`. `writesPerSecond` inclui as pausas. `loopMaxMs` converte nanossegundos em milissegundos, com amostragem a cada 5 ms e curtos períodos ociosos antes e depois da escrita. Inclui ruído do escalonador. Um valor próximo de 5 ms pode ser a própria linha de base da amostragem.
4. Se lotes menores diminuírem o atraso e reduzirem a vazão, meça a fila com carga isolada de homologação. Ceder o controle entre escritas não interrompe uma escrita longa. Uma fila limitada para um worker pode isolar etapas bloqueantes se as medições justificarem.

Este microensaio usa um único gravador em ciclo fechado, sem clientes ou replicação. Seus resultados não preveem quantos jogadores simultâneos o servidor aceita. Um volume temporário em RAM pode ter durabilidade e tempos muito diferentes do disco de uma VPS.

## Planeje um ensaio em homologação

Defina a meta antes de começar. Escolha, por exemplo, idade máxima das ações pendentes, p95 aceitável do recebimento no servidor até a resposta confirmada e zero confirmações duplicadas. Use eventos sintéticos em um ambiente isolado. Aumente a taxa oferecida independentemente das respostas. Mantenha cada etapa até as filas estabilizarem ou ocorrer uma condição de parada. Registre totais oferecidos, concluídos, recusados e expirados para não esconder pedidos lentos.

| Sintoma | Próxima medição | Comparação controlada |
|---|---|---|
| Um núcleo ocupado e fila crescente | Tempo por tipo de comando | Isole cálculos puros e mantenha escritas serializadas. |
| Picos durante salvamento | Tempo de confirmação, latência do disco e espera por travas | Mude apenas o armazenamento de uma cópia. |
| Cena lenta com muitos observadores | Bytes por atualização, destinatários e atualizações por segundo | Compare grupos dispersos e concentrados com a mesma população. |
| Memória aumenta após reconexões | Sessões, ouvintes, tarefas pendentes e heap após repouso | Repita ciclos de conexão e saída com população fixa. |

Para estimar tráfego de saída, multiplique atualizações/s × bytes/atualização × destinatários/atualização. Com 20 × 160 × 15, são 48.000 bytes/s por origem antes de cabeçalhos, retransmissões e compressão. Confirme com medições da interface antes de dimensionar. Interrompa diante de crescimento contínuo da fila, falha de integridade ou esgotamento de recursos.

[Node performance hooks](https://nodejs.org/download/release/v22.14.0/docs/api/perf_hooks.html) · [Event loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Google SRE](https://sre.google/sre-book/monitoring-distributed-systems/)
