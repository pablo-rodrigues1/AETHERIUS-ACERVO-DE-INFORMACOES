# Desenvolvimento do cliente com Skyrim Platform

[English](README.md) · [Guia inicial](../08-getting-started/README.pt-BR.md) · [SkyMP 9fb39136](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

Crie um plugin de diagnóstico para distinguir a inicialização do JavaScript do carregamento de uma partida. Em seguida, inspecione uma propriedade replicada. O laboratório usa o exemplo TypeScript do projeto original. Separe um perfil de teste e versões compatíveis de Skyrim, SKSE e Skyrim Platform (SP). Confira os binários nas notas de cada versão. A revisão do repositório identifica apenas o código consultado.

## Escolha o contexto de execução

| Contexto | Ponto de entrada | Trabalho adequado |
|---|---|---|
| Plugin local do SP | Pacote JS em `Data/Platform/Plugins` | Entrada local, diagnóstico, renderização e assinaturas de eventos |
| Fonte de evento SkyMP | Texto estático de `mp.makeEventSource` executado com `ctx` | Comunicar uma intenção pequena, sujeita a validação, por `ctx.sendEvent` |
| Atualização de propriedade | `updateOwner` ou `updateNeighbor` registrado pelo servidor | Exibir `ctx.value` na visão local |
| Documento de interface | HTML/JS no navegador integrado | Desenhar a visão e enviar mensagens JSON restritas ao plugin |

Importar o SP em um plugin independente não fornece o `ctx` do modo de jogo. A chamada `window.skyrimPlatform.sendMessage` no navegador dispara o evento local `browserMessage`. Ações que afetem o estado compartilhado precisam de um caminho explícito com validação no servidor.

## Laboratório 1 · Diagnostique a inicialização

1. Obtenha a [pasta de exemplo original](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/tools/plugin-example) nessa revisão e trabalhe em uma cópia independente. Entre na pasta. Mantenha juntos o arquivo de dependências travadas, o `tsconfig.json` e a configuração do Webpack.
2. Confira as dependências. O exemplo fixa `@skyrim-platform/skyrim-platform` em `2.9.0` e associa `skyrimPlatform` a ele no compilador. O Webpack espera que o ambiente forneça o SP durante a execução. Instalar apenas os tipos não carrega a extensão no jogo.
3. Substitua `src/index.ts` pelo diagnóstico abaixo. Ele não registra nomes de jogadores nem altera objetos do jogo.

```ts
import { Game, once, printConsole } from "skyrimPlatform";

once("tick", () => printConsole("lab/runtime: ready"));
once("update", () => {
  const player = Game.getPlayer();
  if (!player) return;
  printConsole("lab/world: " + player.getFormID().toString(16));
});
```

4. Na pasta do exemplo, deixe `DEPLOY_PLUGIN` e `ZIP_PLUGIN` sem definição. Execute `npm ci` e `npm run webpack`. Com o nome original do projeto, espere `build/example-skyrim-platform-plugin.js`. Se o perfil usar outra versão do SP, confira as declarações correspondentes antes da entrega.
5. Instale somente esse arquivo no caminho virtual `Data/Platform/Plugins` do perfil de teste. Evite cópias com o mesmo nome. Inicie pelo carregador SKSE compatível. Procure a primeira mensagem no console do menu e a segunda após iniciar uma partida ou carregar um salvamento descartável. O identificador vale para esta execução.
6. Como controle negativo, remova o plugin de teste do perfil, reinicie e confirme que ambas as mensagens desapareceram. Restaure-o uma vez. Mensagens repetidas na mesma execução sugerem instalação duplicada ou recarga.

## Laboratório 2 · Inspecione um valor replicado

Use o [laboratório do servidor](../09-server-development/README.pt-BR.md). O trecho de `updateOwner` roda no cliente. Na cópia de teste, substitua somente o corpo dessa string pelo código abaixo. Siga o processo habitual de assinatura e implantação da versão. Reconecte com um perfil limpo.

```js
const value = ctx.value;
if (!ctx.state || !value || typeof value.page !== "string") return;
const signature = JSON.stringify([value.page, value.rev]);
if (ctx.state.labLastGuide === signature) return;
ctx.sp.printConsole("lab/owner: " + signature);
ctx.state.labLastGuide = signature;
```

A mensagem deve aparecer uma vez por mudança observada. Abrir o menu e variar o FPS não devem multiplicar as mensagens. Um vizinho tem outro contexto e a propriedade do exercício fica oculta para ele. A ausência da atualização pode indicar tanto um valor oculto quanto a falta de atribuição. Confira separadamente estado no servidor, registros de verificação no cliente e modelo do ator atual.

## Vida útil dos objetos e assinaturas

- `tick` já ocorre antes de carregar um mundo. Use-o para diagnósticos sem métodos do jogo. Acesse objetos ligados ao Papyrus em um evento compatível como `update`. A taxa de quadros independe da frequência das transações do servidor.
- Prefira `once` para inicialização. Em tarefas contínuas, guarde o identificador devolvido por `on` e chame `unsubscribe(handle)` ao fechar o recurso. Cancele o trabalho pendente ao desconectar ou carregar um salvamento. Uma resposta de sessão antiga não pode sobrescrever a tela da atual.
- Passe valores primitivos entre etapas assíncronas. Resolva novamente o ID local por `Game.getFormEx` e converta, por exemplo, com `Actor.from(form)`. Objeto ausente ou incompatível pode produzir `null`. Após mudar de mundo, confira de novo a sessão e a identidade mesmo quando o ID for encontrado.
- Tome cuidado com IDs dinâmicos e acima do intervalo positivo de 32 bits com sinal. Evite conversões bit a bit para armazenamento. Use as conversões do contexto para referências sincronizadas. Se o mapeamento for zero, espere ou abandone a operação.
- Na integração com o navegador, trate o foco e a visibilidade separadamente. Libere a entrada ao fechar, desconectar ou falhar na inicialização. Consulte [interfaces](../14-ui-development/README.pt-BR.md).

## Diagnóstico

| Sintoma | Primeira verificação | Evidência a coletar |
|---|---|---|
| Falha de compilação após atualizar dependências | Restaure os tipos, versões travadas e apelido da importação. | Versão do compilador e primeiro diagnóstico |
| Primeira mensagem ausente | Confira Skyrim/SKSE, carregamento do SP e arquivo prevalente no perfil virtual. | Perfil, versões e resumo do arquivo |
| Apenas a primeira mensagem | Confirme o carregamento de uma partida e a conclusão da rotina. | Exceção local e nome do evento |
| Diagnóstico local funciona, atualização do dono ausente | Compare versões e verificação do trecho recebido. | Versões e motivo da rejeição sem dados privados |
| Engasgos com muitos atores | Tire o processamento constante do ciclo por quadro e atualize só o que mudou. | Distribuição dos tempos por quadro com a mesma quantidade de atores |

## Fontes e pontos de verificação

- [Skyrim Platform](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/README.md)
- [TypeScript](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/tools/plugin-example/tsconfig.json)
- [Dependencies](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/tools/plugin-example/package.json)
- [Webpack](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/tools/plugin-example/webpack.config.js)
- [Events](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/skyrim_platform/new_events.md)
- [Papyrus](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/skyrim_platform/papyrus.md)
- [Browser](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/skyrim_platform/browser.md)
- [Game mode context](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/messages_gamemode/gamemodeApiCtx.ts)
- [Update service](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts)
- [Server JS verification](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/serverJsVerificationService.ts)
- [SKSE](https://skse.silverlock.org/)
