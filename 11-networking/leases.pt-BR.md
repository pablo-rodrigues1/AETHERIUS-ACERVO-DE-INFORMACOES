# Como manter uma única montaria entre duas cenas

[English](leases.md) · [Fundamentos de rede](README.pt-BR.md) · [Laboratório da caravana](../examples/caravan/README.pt-BR.md) · [API do módulo](../packages/skymp-mounts/README.pt-BR.md)

Um cavaleiro atravessa a divisa durante um atraso. A origem ainda mostra um animal. O destino já criou outro, mas sua resposta se perdeu. Qual deles pode levar a carga? Neste projeto, naquele instante, **nenhum**. A reserva permanece pendente até a cena atual confirmar a criação. Após a confirmação, somente a geração atual pode agir.

Esta proposta de servidor foi implementada em uma simulação independente. Ela dispensa chamadas nativas e dados de produção. Consulte o [guia do servidor](../09-server-development/README.pt-BR.md) para entender a fronteira entre os eventos da aplicação e o motor do jogo.

## Identidade e transições

A vaga pertence a um titular persistente. Sua **sessão** muda ao conectar ou ao entrar em outra região. A **geração** avança a cada nova reserva de montaria. O **prazo** limita a duração da autorização sem renovação. Em uma aplicação persistente, há ainda a revisão da linha no banco para controlar escritas simultâneas. Cada valor resolve um problema específico.

| Verificação | Problema evitado |
|---|---|
| O personagem autenticado é titular da vaga | Um cavaleiro assumir o controle do animal de outro |
| A sessão do comando é a atual | Uma desconexão da região anterior encerrar o novo vínculo |
| A geração esperada coincide | Uma ordem atrasada de guardar atingir a montaria seguinte na mesma sessão |
| A cena confere região, vaga e geração | Uma limpeza remover o ator errado |
| A hora atual antecede o vencimento | Um sinal atrasado reativar uma autorização vencida |
| A revisão do banco continua válida | Dois processos usarem ao mesmo tempo a única vaga disponível |

```mermaid
flowchart TD
  S["Guardada"] -->|chamar| P["Pendente"]
  P -->|pronta| A["Ativa"]
  P -->|indisponível| P
  P -->|recusada| S
  A -->|viajar| P
  A -->|renovar| A
  P -->|vencimento| S
  A -->|vencer ou guardar| S
```

Uma nova conexão encerra o vínculo anterior. Cruzar a divisa a pé altera a sessão mesmo quando o cavaleiro nunca teve uma montaria. Trocar de região com uma montaria pendente ou ativa emite uma remoção específica da geração anterior e depois uma reserva na nova área.

## Reproduza a disputa entre mensagens

Execute o trecho abaixo em um módulo temporário na raiz do repositório e remova o arquivo antes das verificações do acervo. O exercício dispensa temporizadores e espera real.

```js
import assert from 'node:assert/strict'
import {createCaravan} from './examples/caravan/caravan.js'

const lab = createCaravan({leaseMs:100})
lab.dispatch({type:'connect',actor:'mira',region:'bay'})
const [old] = lab.dispatch({type:'summon',session:1,generation:0})
lab.send(old, [0], [40])
lab.advance(3)
const [remove,next] = lab.dispatch({type:'travel',session:1,generation:1,region:'ridge'})
lab.send(remove, [])
lab.send(next, [2], [1, 2])
lab.advance(4)
assert.equal(lab.residents.length,2)
assert.equal(lab.visible('bay',30).length,0)
assert.equal(lab.visible('ridge',200).length,1)
lab.advance(33)
assert.deepEqual(lab.residents,['ridge/willow/2'])
assert.equal(lab.log.at(-1).result,'retired')
```

Aos 7 ms, as cenas ainda mantêm dois registros. O filtro de visibilidade escolhe o destino porque o cavaleiro já saiu da baía. Aos 40 ms, a confirmação antiga gera a remoção do registro na baía. Experimente trocar `[40]` por `[]`. Sem a resposta, o ator redundante permanece até a conferência do inventário. Chame `lab.reconcile()` antes das duas últimas verificações e substitua a última por uma conferência de `lab.stable.status === 'active'`.

## Adaptação a um serviço persistente

1. Identifique personagem e vaga pelos dados confiáveis da sessão. Para chamar, confira a permissão de uso e a presença na área de atendimento. Para viajar, valide o destino e determine uma posição segura de chegada. Restrinja os eventos de conexão, relógio e cena aos respectivos adaptadores.
2. Leia a vaga sob trava individual ou compare sua revisão persistente ao gravar. Aplique [transition](../packages/skymp-mounts/index.js) usando uma única referência de tempo. Grave o estado devolvido e os efeitos pendentes na mesma transação, inclusive quando houver vencimento junto de uma recusa.
3. Atribua um identificador único a cada entrega na fila de saída. A cena localiza o ator por região, vaga e geração. Repetir uma criação devolve o resultado existente. Repetir uma remoção tem sucesso mesmo se aquele ator já tiver desaparecido. Para aumentar o isolamento, registre a maior geração encerrada da vaga e impeça que uma criação antiga receba interações.
4. Passe as confirmações pela mesma sequência de transições. Uma recusa definitiva devolve o animal ao estábulo. A perda de contato justifica outra tentativa com limite definido. Uma cena que já aceitou a remoção nunca deve transformar uma repetição antiga em uma montaria utilizável.
5. Ao reiniciar, recupere o prazo salvo e uma referência de tempo confiável. Se o relógio atual não for comparável aos prazos anteriores, encerre as autorizações antigas e confira os atores antes de admitir novas sessões. Preserve os contadores de geração. Reutilizar uma geração pode tornar válida uma confirmação atrasada.

## Operação e diagnóstico

| Sintoma | Primeira conferência | Intervenção |
|---|---|---|
| Montaria pendente por muito tempo | Compare o efeito mais antigo sem envio, a criação mais antiga sem resposta e a próxima tentativa. | Tente a mesma geração novamente e verifique o vencimento. |
| Observador vê dois animais | Compare a lista de atores com a geração do servidor e a região do observador. | Filtre os atores autorizados antes de exibi-los. Remova apenas as chaves obsoletas. |
| Montaria desaparece após reconectar | Compare a sessão do comando com a conexão renovada. | Descarte a entrada antiga e devolva a visão atual ao cavaleiro. |
| Comando repetido após indisponibilidade | Compare o ID da fila de saída com o recibo persistente da cena. | Reproduza o resultado registrado e atualize a visão oficial. |

O laboratório confere a lista local completa de atores de forma síncrona. Uma varredura distribuída precisa diferenciar uma cena indisponível de uma cena vazia. Grave um cursor por cena e confira a revisão oficial antes de solicitar limpeza. Evite expor identidades de personagens nos diagnósticos públicos. Registre totais de reservas pendentes, entregas repetidas e compensações. Para investigar um caso, use um identificador interno temporário.

Para o teste em jogo, use dois perfis descartáveis em regiões separadas. Confira no servidor que atores residuais invisíveis não podem receber carga nem comandos de deslocamento. Reconecte o cavaleiro durante a viagem e repita a remoção atrasada e a reinicialização de uma cena. Registre as versões do cliente e do servidor e os atores restantes. Os testes locais cobrem apenas o protocolo de mensagens.
