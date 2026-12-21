# Escolha um sistema para o seu servidor

[English](README.md) · [23 bibliotecas](../packages/README.pt-BR.md) · [Exportar o kit](../tools/README.pt-BR.md) · [Primeiro servidor](../08-getting-started/README.pt-BR.md)

Parta de uma situação que você quer testar. Cada roteiro inclui código, um resultado observável e uma explicação do que precisa ficar sob controle do servidor. Os exemplos têm personagens, regras e números inventados para estudo. Use a raiz do repositório ou de uma exportação e Node.js 22.14+ com SQLite.

```sh
npm run labs -- --list
npm run labs -- patrol quarry harbor
npm run labs
```

O primeiro comando lista as opções. O segundo executa três roteiros na ordem indicada. O último roda os 12 laboratórios e os 2 modelos de GameMode em processos locais separados. Para a interface, usa uma simulação do documento. Para ver a interface no navegador, siga o [guia do HUD](hud/README.pt-BR.md).

| Nome | Abrir exemplo | O que observar | Projeto |
| --- | --- | --- | --- |
| `patrol` | [Patrulha do estuário](../templates/skymp-patrol/README.pt-BR.md) | A torre só conta depois do moinho. Outro personagem permanece na etapa inicial. | [Guia](../09-server-development/patrol.pt-BR.md) |
| `quarry` | [Pedreira e ferramentas](quarry/README.pt-BR.md) | Três pessoas e duas vagas. Reenviar um pedido mantém o desgaste e o pagamento. | [Guia](../12-gameplay-engineering/quarry.pt-BR.md) |
| `harbor` | [Mercado de consignação](harbor/README.pt-BR.md) | O painel reinicia após registrar a venda. O comprador mantém 18 créditos. | [Guia](../13-database/market.pt-BR.md) |
| `apothecary` | [Alquimia e atributos](apothecary/README.pt-BR.md) | Uma lente substitui outra, expira e devolve a prioridade à anterior. | [Guia](../12-gameplay-engineering/effects.pt-BR.md) |
| `ruins` | [Masmorras e saques](ruins/README.pt-BR.md) | Compare o sorteio de três baús com a distribuição prevista por sala. | [Guia](../12-gameplay-engineering/ruins.pt-BR.md) |
| `commons` | [Guildas e moradias](commons/README.pt-BR.md) | A troca de liderança invalida uma chave temporária de depósito. | [Guia](../12-gameplay-engineering/commons.pt-BR.md) |
| `post-office` | [Correio e mensageiros](post-office/README.pt-BR.md) | Duas tentativas de depósito entregam uma carta com dois parágrafos. | [Guia](../12-gameplay-engineering/mail.pt-BR.md) |
| `caravan` | [Montarias entre regiões](caravan/README.pt-BR.md) | Uma resposta atrasada deixa de reativar uma montaria antiga. | [Guia](../11-networking/leases.pt-BR.md) |
| `welcome` | [Aviso privado](../templates/skymp-server-starter/README.pt-BR.md) | Um aviso repetido não gera uma segunda gravação. | [Guia](../08-getting-started/README.pt-BR.md) |
| `workshop` | [Oficina](workshop/README.pt-BR.md) | Duas pipas são produzidas com uma cobrança. | [Guia](../20-architecture/README.pt-BR.md) |
| `expedition` | [Expedição](expedition/README.pt-BR.md) | Uma sessão vencida não atua no combate. Cada participante retira um prêmio. | [Guia](../12-gameplay-engineering/systems.pt-BR.md) |
| `operations` | [Controle de entrada](operations/README.pt-BR.md) | Uma permissão decide se a entrada pode abrir. | [Guia](../20-architecture/operations.pt-BR.md) |
| `storage` | [Recuperação](storage/README.pt-BR.md) | Restaure a cópia e repita um pedido que já foi confirmado. | [Guia](../13-database/README.pt-BR.md) |
| `hud` | [Interface local](hud/README.pt-BR.md) | O teste da interface rejeita duas mensagens e reinicia a sessão. | [Guia](../14-ui-development/README.pt-BR.md) |

## Quatro percursos de aprendizagem

1. **Da matéria-prima ao pagamento.** Rode `npm run labs -- quarry workshop harbor`. Desenhe o estoque em três momentos, antes de colher, depois de reservar e após vender. Identifique quem pode baixar uma unidade em cada etapa. Os exercícios têm estoques próprios. Em uma integração, escolha uma fonte oficial para a quantidade e grave o recibo junto da movimentação.
2. **Da preparação à recompensa.** Rode `npm run labs -- apothecary expedition ruins`. Acompanhe o tempo de um efeito, o retorno de uma pessoa ao grupo e o resgate de um baú. Depois rode `node examples/ruins/simulate.js 24000 73`. Alterar só a semente muda as frequências observadas e preserva a distribuição teórica.
3. **Uma cidade com cargos.** Rode `npm run labs -- commons post-office patrol`. Compare acesso à casa, leitura de carta e progresso de ronda. Um cargo de mensageiro permite conduzir a entrega. Mantenha a leitura do conteúdo vinculada aos participantes autorizados, mesmo se o mensageiro também for dirigente.
4. **O mundo após uma queda.** Rode `npm run labs -- caravan storage harbor`. Diferencie geração da montaria, revisão do registro e chave do pedido. Faça uma tabela de eventos atrasados e identifique quais devem ser descartados ou reconhecidos sem repetir o efeito.

## Passar de exemplo a projeto

Copie o kit com [export-kit](../tools/README.pt-BR.md), escolha uma única rota de interação e execute `npm run verify` antes de adaptar o código. Use os [contratos TypeScript em conjunto](../tests/world.ts) para descobrir quais dados cada módulo recebe. Em seguida escreva um teste da regra do seu mundo. Mantenha separados o personagem da sessão, as mensagens enviadas pelo jogador e os dados gravados pelo servidor. Registre a revisão do SkyMP e valide a experiência com [dois clientes de teste](../19-testing/README.pt-BR.md) antes de ativá-la em um mundo persistente.
