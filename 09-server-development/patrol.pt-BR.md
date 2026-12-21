# Programar uma ronda sem receber coordenadas no pedido

[English](patrol.md) · [Servidor](README.pt-BR.md) · [Modelo de patrulha](../templates/skymp-patrol/README.pt-BR.md) · [Código completo](../templates/skymp-patrol/gamemode.js)

Um guarda precisa passar pelo cais, pelo moinho e pela torre. Um segundo jogador observa de perto. Como contar a torre apenas depois do moinho e mostrar a contagem somente ao guarda?

## Acompanhe uma observação

1. O script estático do cliente agenda um `update` por vez. Aguarda um identificador de personagem e envia `ctx.sendEvent()` sem argumentos. Depois da primeira emissão, espera ao menos um segundo pelo relógio local. Um relógio que retrocede pode interromper as emissões. O teto de quadros limita o ensaio.
2. O SkyMP acrescenta o identificador do remetente. O ouvinte `_labPatrol` rejeita qualquer argumento adicional. Ele exige um `MpActor` online e vivo. O identificador de formulário serve à sessão do jogo. Para persistir fora dela, resolva uma identidade de personagem estável no servidor.
3. O progresso fica na propriedade `labPatrol` do ator. Sem registro anterior, o próximo ponto é `points[0]`. Após a primeira gravação, `step` vale 1, índice do segundo ponto. Um último avanço produz `finished`. Leituras seguintes retornam `complete` sem regravar a propriedade.
4. A leitura de `locationalData` traz `cellOrWorldDesc` e `pos` juntas. A área deve coincidir exatamente. Em seguida `Math.hypot(dx, dy, dz)` mede a distância. Um piso acima da torre pode ter X e Y corretos e ainda ficar fora do alcance.
5. `mp.set` atualiza o estado do personagem. O código do dono filtra linhas consecutivas iguais com `ctx.state`. O vizinho não recebe a propriedade. O ouvinte nativo devolve booleano. O diagnóstico textual fica na função retornada por `install`.

## Desenhe pontos que possam ser testados

No exercício inicial, o raio é 8. O ponto 1 está em `[0,0,0]`, o ponto 2 em `[80,0,0]` e o ponto 3 em `[80,60,24]`. Uma posição `[0,0,8]` conta. Uma posição `[0,0,8.01]` falha. A distância mínima entre dois centros precisa exceder 16 para impedir dois avanços sucessivos sem sair do lugar. Essa separação também exclui trajetos circulares que repetem o primeiro posto no fim. Para voltar ao cais, coloque um ponto de encerramento separado.

Para uma rota real, ande pelo ambiente de homologação e registre, somente ali, a área e a posição observadas pelo host em cada parada. Escolha um trecho curto em uma única área. Evite transições de interior, escadas entre pisos e postos atravessados em menos de um intervalo de amostragem. Ajuste a rota a partir do tempo que o jogador permanece em cada local. Não publique os registros de jogadores.

## Verifique no ambiente certo

```sh
node templates/skymp-patrol/demo.cjs
node --test templates/skymp-patrol/patrol.test.cjs
```

Os [testes](../templates/skymp-patrol/patrol.test.cjs) executam os dois trechos de cliente com relógio e callbacks simulados. Para validar a parte nativa, siga a [instalação](../08-getting-started/README.pt-BR.md), copie apenas a entrada adaptada e reinicie o ambiente de homologação.

| Ação em homologação | Dono | Observador e servidor |
| --- | --- | --- |
| Entrar com dois personagens | Nenhuma contagem nova fora do raio | Conferir registro do GameMode e versão carregada |
| Parar no primeiro posto | Uma linha 1/3 | O vizinho fora do posto fica sem contagem |
| Saltar ao terceiro e voltar ao segundo | Só o segundo gera 2/3 | Conferir exatamente duas gravações até aqui |
| Reconectar e terminar | O progresso esperado depende do estado preservado pelo host | Registrar o comportamento real de recarga e salvamento |
| Permanecer no fim | A contagem estabiliza em 3/3 | Nenhuma gravação extra por repetição |

## Diagnóstico e extensão

- `conflict` preserva formato desconhecido ou outra versão da rota. Trocar apenas as coordenadas e manter o ID reaproveitaria o progresso sem perceber. Defina uma migração explícita em uma cópia do mundo.
- `bad-location` pede inspeção dos tipos do adaptador. `unavailable` inclui falha durante a gravação. Releia o estado antes de qualquer compensação.
- O intervalo do cliente apenas controla o ritmo da demonstração. Aplique orçamento por sessão no servidor antes de usar em escala. A posição conhecida pelo host pode refletir movimento sincronizado pelo cliente. Ela sozinha não comprova o caminho percorrido.
- Para uma recompensa, grave uma conclusão única por personagem, versão e rodada em armazenamento transacional. Projete o marcador visível depois da confirmação. Estude o [mercado com recibos](../13-database/market.pt-BR.md) antes de mover valor.

## Pontos conferidos na revisão de referência

- [Server · requireTemp](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/index.ts)
- [Server · CustomEvent](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/gamemode_events/CustomEvent.cpp)
- [Server · LocationalDataBinding](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/LocationalDataBinding.cpp)
- [Server · CustomPropertyBinding](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/CustomPropertyBinding.cpp)
- [Client · gamemodeEventSourceService](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeEventSourceService.ts)
- [Client · gamemodeUpdateService](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts)
