# Desenvolvimento de um modo de jogo no SkyMP

[English](README.md) · [Guia inicial](../08-getting-started/README.pt-BR.md) · [SkyMP 9fb39136](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

[Patrulha do estuário](patrol.pt-BR.md)

Comece com um mundo descartável e o [projeto inicial](../templates/skymp-server-starter/README.pt-BR.md). Este capítulo traz um exercício separado. Ele grava a última página aberta por um personagem em um guia de campo fictício. O personagem pode escolher qualquer página de um catálogo pequeno. O servidor define a revisão, os valores aceitos e quem pode ver o resultado.

## O que o servidor carrega

Nesta revisão, o programa em TypeScript lê a configuração, gera o manifesto, inicia o serviço de recursos, cria o servidor nativo, executa o ciclo de atualização, inicializa os sistemas e vincula o armazenamento antes de configurar o modo de jogo. O script recebe a variável global `mp`. A lista interna `systems` e as rotas HTTP pertencem a outros pontos de integração. Confira a exposição de cada método ao script.

O carregador resolve `gamemodePath` a partir do diretório de trabalho do processo e executa uma **cópia temporária** via CommonJS. Um `require('./catalog')` pode funcionar no teste local e falhar nesse diretório. Use um único arquivo JS independente ou empacote os módulos locais em um arquivo CommonJS para a versão de Node da sua distribuição do servidor. A versão do Node usada nos testes deste repositório é independente.

1. Use um diretório exclusivo do servidor. Registre o diretório de trabalho, o `gamemodePath` efetivo e as versões exatas de cliente e servidor.
2. Salve o exercício completo em `field-guide.js`. Para um laboratório separado, defina `"gamemodePath": "./field-guide.js"` na configuração existente. Preserve os outros campos obrigatórios. Execute `node --check field-guide.js`.
3. Inicie o servidor conforme a distribuição. Confirme o caminho impresso e a mensagem de registro. Conecte um cliente compatível com sua política de verificação habitual. Se a versão exigir assinatura dos trechos, use o processo de assinatura confiável da implantação antes do teste.
4. No primeiro uso, espere `Field guide: maps / 1` no console do jogador. Pedidos repetidos devem manter a revisão. Um segundo personagem deve ver apenas a própria página. Inicie ambos em clientes limpos para testar a visibilidade.

## Arquivo completo do laboratório

```js
const pages = new Set(["maps", "plants", "weather"]);
const key = "labGuidePage";
mp.makeProperty(key, {
  isVisibleByOwner: true,
  isVisibleByNeighbors: false,
  updateNeighbor: "",
  updateOwner: `
    const p = ctx.value;
    if (!p || !ctx.state || ctx.state.labGuideSeen === p.rev) return;
    ctx.sp.printConsole("Field guide: " + p.page + " / " + p.rev);
    ctx.state.labGuideSeen = p.rev;
  `
});
mp.makeEventSource("_labGuideOpen", `
  ctx.sp.once("update", () => ctx.sendEvent("maps"));
`);
mp._labGuideOpen = (actor, ...args) => {
  if (args.length !== 1 || !pages.has(args[0])) return;
  const page = args[0];
  const old = mp.get(actor, key);
  if (old != null) {
    if (!pages.has(old.page) || !Number.isSafeInteger(old.rev) ||
        old.rev < 1 || old.rev === Number.MAX_SAFE_INTEGER) {
      console.warn("labGuidePage invalid or exhausted");
      return;
    }
    if (old.page === page) return;
  }
  mp.set(actor, key, { page, rev: (old?.rev ?? 0) + 1 });
};
console.log("field-guide v1 registered");
```

A escolha de página é inofensiva por projeto. O exemplo não inclui repetição automática, limite de frequência ou transação atômica. Nunca o use isoladamente para compras. O pedido inicial ocorre uma única vez. Se chegar antes da associação do ator, pode ser descartado. Confirme a associação e repita com uma reconexão limpa.

## Interprete os contratos

| Camada | Contrato | Falha a tratar |
|---|---|---|
| Fonte do evento | O cliente executa um corpo estático e envia argumentos JSON. Eventos personalizados começam com `_`. | As variáveis externas ao corpo ficam indisponíveis. Nunca interpole dados de jogadores no código. |
| Manipulador | O código nativo identifica o ator pela conexão e insere seu FormID no início dos argumentos. | Os demais argumentos vêm do cliente. Recuse formatos inesperados e valores fora da faixa. |
| Propriedade personalizada | `mp.makeProperty` define a visibilidade. `mp.get` lê e `mp.set` grava um valor compatível com JSON. | Um valor ausente pode ser nulo ou indefinido. Trate registros malformados como problema de migração. |
| Apresentação | As rotinas do dono e dos vizinhos podem executar várias vezes. | Separe as chaves de estado temporário e evite renderização duplicada. Nunca conceda itens nesta etapa. |

A referência curta do cliente descreve `sendEvent` de forma imprecisa. Consulte a implementação da fonte de evento e o contexto de atualização antes de deslocar código entre eles. `ctx.get` lança uma exceção dentro dessa fonte. Leia o estado anterior no servidor.

Mantenha síncrono o manipulador nativo. A ponte aceita retorno indefinido ou booleano. Uma promessa devolvida por uma função assíncrona não representa uma decisão válida. Enfileire operações demoradas separadamente, confira novamente a sessão ativa e publique o resultado depois.

## Teste sem o jogo

Salve este segundo arquivo como `check.cjs` junto do exercício em uma pasta vazia e isolada. Execute `node check.cjs`. A simulação chama o manipulador do exemplo e verifica as decisões de escrita. Rede e persistência ficam fora do teste.

```js
const assert = require("node:assert/strict");
const rows = new Map();
let writes = 0;
globalThis.mp = {
  makeProperty() {}, makeEventSource() {},
  get: (actor, key) => rows.get(actor + "/" + key),
  set(actor, key, value) {
    writes++;
    rows.set(actor + "/" + key, value);
  }
};
require("./field-guide.js");
for (const page of ["maps", "maps", {}, "unknown", "plants"]) {
  mp._labGuideOpen(17, page);
}
mp._labGuideOpen(18, "maps", 17);
assert.equal(writes, 2);
assert.deepEqual(mp.get(17, "labGuidePage"), { page: "plants", rev: 2 });
assert.equal(mp.get(18, "labGuidePage"), undefined);
console.log("ok");
```

## Ciclo de vida e mudanças em produção

- O programa monitora alterações no modo de jogo. Uma mudança pode limpar as definições antes de concluir o novo registro. Valide em outra pasta e troque o artefato pronto em uma janela de manutenção. Registre a versão ao fim da inicialização e teste um evento real após a implantação. Um processo ativo dá pouca garantia.
- Em uma migração, separe a versão do formato da revisão de edição. Leia ambos os formatos na primeira entrega. Converta uma cópia, conte rejeições e confira os donos antes de habilitar a escrita nova. Guarde uma cópia restaurável do mundo antigo e a versão correspondente.
- Para dinheiro ou itens únicos, efetive a mudança e o recibo do pedido na mesma transação do armazenamento principal. Publique uma propriedade de exibição derivada após a confirmação. Ao reiniciar, reconstrua a exibição pelo estado confirmado. Consulte [persistência](../13-database/README.pt-BR.md) e [rede](../11-networking/README.pt-BR.md).
- Mantenha dados pessoais, segredos e cópias JSON fora dos relatos públicos. Registre identificador local de correlação, operação, resultado e duração. Se a atualização não chegar, confira caminho, registro, verificação do servidor pelo cliente, associação do ator e visibilidade, nessa ordem.

## Fontes e pontos de verificação

- [Host · setupGamemode / requireTemp](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/index.ts)
- [Settings](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/settings.ts)
- [Server API](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_serverside_scripting_reference.md)
- [Property binding](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/property_bindings/CustomPropertyBinding.cpp)
- [ActionListener · OnCustomEvent](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/ActionListener.cpp#L740-L764)
- [CustomEvent](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/gamemode_events/CustomEvent.cpp)
- [Client · event source](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeEventSourceService.ts)
- [Client · owner and neighbor](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/gamemodeUpdateService.ts)
- [ScampServerListener · OnMpApiEvent](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/addon/ScampServerListener.cpp)
