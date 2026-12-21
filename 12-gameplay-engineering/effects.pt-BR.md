# Poderes temporários, cura e consistência de atributos

[English](effects.md) · [Sistemas de jogo](README.pt-BR.md) · [Executar a pedreira](../examples/apothecary/README.pt-BR.md) · [API de efeitos](../packages/skymp-effects/README.pt-BR.md) · [API de atributos](../packages/skymp-attributes/README.pt-BR.md)

Um jogador bebe um tônico dentro de uma névoa mágica. Um segundo tônico ganha prioridade. Qual deve ser a visão do personagem quando o segundo vencer? Para responder, guarde a origem de cada efeito, resolva a prioridade e recalcule o atributo a partir dos dados permanentes. O exercício roda fora do jogo. As orientações de implantação são uma proposta para um servidor novo.

## 1. Siga o resultado até o inventário

Execute `node examples/apothecary/demo.js` na raiz do projeto. Localize `issue`, `tick` e `inspect` no [código do laboratório](../examples/apothecary/index.js). Acompanhe a ação em 1000 ms.

1. Uma dose anterior de amber ocupa a vaga de lente até 8000 ms. O servidor já controla a névoa da pedreira e o vencimento dela.
2. O preparo troca um junco e um floco por uma dose de prism. Beber é um comando separado. Se a pessoa desconectar entre as etapas, a dose deve ficar na mochila.
3. Ao beber, o servidor prepara um novo estado de efeitos e o desconto de uma unidade. Se faltar a dose, a troca lança uma exceção. Descarte o estado proposto. O estado anterior preserva todos os efeitos.
4. Cabe uma lente. Prism tem prioridade 3 e amber tem prioridade 1. Amber permanece no registro e conserva o vencimento. A névoa ocupa outro grupo.
5. A visão começa em 60. Prism soma 24 pontos. A névoa desconta 2500 pontos-base do valor ajustado, resultando em 84 × 0,75 = 63. Depois de 2000 ms, prism vence. Amber volta com 5000 ms restantes e a visão fica em 72 × 0,75 = 54.
6. O antídoto rinse remove somente as linhas da pedreira no grupo de névoa. A visão passa a 72. Se a névoa já venceu, o antídoto continua no inventário.

Tentar desfazer o efeito subtraindo os 24 pontos de prism dos 63 na tela resultaria em 39. Essa conta perde a lente anterior e ignora a ordem das alterações percentuais. Arredondamentos e limites tornam a operação inversa ainda menos confiável.

## 2. Altere a regra de acúmulo

Experimente uma colina com duas vagas de equipamento e uma vaga separada para o clima. O código abaixo é um exercício local completo. Salve como `hill.mjs` na raiz do repositório, execute `node hill.mjs` e remova o arquivo temporário antes das verificações do projeto. As asserções comparam dois caminhos a partir do mesmo estado salvo.

```js
import assert from 'node:assert/strict'
import { createEffects, applyEffect, advanceTo, selectEffects, dispel }
  from './packages/skymp-effects/index.js'
import { evaluateAttribute } from './packages/skymp-attributes/index.js'

const rules = {base:37,min:0,max:49}
const terms = new Map([
  ['crown',{flat:9}], ['badge',{flat:5}], ['cloud',{bps:-2000}]
])
const limits = [{group:'gear',slots:2},{group:'weather',slots:1}]
const row = (id,group,source,durationMs) => ({id,group,source,durationMs,priority:1})
let state = createEffects(limits,400)
state = applyEffect(state,row('crown','gear','case',1500))
state = applyEffect(state,row('badge','gear','pack',2000))
state = applyEffect(state,row('cloud','weather','hill',2500))

function read(s) {
  const mods = selectEffects(s).active.map(({id}) => ({id,...terms.get(id)}))
  return evaluateAttribute(rules,mods)
}

assert.equal(read(state).value,41)
const saved = JSON.stringify(state)
const clear = dispel(state,{source:'hill'})
assert.equal(read(clear).raw,51)
assert.equal(read(clear).value,49)
const loaded = advanceTo(JSON.parse(saved),1900)
assert.equal(read(loaded).value,34)
assert.equal(read(advanceTo(loaded,2900)).value,37)
```

O cálculo inicial arredonda 51 × 0,8 para 41. Limpar o clima revelaria 51 pontos, limitados a 49. Reabrir o estado original e avançar até 1900 ms remove a coroa. O broche ainda acrescenta cinco pontos, então 42 × 0,8 arredonda para 34. As duas trajetórias partiram do mesmo registro.

Troque o número de vagas de equipamento para uma. No empate de prioridade, badge vem antes de crown. A visão inicial passa a 34 e o resultado sem a influência do clima passa a 42. Ajuste as verificações correspondentes. Dê maior prioridade à coroa e confira se o broche retorna quando ela vence. Se houver uma ordem intencional de preferência, registre prioridades explícitas. A ordem alfabética serve apenas para desempate.

