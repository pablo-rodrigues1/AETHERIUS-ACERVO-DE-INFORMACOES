# Projeto inicial para SkyMP · aviso individual

[English](README.md) · [Instalação nativa](../../08-getting-started/README.pt-BR.md) · [Tipos](gamemode.d.ts)

Acompanhe o caminho de uma solicitação do jogador até uma propriedade controlada pelo servidor e a exibição da resposta. O exemplo não inclui recursos do jogo, contas, credenciais ou regras do Aetherius. O laboratório local requer Node.js 22.14+ e **nenhuma dependência npm**.

```sh
cd templates/skymp-server-starter
node --test
node demo.cjs
```

Os resultados esperados são `written`, `unchanged` e `rejected`, nessa ordem. A demonstração chama a função do servidor. Os [testes](starter.test.cjs) também executam os dois trechos fixos do cliente com um servidor e quadros simulados. A validação nativa e a partida exigem o ambiente de jogo.

## Carregamento e personalização

Em um laboratório SkyMP **novo e isolado**, copie apenas [gamemode.js](gamemode.js) como script e defina `gamemodePath` como `gamemode.js`. O [carregador](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/index.ts) copia o arquivo para um diretório temporário, disponibiliza `globalThis.mp` e carrega a cópia. Ali, importações relativas procurariam módulos ao lado da cópia temporária. Preserve o GameMode em produção. Quando `globalThis.mp` existe, o arquivo registra as funções automaticamente. Carregue-o uma única vez.

Para personalizar, edite a chamada **dentro** da última condição no arquivo copiado.

```js
install(globalThis.mp, { revision: 2, message: 'A oficina abre no sábado.' });
```

Em testes sem `mp` global, `require('./gamemode.js').install(host, options)` registra as funções e devolve um manipulador síncrono de diagnóstico. As [declarações de tipos](gamemode.d.ts) descrevem apenas a parte da API utilizada. O texto segue como dado e nunca é interpolado no código executado pelo cliente.

| Campo | Valor aceito | Função |
|---|---|---|
| `revision` | Inteiro de 1 a 999999 | Rótulo visível. É possível restaurar um número anterior. |
| `message` | Uma linha com conteúdo, até 150 unidades UTF-16 | Texto definido pelo servidor para o console do jogador. |
| `labWelcome` | Nome reservado da propriedade | Guarda o texto formatado atual por ator. |
| `_labWelcome` | Evento reservado sem argumentos | Solicita a mensagem atual. |

## Entrega e falhas

1. A [fonte de eventos](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeEventSourceService.ts) aguarda até 300 atualizações pelo identificador do jogador no servidor. Assim que ele aparece, envia o evento sem argumentos. Se o prazo expirar, reconecte após o carregamento do perfil.
2. [O SkyMP acrescenta a referência do remetente](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/gamemode_events/CustomEvent.cpp). A função recusa argumentos adicionais e identificadores fora do intervalo inteiro de 1 a 4294967295. Consulta o [tipo de ator](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/TypeBinding.cpp) e a [conexão ativa](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/IsOnlineBinding.cpp) no servidor.
3. Um texto idêntico dispensa nova gravação. O texto atualizado substitui o aviso anterior do laboratório. Valores de formato desconhecido ficam intactos. A [implementação nativa](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/CustomPropertyBinding.cpp) aplica a visibilidade individual, sem atualização de vizinhos.
4. A [atualização da tela](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts) usa `ctx.state.labLastNotice` para evitar mensagens consecutivas iguais. Após reconectar, o aviso salvo pode aparecer antes da atualização. O estado não garante leitura ou entrega única.

| Diagnóstico | Retorno nativo | Significado |
|---|---|---|
| `written` / `unchanged` | `true` | A gravação retornou normalmente ou o texto já estava atualizado. |
| `rejected` / `inactive` | `false` | Solicitação inválida ou ator indisponível. |
| `conflict` / `unavailable` | `false` | Estado desconhecido ou exceção nativa. Confira os dados antes de repetir. |

O [receptor nativo](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/ScampServerListener.cpp) consome um booleano ou undefined. Os diagnósticos em texto permanecem na função testável. O retorno não transmite mensagem de confirmação ou recompensa ao cliente.

## Antes de abrir o jogo

Neste diretório, rode `node preflight.cjs /caminho/do/servidor`. O verificador compara o [perfil do laboratório](server-settings.lab.json) e confere oito arquivos não vazios sem iniciar o servidor. Sai com código 0 no sucesso ou 1 e uma lista de divergências. Não autentica recursos, valida binários, testa rede ou certifica configurações arbitrárias. Restrinja perfis offline ao ambiente local isolado. Consulte a instalação nativa para verificar o jogo e desfazer a experiência.
