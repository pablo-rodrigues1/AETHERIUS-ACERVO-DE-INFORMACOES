# Do plugin de conteúdo ao perfil de mods testado

[English](README.md) · [Guia inicial](../08-getting-started/README.pt-BR.md) · [SkyMP 9fb39136](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

Faça uma pequena mudança por vez. Os exercícios usam uma placa fictícia sem recompensas, um script que apenas registra mensagens e uma DLL opcional para diagnóstico. Você precisa dos próprios arquivos do jogo obtidos legalmente e de ferramentas compatíveis de desenvolvimento no Windows. A entrega não inclui recursos nem binários do jogo. Valide tudo em perfil separado e mundo descartável antes de considerar uma implantação.

## Destino de cada artefato

| Artefato | Cliente | Servidor |
|---|---|---|
| Plugin de registros | Dependências correspondentes e ordem de carregamento ativa | Registros correspondentes em `dataDir` e `loadOrder` conforme o servidor |
| Arquivo de recursos | Instale os recursos conforme os termos do mod. | A revisão procura um BSA com mesmo nome base ao gerar o manifesto. Não presuma que o servidor leia scripts dentro dele. |
| Papyrus | `.psc` é o fonte. O jogo consome o `.pex` compilado. | Coloque os scripts compilados necessários na pasta `scripts` dos dados do servidor. Confira o suporte às funções nativas e o envio dos eventos. |
| DLL SKSE | Confira a versão exata do jogo, carregador, biblioteca e dependências. | Nunca use uma DLL do cliente como extensão Node do servidor. |
| Modo de jogo | O cliente recebe os corpos de eventos e atualizações compartilhados pelo servidor. | Mantenha decisões e credenciais no servidor. Consulte o [laboratório de modo de jogo](../09-server-development/README.pt-BR.md). |

Registre versão do executável, loja, SKSE, SP, versões SkyMP do cliente e servidor e perfil. Confira a [tabela do SKSE](https://skse.silverlock.org/) separadamente da compatibilidade do SP e de cada DLL. Coincidência do nome comercial ou da loja de origem é evidência insuficiente. Nunca distribua mods alheios ou arquivos do jogo sem autorização.

## Laboratório 1 · Rastreie uma ativação

1. No Creation Kit, trabalhe em um plugin de teste próprio chamado `LabMarker.esp`. Crie um ativador e posicione uma referência em uma célula interna descartável. Registre o EditorID, nome do arquivo, ID local do registro, lista de dependências e célula. Evite fixar no código o FormID completo observado em uma ordem específica.
2. Associe o novo script abaixo à referência e compile-o no Creation Kit correspondente ao jogo. Confira se o nome do script coincide com o arquivo-fonte. Verifique o horário de geração de `LabMarkerTrace.pex` no perfil de teste.

```papyrus
Scriptname LabMarkerTrace extends ObjectReference

Event OnActivate(ObjectReference akActionRef)
    If akActionRef != None
        Debug.Trace("LabMarker activated")
    EndIf
EndEvent
```

3. Teste primeiro localmente. Habilite o registro e rastreamento do Papyrus apenas no perfil descartável, ative o objeto uma vez e procure o marcador no registro do Papyrus. Restaure as opções anteriores. O registro local demonstra apenas a execução local.
4. Para testar o servidor separadamente, alinhe registros e dependências e coloque o script compilado em `data/scripts` quando usar a pasta padrão. Use o par validado de cliente e servidor. Confira o envio real da ativação e o registro do servidor nessa versão. O `PapyrusDebug.cpp` indicado nas fontes encaminha `Trace` ao registro do servidor. A presença do método não garante a entrega do evento ao objeto.
5. Repita com outro personagem e reconecte. Se aparecerem duas mensagens, identifique o processo responsável por cada uma. O evento pode ocorrer após o processamento normal do jogo. Nunca use a mensagem como veto prévio ou conceda a mesma recompensa nos dois ambientes.

Para investigar um método, procure `Register` na classe correspondente e depois confira sua implementação. Nesta revisão, `Game.GetPlayer` resolve um ator padrão por uma política de compatibilidade e pode ficar sem ator. Prefira o argumento do evento ao identificar o ativador. Depois confirme a posse pelo estado autenticado no servidor antes de qualquer efeito persistente.

## Laboratório 2 · Confira o manifesto e o perfil entregue

Use uma cópia da configuração completa do servidor. Acrescente o plugin em `loadOrder` depois das dependências. Neste gerador use extensão minúscula `.esp` ou `.esm`. A rotina de nomes verifica explicitamente essas duas extensões. Avalie os outros formatos na distribuição específica. Reinicie o servidor isolado para regenerar `data/manifest.json`. Mantenha os manifestos gerados fora do controle de versão.

A verificação local abaixo recebe o manifesto e **os nomes esperados dos plugins em ordem**. Salve como `order.cjs`. Execute `node order.cjs data/manifest.json Skyrim.esm LabMarker.esp` apenas em uma simulação de dois plugins. Em um perfil real, forneça a lista completa. O teste confere apenas estrutura e ordem. Arquivos no disco e autenticidade ficam fora da verificação.

```js
const fs = require("node:fs");
const assert = require("node:assert/strict");
const [file, ...expected] = process.argv.slice(2);
assert.ok(file && expected.length > 0);
const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
assert.equal(manifest.versionMajor, 1);
assert.deepEqual(manifest.loadOrder, expected);
assert.ok(Array.isArray(manifest.mods));
for (const name of expected) {
  const entries = manifest.mods.filter(m => m.filename === name);
  assert.equal(entries.length, 1, name);
  assert.ok(Number.isSafeInteger(entries[0].size) && entries[0].size > 0);
  assert.ok(Number.isInteger(entries[0].crc32));
}
console.log("order ok");
```

Compare o arquivo gerado com o conteúdo recebido pelo cliente. O gerador da revisão pode listar o BSA junto ao plugin em `mods`. O cliente consultado busca o manifesto pela API central, lê `mods` e compara a sequência com `Game.getModCount` e `Game.getModName`, incluindo tamanho e CRC32. Um intermediário ou uma versão modificada pode alterar essa lista. Quando a divergência vier depois de um BSA, registre o primeiro índice diferente nas listas gerada, entregue e local antes de reempacotar arquivos. Corrija a origem da divergência e mantenha a verificação ativa.

## Laboratório 3 · Plugin nativo opcional de diagnóstico

Use ambiente Windows x64 com CMake, MSVC e um pacote CommonLibSSE NG instalado e acessível ao CMake. Siga as instruções do gerenciador de pacotes da biblioteca e fixe a revisão das dependências. Os arquivos mínimos abaixo usam a API da revisão `b93280e8`. Eles demonstram apenas a inicialização. Confira o suporte à versão-alvo do jogo antes de compilar para distribuição.

```cmake
# CMakeLists.txt
cmake_minimum_required(VERSION 3.24)
project(LabMarker VERSION 0.1.0 LANGUAGES CXX)
find_package(CommonLibSSE CONFIG REQUIRED)
add_commonlibsse_plugin(LabMarker SOURCES plugin.cpp)
target_compile_features(LabMarker PRIVATE cxx_std_23)
```

```cpp
// plugin.cpp
#include <SKSE/SKSE.h>

SKSEPluginLoad(const SKSE::LoadInterface* runtime)
{
    if (!runtime) return false;
    SKSE::Init(runtime);
    return true;
}
```

```powershell
cmake -S . -B build -G "Visual Studio 17 2022" -A x64
cmake --build build --config Release
```

Configure a partir da pasta do projeto. Informe o conjunto de ferramentas do gerenciador de pacotes no preset ou ambiente CMake se necessário. Instale a DLL em perfil separado em `Data/SKSE/Plugins`. Confirme a aceitação no registro do carregador, retire a DLL de teste e verifique a inicialização original. Guarde os símbolos de diagnóstico separados dos binários distribuídos. Resolva dependências ausentes, versões incompatíveis ou DLLs duplicadas antes de investigar o comportamento de rede.

## Critérios de entrega e reversão

- Exporte os arquivos efetivamente carregados do perfil virtual. Separe trabalho próprio, dependências externas, arquivos locais obrigatórios e saídas geradas. Registre os links de instalação e licenças.
- Teste o perfil de referência, depois somente conteúdo, conteúdo com scripts e, por fim, os componentes nativos opcionais. Em cada variante registre inicialização, entrada na célula, ativação por dois jogadores, desconexão e reinício limpo.
- Pare na primeira divergência. Restaure em conjunto o perfil anterior, a configuração correspondente e a cópia do mundo. Remover um plugin de um mundo persistente pode deixar referências inválidas. Repita os mesmos testes após a restauração.

## Fontes e pontos de verificação

- [SKSE](https://skse.silverlock.org/)
- [Papyrus Index · OnActivate](https://papyrus.bellcube.dev/skyrimse/script/objectreference/event/onactivate/)
- [SkyMP · PapyrusDebug](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/script_classes/PapyrusDebug.cpp)
- [SkyMP · PapyrusGame](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/script_classes/PapyrusGame.cpp#L131-L143)
- [SkyMP · PapyrusObjectReference](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/cpp/server_guest_lib/script_classes/PapyrusObjectReference.cpp#L932-L961)
- [Server data](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_server_data_directory.md)
- [Manifest generator](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/manifestGen.ts)
- [Client manifest](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/settingsService.ts)
- [Client verification](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/loadOrderVerificationService.ts)
- [CommonLibSSE NG · CMake](https://github.com/CharmedBaryon/CommonLibSSE-NG/blob/b93280e832f263dbef44e44cbe2936622a02f91a/README.md)
- [CommonLibSSE NG · Init](https://github.com/CharmedBaryon/CommonLibSSE-NG/blob/b93280e832f263dbef44e44cbe2936622a02f91a/include/SKSE/API.h)
- [CommonLibSSE NG · SKSEPluginLoad](https://github.com/CharmedBaryon/CommonLibSSE-NG/blob/b93280e832f263dbef44e44cbe2936622a02f91a/include/SKSE/Interfaces.h)
