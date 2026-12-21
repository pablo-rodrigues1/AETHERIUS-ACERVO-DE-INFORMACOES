# Primeiro laboratório SkyMP · da pasta vazia ao aviso no jogo

[English](README.md) · [API do projeto inicial](../templates/skymp-server-starter/README.pt-BR.md) · [Revisão do motor](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

[Percursos e laboratórios](../examples/README.pt-BR.md)

Escolha uma pasta descartável fora de qualquer instalação em produção. A primeira experiência exige apenas Git e Node.js 22.14+. A etapa nativa usa uma compilação independente do SkyMP, dados da sua cópia licenciada do Skyrim Special Edition e, para visualizar o aviso, um cliente de jogo compatível. **Aqui foram executados os testes de contrato e a simulação local.** As demais etapas formam um roteiro manual baseado nas fontes indicadas.

## 1. Verifique o exemplo local

```sh
git clone https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES.git acervo
cd acervo/templates/skymp-server-starter
node --version
node --test
node demo.cjs
cd ../../..
```

O resultado esperado são seis testes aprovados, três decisões (`written`, `unchanged` e `rejected`) e uma gravação de estado. Se já possui este repositório, execute os dois comandos Node na [pasta do exemplo](../templates/skymp-server-starter/) e ajuste os caminhos relativos a seguir. Os dois comandos não baixam pacotes, iniciam servidores ou exigem login no jogo.

## 2. Fixe a revisão e as ferramentas

Na pasta que contém `acervo`, clone o motor separadamente. Use uma máquina de desenvolvimento. A compilação baixa dependências e pode executar scripts. Consulte os [termos do SkyMP](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/TERMS.md) e a licença de cada componente antes de distribuir arquivos. Este exemplo não inclui o motor, dados proprietários, plugins ou binários compilados.

```sh
git clone https://github.com/skyrim-multiplayer/skymp.git engine
cd engine
git checkout --detach 9fb39136d1d75cd9415d7e903f64279e205185d9
git submodule update --init --recursive
git rev-parse HEAD
```

Registre o commit completo, o estado dos submódulos, o sistema operacional, a arquitetura da CPU e as saídas de `node -v`, `cmake --version` e `yarn --version`. Use Node 22 de 64 bits a partir de 22.14, Yarn Classic, CMake 3.19+ e Git. O [guia de contribuição](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/CONTRIBUTING.md) ainda menciona Node 17. O [contêiner do projeto](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/Dockerfile) usa Node 22, a referência escolhida para este laboratório. Cada combinação de versões exige validação.

### Windows x64 · servidor e cliente

Instale o Visual Studio 2022 com desenvolvimento desktop em C++, o SDK do Windows e o SDK do .NET Framework. Tenha o Python disponível para as ferramentas de compilação. Abra o PowerShell de desenvolvedor do Visual Studio. O [projeto CMake](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/CMakeLists.txt) espera uma pasta chamada `build` na raiz do motor. Mantenha a instalação automática desativada.

```powershell
cmake -S . -B build -G "Visual Studio 17 2022" -A x64 -DOFFLINE_MODE=ON -DINSTALL_CLIENT_DIST=OFF
cmake --build build --config Release
```

Procure `build/dist/server` e `build/dist/client`. Omitir `SKYRIM_DIR` evita apontar para uma instalação existente do jogo e exige fornecer os arquivos mestre manualmente. Alguns testes do SkyMP dependem desses arquivos.

### Linux x64 · servidor

O [guia antigo do servidor](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_running_a_server.md) descreve distribuição exclusiva para Windows. A [automação de compilação Linux](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/.github/workflows/pr-linux-variants.yml) inclui Ubuntu 24.04 e outros ambientes. Use o [script do projeto](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/build.sh) com Ninja, Clang, CMake, Yarn e as bibliotecas de desenvolvimento indicadas na [receita de compilação](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/Dockerfile). O script procura Clang 20, depois 15 e por último o compilador sem sufixo de versão. Os comandos pressupõem as dependências instaladas.

```bash
./build.sh --configure -DCMAKE_BUILD_TYPE=Release -DOFFLINE_MODE=ON -DBUILD_CLIENT=OFF -DBUILD_SKYRIM_PLATFORM=OFF
./build.sh --build --target skymp5-server
```

Prepare o cliente no Windows. Para testar a partida completa com o perfil local abaixo, execute o cliente e o servidor na mesma máquina Windows. Um servidor Linux separado permite verificar a inicialização nativa e os registros. O endereço `127.0.0.1` de uma máquina não alcança a outra.

## 3. Monte uma cópia isolada do servidor

Permaneça em `engine`. Escolha **um** bloco e ajuste o caminho para a pasta `Data` da sua cópia licenciada. Não envie, publique ou versione esses arquivos. Mantenha dados, partidas salvas e registros fora dos dois repositórios Git. O laboratório substitui a configuração somente na cópia nova e usa os cinco nomes de arquivos definidos pelo [gerador oficial](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/cmake/scripts/generate_server_settings.cmake). Respeite maiúsculas e minúsculas no Linux.

### PowerShell

```powershell
$starter = "../acervo/templates/skymp-server-starter"
$sourceData = "D:/Games/Skyrim Special Edition/Data"
if (Test-Path ../lab-server) { throw "Use a fresh lab directory" }
Copy-Item build/dist/server ../lab-server -Recurse
New-Item ../lab-server/data -ItemType Directory -Force | Out-Null
Copy-Item "$starter/gamemode.js" ../lab-server/
Copy-Item "$starter/server-settings.lab.json" ../lab-server/server-settings.json
$profileData = Get-Content ../lab-server/server-settings.json -Raw | ConvertFrom-Json
foreach ($file in $profileData.loadOrder) {
  Copy-Item (Join-Path $sourceData $file) ../lab-server/data/ -ErrorAction Stop
}
node "$starter/preflight.cjs" ../lab-server
```

### Bash

```bash
(
  set -eu
  starter="../acervo/templates/skymp-server-starter"
  source_data="$HOME/Games/Skyrim Special Edition/Data"
  mkdir ../lab-server
  cp -a build/dist/server/. ../lab-server/
  mkdir -p ../lab-server/data
  cp "$starter/gamemode.js" ../lab-server/
  cp "$starter/server-settings.lab.json" ../lab-server/server-settings.json
  for file in Skyrim.esm Update.esm Dawnguard.esm HearthFires.esm Dragonborn.esm
  do
    cp "$source_data/$file" ../lab-server/data/
  done
  node "$starter/preflight.cjs" ../lab-server
)
```

Interrompa a instalação se algum comando falhar. O [verificador](../templates/skymp-server-starter/preflight.cjs) exige o perfil local exato, o GameMode independente, o módulo nativo, o pacote compilado do servidor e cinco arquivos mestre não vazios. A aprovação dessa etapa não confirma a compatibilidade binária, a identidade de um jogador ou a integridade dos mods.

## 4. Inicie e confira o servidor

O [modo offline](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/systems/login.ts) aceita um número de perfil escolhido pelo cliente. Use somente identidades e partidas descartáveis. Bloqueie conexões externas. Deixe livre a porta TCP local 1234, pois o [serviço de interface](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/ui.ts) procura nela um servidor de desenvolvimento e pode abrir uma porta auxiliar. Mantenha arquivos privados fora de `data`, pasta usada para servir recursos.

```sh
cd ../lab-server
node dist_back/skymp5-server.js
```

A pasta de execução determina os caminhos da [configuração](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/settings.ts), do [módulo nativo](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/scampNative.ts) e do [GameMode](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/index.ts). Procure `[lab] labWelcome registered` no registro. O processo pode permanecer ativo mesmo que o script falhe. Em outro terminal, confira o processo Node com `Get-NetUDPEndpoint -LocalPort 7777` e `Get-NetTCPConnection -LocalPort 3000 -State Listen` no Windows ou `ss -lntup` no Linux. Espere UDP 7777 e HTTP TCP 3000 somente em `127.0.0.1`. Interrompa se surgir qualquer porta externa inesperada.

## 5. Verifique a experiência no jogo

1. Prepare um perfil limpo no Windows, com cópia recuperável das partidas. Confira a versão do executável e a loja de origem ao escolher o [SKSE](https://skse.silverlock.org/) e as dependências do Skyrim Platform. Aplique a [distribuição do cliente](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_client_installation.md) da mesma revisão do motor nesse perfil, mantendo a estrutura de pastas.
2. Compare `Data/Platform/Plugins/skymp5-client-settings.txt` com os [valores locais gerados](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/cmake/scripts/generate_client_settings.cmake). Preserve os demais campos necessários e a política de assinaturas.

```json
{
  "server-ip": "127.0.0.1",
  "server-port": 7777,
  "gameData": { "profileId": 1 },
  "master": "",
  "server-master-key": null
}
```

3. O login offline não impede todas as requisições externas. O [serviço de resolução de endereço](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/settingsService.ts) pode consultar um serviço remoto. Use uma rede isolada durante o teste, confira o endereço resolvido e pare se ele divergir do endereço local. Clientes com [verificação por chaves confiáveis](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/serverJsVerificationService.ts) exigem código de cliente assinado. O exemplo fornece trechos sem assinatura. Use seu processo de assinatura autorizado quando necessário.
4. Abra o carregador do SKSE correspondente e conclua a preparação do personagem. Após aparecer no mundo, abra o console. Procure `[lab 1] Welcome to the local workshop.` Mantenha o console aberto por alguns quadros para conferir se o texto permanece sem repetição contínua.
5. Pare o servidor, altere a [mensagem na cópia](../templates/skymp-server-starter/README.pt-BR.md), reinicie e reconecte. Confira a nova revisão. A anterior pode aparecer brevemente. Esse teste verifica a atualização, sem confirmar que o jogador leu a mensagem.

## 6. Diagnóstico por sintoma

| Sintoma | Primeira verificação | Recuperação |
|---|---|---|
| Falha ao abrir `scam_native.node` | Pasta de execução, sistema, CPU e bibliotecas vinculadas | Recompile o servidor e o pacote em conjunto para o sistema de destino. |
| Arquivo mestre ausente ou manifesto divergente | Compare os nomes e a ordem nos dois perfis | Restaure os mesmos arquivos locais e reinicie. Preserve o manifesto gerado. |
| Registro de inicialização ausente | Leia o erro do carregador e resolva `gamemodePath` a partir da pasta do servidor | Restaure o arquivo independente e reinicie sem usuários conectados. |
| Conexão estabelecida sem aviso | Confira erros de assinatura, identificação do ator e perfil | Corrija a configuração ou assinatura e reconecte. A solicitação aguarda até 300 atualizações. |
| Falha após recompilar | Compare a cópia de teste com a distribuição nova | Repita em uma pasta nova com as versões registradas. |

Para desfazer a experiência, pare o laboratório e restaure o perfil original do cliente. Guarde somente evidências sem dados sensíveis, como revisão do motor, versões das ferramentas, etapa alcançada e erros revisados. Antes de colocar um servidor em produção, substitua a autenticação offline, descarte os dados de teste e valide a configuração de implantação.