## 3. Decida o que sobrevive à desconexão

| Política | Ao salvar | Ao reconectar | Exemplo |
|---|---|---|---|
| Tempo conectado | Guarde o relógio lógico com os efeitos. | Retome o relógio e acumule apenas tempo conectado. | Ferramenta alugada por tempo de uso. |
| Tempo do mundo | Grave também o instante do mundo ao salvar. | Avance pelo tempo decorrido segundo o servidor. | Tempestade em uma região. |
| Tempo de instância | Associe o relógio a uma expedição. | Restaure apenas se a expedição original ainda valer. | Bênção restrita a uma sala. |

Use uma base de tempo por registro de efeitos. Se o personagem tiver efeitos de mundo e de tempo conectado, avance dois registros independentes e combine os termos escolhidos com identificadores distintos. Não compare diretamente o relógio monotônico iniciado com um processo ao relógio de outro processo. Guarde o deslocamento lógico e restaure a partir de uma referência confiável. Ignore horários enviados pelo cliente ao decidir se uma dose ainda vale.

Na persistência real, inclua a identidade do ator, versão do esquema, revisão do catálogo, tempo lógico, efeitos, inventário, revisão do personagem e recibo do pedido. Verifique os nomes e as definições dos efeitos na revisão salva do catálogo. Ao migrar um ID removido, decida se ele deve vencer, ser convertido ou interromper o carregamento para revisão. Trate falhas de leitura como eventos de recuperação. Voltar ao estado vazio poderia remover uma penalidade ou apagar um benefício concedido por outro jogador.

## 4. Integre as regras ao servidor

- Vincule a identidade à sessão do servidor. O comando simulado contém apenas `seq`, `kind` e `item`. Confira no servidor o acesso à bancada, a propriedade do item, a origem do efeito, a revisão da receita e a recarga.
- Avance o relógio por uma fonte confiável antes de avaliar o pedido. No laboratório, os comandos aceitos avançam `seq` e o tempo sozinho preserva o número. Use uma revisão crescente independente para a tela. Duas telas da mesma sequência de comando podem mostrar valores diferentes com a passagem do tempo.
- Serialize as mudanças por ator. Em um banco compartilhado, confira a revisão atual do personagem e grave inventário, efeitos, recibo e projeção pendente juntos. O [exercício SQLite](../examples/storage/README.pt-BR.md) mostra como repetir pedidos. Uma transação no banco não consegue desfazer diretamente uma chamada externa ao jogo.
- Nos pedidos repetidos, devolva um recibo confirmado. O laboratório lembra o último comando aceito. Um servidor real precisa de chaves de idempotência por personagem, geração da sessão e operação por todo o prazo de repetição.
- Envie [um estado validado](../14-ui-development/README.pt-BR.md) após confirmar a mudança. Um observador pode precisar de uma animação ou silhueta. Preserve o inventário, as fontes ocultas e a memória de cálculo no servidor.
- Para muitos atores, agende o próximo vencimento sem recalcular todos os registros a cada quadro. Inclua revisão do ator e prazo no agendamento. Uma renovação torna o agendamento anterior obsoleto. Confira a linha vigente antes de encerrar qualquer efeito.

## 5. Diagnostique os erros

| Sintoma | Primeira verificação | Experimento |
|---|---|---|
| O efeito nunca acaba | Confira a unidade do relógio e o `until` original. | Avance exatamente até o vencimento sem emitir outro comando. |
| O tônico errado vence a disputa | Inspecione prioridade, vagas e IDs duplicados. | Inverta a ordem de concessão e compare os IDs selecionados. |
| A cura remove o efeito de outro jogador | Confira o filtro. | Coloque duas fontes no mesmo grupo e remova apenas uma delas. |
| Reconectar aumenta a visão | Verifique os dados permanentes e os efeitos salvos. | Restaure a mesma cópia duas vezes e compare os relatórios. |
| Mensagens atrasadas estendem bônus | Veja a sequência do comando aceito. | Reenvie o pedido da mesma dose após o vencimento com o [simulador](../packages/skymp-test-kit/README.pt-BR.md). |
| Um cliente mostra uma penalidade antiga | Compare a sequência de comando com a revisão da tela. | Deixe um efeito vencer entre duas projeções de resto idênticas. |

Execute `node --test examples/apothecary/lab.test.js` para conferir os casos integrados. No teste manual em jogo, use um perfil descartável e dois jogadores. Conceda o efeito a um ator, observe o que o outro vê, desconecte antes do vencimento, reconecte e compare as telas com o relógio do servidor. Registre as versões, a regra de contagem de tempo desconectado e, separadamente, os resultados esperados e observados.
