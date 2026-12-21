# Sincronização, respostas perdidas e reconexão

[English](README.md) · [Guia inicial](../08-getting-started/README.pt-BR.md) · [SkyMP 9fb39136](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

[Montarias entre regiões](leases.pt-BR.md)

Use dois clientes isolados, A e B, e um servidor descartável. As seções de **comportamento observado** descrevem o código da revisão indicada do SkyMP. As de **projeto** sugerem padrões para implementar na aplicação. Nenhum deles cria novos tipos de pacote na engine.

## Comportamento observado · mapeie os caminhos

| Caminho | Emissor e receptor | Consequência |
|---|---|---|
| Simulação | A porta padrão do jogo é UDP 7777. `sendInputsService` coleta dados do jogador e dos alvos cuja simulação ele hospeda. | Nesta revisão, o envio de movimento verifica se passaram mais de 130 ms por alvo e usa entrega sem garantia. A frequência real pode variar e o intervalo não define o ciclo global. |
| Exibição de movimento | O servidor trata amostras em `OnUpdateMovement`. O cliente aplica estimativas em `movementApply`. | A posição exibida pode adiantar a amostra recebida. Confira transições de célula ou mundo ao investigar saltos. |
| Intenção do modo de jogo | A fonte de evento no cliente serializa cada argumento JSON e pede entrega confiável. O código nativo deriva o ator da conexão. | A confiabilidade do transporte não garante execução única de uma operação. |
| Exibição de propriedades | O modo de jogo define visibilidade para dono e vizinhos. As funções do cliente podem rodar a cada quadro. | Contar chamadas mede oportunidades de renderização. Use uma revisão explícita para contar mudanças. |
| Recursos de interface | Com a porta padrão do jogo, o servidor seleciona TCP 3000. Nos demais casos, seleciona a porta do jogo + 1. | O `ui.ts` da revisão usa `http.createServer` apesar de o guia mencionar HTTPS. Confira a distribuição real e o ponto de terminação TLS. |

Reserve uma porta adjacente válida ao mudar a do jogo. Mantenha os serviços de desenvolvimento e diagnóstico privados. Evite expor todas as rotas HTTP para servir uma interface. Teste o acesso em um perfil isolado. O carregamento da interface não comprova o funcionamento da simulação UDP. Durante o diagnóstico, confira o processo responsável pelas portas **no servidor**. Ajuste os filtros à configuração.

```sh
# Linux
ss -lunp 'sport = :7777'
ss -ltnp 'sport = :3000'
```

```powershell
Get-NetUDPEndpoint -LocalPort 7777
Get-NetTCPConnection -LocalPort 3000 -State Listen
```

## Projeto · classifique as mensagens pelo efeito

Um marcador visual perdido pode ser substituído pela próxima cópia do estado. A perda da resposta de uma transferência para um baú pode levar o jogador a repetir o comando. Trate os dois casos com máquinas de estado independentes.

1. Na transferência, o cliente registra um ID aleatório do pedido e envia versão do protocolo, ID, alvo, quantidade e revisão esperada. Recuse ator de origem, preço e saldo final vindos da interface.
2. Derive conta e personagem da sessão autenticada. Valide um esquema com limites. Confira alvo, posse, distância e mundo no servidor. Acompanhe a geração da sessão enquanto aguarda operações de entrada e saída.
3. Use uma chave única de recibo com personagem estável, operação e ID do pedido. Armazene o conteúdo normalizado junto do recibo. Consulte o recibo **antes** de rejeitar uma revisão esperada antiga. Repetições idênticas devolvem o resultado anterior. A mesma chave com conteúdo diferente gera erro.
4. Na primeira tentativa, bloqueie os registros em ordem determinística, valide versões e aplique alterações nos inventários e recibo em uma única transação. Se outro processo vencer a disputa pela chave, reverta a transação local e leia o recibo confirmado. Duas chamadas de `mp.set` não oferecem essa garantia.
5. Publique a revisão resultante apenas na sessão ativa. Se a resposta se perder, repita com a mesma chave dentro do período de retenção. Depois, concilie com o histórico oficial antes de iniciar outra transferência. Pedidos sem resposta continuam pendentes ao fechar a interface.

Se ocorrer desconexão após confirmar a mudança, reconstrua a visão completa na nova sessão. Descarte respostas atrasadas da sessão antiga. Caso o cliente desconheça o resultado, consulte o recibo pela identidade original. Evite usar o ID temporário da conexão na chave persistente.

## Projeto · exercício determinístico de exibição

Salve como `replay.cjs` e rode `node replay.cjs`. Este filtro independente recebe **cópias completas do estado** e parte de uma sessão confiável definida fora das mensagens. Aplicar mudanças parciais com uma lacuna nas revisões perderia informações. Nesse caso, peça uma cópia completa primeiro.

```js
const assert = require("node:assert/strict");
const session = "current";
let last = -1;
const rendered = [];
function receive(s) {
  if (!s || s.session !== session || !Number.isSafeInteger(s.rev) ||
      s.rev <= last || !Number.isFinite(s.x)) return;
  last = s.rev;
  rendered.push(s.x);
}
receive({ session, rev: 0, x: 4 });
receive({ session, rev: 2, x: 9 });
receive({ session, rev: 1, x: 6 });
receive({ session, rev: 2, x: 9 });
receive({ session: "expired", rev: 10, x: 77 });
receive({ session, rev: 3, x: NaN });
receive({ session, rev: 3, x: 12 });
assert.deepEqual(rendered, [4, 9, 12]);
console.log(rendered);
```

Dentro de uma célula, mantenha amostras com horário e renderize um pouco atrás do tempo mais recente do servidor. Para duas amostras que cercam o instante de exibição, interpole cada componente da posição com `a + (b - a) * t`. Calcule `t` como o tempo decorrido dividido pelo intervalo estritamente positivo e limite o resultado a [0, 1]. Ignore horários duplicados. Limite a extrapolação durante perdas e limpe amostras antigas após teleporte, mudança de célula ou troca de responsável pela simulação. Nunca use a posição interpolada para autorizar transações.

## Teste de aceitação com dois clientes

| Experimento | Evidência esperada |
|---|---|
| A altera uma página privada no [exercício de servidor](../09-server-development/README.pt-BR.md). B fica próximo. | Só A vê sua página. B continua vendo o próprio valor. |
| A sai da célula, B fica e A retorna. | A recupera o estado atual sem repetir a transação. A exibição não traça uma linha entre mundos distintos. |
| O simulador da aplicação descarta uma resposta logo após a confirmação. | A repetição com o ID original devolve o resultado anterior. O inventário muda uma vez. |
| B envia uma edição conflitante com revisão antiga. | O servidor recusa a edição e devolve o estado atual, sem escrita parcial. |
| Simule a troca de responsável por um NPC durante a atualização. | A visão anterior deixa de comandar o NPC. A ação ocorre uma única vez. Registre a troca separadamente das decisões da IA. |

Registre versão, perfil, quantidade de atores, idade da amostra, mediana e percentil 95 da latência de ida e volta, mensagens antigas, recibos duplicados e reconciliações. Meça o tempo decorrido em um único relógio monotônico. Subtrair horários de máquinas diferentes pode distorcer a latência.

## Fontes e pontos de verificação

- [Ports](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_server_ports_usage.md)
- [Resource service](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/ui.ts)
- [Input service](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/sendInputsService.ts#L90-L136)
- [Movement display](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/sync/movementApply.ts)
- [Native dispatch](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/ActionListener.cpp)
- [Reliable event source](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeEventSourceService.ts)
- [Property updates](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts)
