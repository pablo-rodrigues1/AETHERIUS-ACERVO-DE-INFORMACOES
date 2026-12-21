# 14 • HUD em navegador para Skyrim Platform

[English](README.md) · [Executar o Ridgeline localmente](../examples/hud/README.pt-BR.md) · [API da ponte](../packages/skymp-ui-bridge/README.pt-BR.md)

Comece com um indicador passivo. Ele precisa resistir a mensagens duplicadas, à reabertura de menus e à troca da página. Depois decida se a interface precisa capturar o teclado. Este capítulo usa uma rota original com cinco paradas e um protocolo local de estado completo. Dispensa dados do jogo em produção.

## Identifique os limites de cada ambiente

As referências abaixo compartilham a revisão `9fb39136d1d75cd9415d7e903f64279e205185d9`. Confira as declarações fornecidas na versão exata do cliente antes da integração.

| Camada | Interface verificada | Responsabilidade nesta proposta |
| --- | --- | --- |
| [Navegador da Skyrim Platform](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/skyrim_platform/browser.md) | Página padrão `Data/Platform/UI/index.html` e função `window.skyrimPlatform.sendMessage` | Desenhar a tela e avisar quando estiver pronta. |
| [Declarações do plugin](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skyrim-platform/src/platform_se/codegen/convert-files/Definitions.txt) | O evento `browserMessage` expõe um vetor de argumentos de tipo desconhecido. A função `browser.executeJavaScript` recebe texto de código. | Conferir tipos. Enviar um evento fixo com a mensagem escapada no campo detail. |
| [Serviço de navegador do SkyMP](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/browserService.ts) | Gerencia foco, visibilidade dos menus e uma notificação `front-loaded`. | Preservar o ciclo de vida do cliente e coordenar o uso da interface com o responsável. |
| Seu adaptador de servidor | Específico de cada projeto | Determinar a parada real pela sessão autenticada. Expor somente o necessário para desenhar a tela. |

Em um perfil isolado, confira primeiro o caminho padrão da página. Em um conjunto compartilhado de mods, identifique o arquivo que prevalece no gerenciador. Integre um componente ao código dessa página ou combine um ponto de extensão com o responsável. Substituir o arquivo pode inutilizar outras interfaces. O guia do navegador alerta para problemas com `loadUrl` local no Mod Organizer 2. Prefira a página padrão no sistema de arquivos virtual.

## Implemente uma integração pequena

Os trechos abaixo ilustram um adaptador. Compile separadamente a página e o plugin. Importe a ponte local em cada ambiente, ajustando os caminhos à sua estrutura. Se o navegador embutido restringir módulos, empacote as importações da página em um script local. Mantenha o resultado em um perfil de desenvolvimento isolado. Não distribua arquivos licenciados do jogo com o exemplo.

**Entrada da página.** Inclua um span com id `stop` no HTML. Execute o código quando o elemento e a ligação nativa estiverem disponíveis. Registre o ouvinte uma única vez, antes do aviso de prontidão.

```js
import { createChannel, EVENT_NAME } from './bridge/index.js';

const stops = ['Acampamento', 'Travessia', 'Moinho', 'Arco', 'Cume'];
const incoming = createChannel('ridge.view', n => Number.isInteger(n) && n >= 0 && n < stops.length);
const target = document.getElementById('stop');
function update(event) {
  const result = incoming.receive(event.detail);
  if (result.ok) target.textContent = stops[result.data];
}
window.addEventListener(EVENT_NAME, update);
window.skyrimPlatform.sendMessage('ridge.ready', 1);
// Ao desmontar o componente, chame window.removeEventListener(EVENT_NAME, update).
```

**Entrada do plugin.** Registre o ouvinte antes do sinal de prontidão. A simulação usa um único valor local. Ao adaptá-la, conecte a função exportada a uma fonte confiável de estado confirmado.

```js
import { on, browser } from 'skyrimPlatform';
import { createChannel, browserScript } from './bridge/index.js';

const isStop = n => Number.isInteger(n) && n >= 0 && n < 5;
const outgoing = createChannel('ridge.view', isStop);
let current = 0;
let sequence = 0;
let ready = false;

function publish() {
  if (!ready) return;
  const message = outgoing.encode(++sequence, current);
  browser.executeJavaScript(browserScript(message));
}
on('browserMessage', event => {
  const args = event.arguments;
  if (args.length !== 2 || args[0] !== 'ridge.ready' || args[1] !== 1) return;
  ready = true;
  publish();
});
export function onConfirmedStop(value) {
  if (!isStop(value) || value === current) return;
  current = value;
  publish();
}
```

O sinal de prontidão pertence ao exemplo e é independente de `front-loaded` do cliente. Em produção, limite tentativas, controle a frequência das respostas e remova ouvintes ao recarregar. Se a página abrir antes do plugin, repita o pedido com prazo finito e pare na primeira atualização aceita. Ao desconectar, oculte dados antigos, isole eventos anteriores, descarte o receptor e recrie ambos os lados para a próxima sessão. Quando apenas a página recarregar, mantenha o contador do produtor e envie o estado completo atual.

## Separe controle e apresentação

- Mantenha o HUD passivo sem foco. Em um menu interativo, solicite foco ao cliente, devolva-o ao cancelar, desconectar ou fechar por qualquer caminho e restaure o responsável anterior. Ocultar a página e liberar o foco são operações distintas.
- Trate ações da interface como solicitações. Uma mensagem válida não comprova permissão nem propriedade. Alterações no servidor exigem autorização própria, conferência de limites, proteção contra duplicidade e resultado persistente. Mostre o estado pendente até a confirmação.
- Insira dados em nós de texto. Evite concatenar rótulos, mensagens e nomes de jogadores em código executável. Restrinja recursos aos arquivos locais confiáveis. Consulte a [política de scripts da MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src) antes de testar uma política de conteúdo na versão exata do CEF.
- Agrupe valores repetidos. Em atualizações frequentes, retenha apenas o estado aceito mais recente e desenhe em um único callback de animação. Meça mensagens recebidas, descartes por motivo e escritas reais no DOM durante o mesmo cenário. Mantenha dados privados fora dos registros de diagnóstico.

## Verificação em um cliente isolado

| Verificação | Evidência esperada | Primeiro ponto de diagnóstico |
| --- | --- | --- |
| Laboratório local | Repetição e dado inválido preservam a sequência 1. A próxima atualização chega a 2. | Caminhos dos módulos, formato da mensagem e validador. |
| Abertura | A página envia o aviso de prontidão uma vez e mostra Acampamento. | Arquivo de UI prevalente, ligação nativa, ordem dos ouvintes e destino da compilação. |
| Alteração e recarga | Ao chamar `onConfirmedStop(2)`, aparece Moinho. Ao recarregar, o Moinho reaparece. | Último estado completo e duração de cada contador. |
| Pausa e retorno | Abra o inventário e feche-o. A visibilidade retorna e as teclas de movimento funcionam. | Eventos de menu e responsável pelo foco. |
| Reconexão | A parada do personagem anterior não aparece nem por um instante. | Encerramento de sessão, eventos pendentes e modelo de tela desatualizado. |
| Escala e idioma | Rótulos legíveis nas resoluções desejadas, incluindo traduções longas. | Margens de segurança, fontes alternativas, escala e contraste. |

Os testes fornecidos cobrem a lógica JavaScript e controles simulados. Renderização nativa, foco, empacotamento do plugin, prioridade dos mods e transporte multiplayer dependem de testes específicos de integração no cliente.
