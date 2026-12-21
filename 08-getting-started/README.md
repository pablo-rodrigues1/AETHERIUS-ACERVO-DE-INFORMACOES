# First SkyMP lab · from a clean folder to a player notice

[Português](README.pt-BR.md) · [Starter API](../templates/skymp-server-starter/README.md) · [Pinned engine](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

[Learning paths and labs](../examples/README.md)

Use a disposable directory outside any production installation. The first exercise needs only Git and Node.js 22.14+. The native exercise adds a separate upstream build, personally licensed Skyrim Special Edition data and, to see the notice, a compatible game client. **Only the local contract and simulation have been tested here.** The remaining steps are a manual test plan based on the linked source.

## 1. Establish a baseline

```sh
git clone https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES.git acervo
cd acervo/templates/skymp-server-starter
node --version
node --test
node demo.cjs
cd ../../..
```

Expect six passing tests, then three decisions (`written`, `unchanged`, `rejected`) and one state write. If you already have this repository, run the two Node commands in its [starter folder](../templates/skymp-server-starter/) and adjust the sibling paths below. No package download, game login or server process is involved in the two commands.

## 2. Freeze the engine and toolchain

From the parent directory of `acervo`, use a separate checkout. Build on a development host. Compilation downloads dependencies and can execute build scripts. Review the [upstream terms](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/TERMS.md) and component licenses before distributing anything. This example supplies no engine, proprietary data, plugins or compiled binaries.

```sh
git clone https://github.com/skyrim-multiplayer/skymp.git engine
cd engine
git checkout --detach 9fb39136d1d75cd9415d7e903f64279e205185d9
git submodule update --init --recursive
git rev-parse HEAD
```

Record the full commit, submodule status, OS, CPU architecture and outputs of `node -v`, `cmake --version` and `yarn --version`. Use a 64-bit Node 22 release at least 22.14, Yarn Classic, CMake 3.19+ and Git. The [contribution guide](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/CONTRIBUTING.md) still mentions Node 17. The [container recipe](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/Dockerfile) uses Node 22. The latter informs this lab's baseline without certifying every build combination.

### Windows x64 · server and client

Install Visual Studio 2022 with desktop C++, a Windows SDK and the .NET Framework SDK. Have Python available as required by the upstream toolchain. Use the VS developer PowerShell. The [build definitions](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/CMakeLists.txt) expect a folder named `build` at the engine root. Keep automatic installation disabled.

```powershell
cmake -S . -B build -G "Visual Studio 17 2022" -A x64 -DOFFLINE_MODE=ON -DINSTALL_CLIENT_DIST=OFF
cmake --build build --config Release
```

Look for `build/dist/server` and `build/dist/client`. Omitting `SKYRIM_DIR` avoids targeting an existing game and requires supplying the master files manually. Some upstream tests depend on those files.

### Linux x64 · server

The [older server guide](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_running_a_server.md) describes Windows-only distribution. The [Linux build workflow](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/.github/workflows/pr-linux-variants.yml) includes Ubuntu 24.04 and other targets. Use the [wrapper](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/build.sh) with Ninja, Clang, CMake, Yarn and the development libraries in the [build recipe](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/Dockerfile). The wrapper looks for Clang 20, 15, then the unversioned compiler. The commands assume the dependencies are already installed.

```bash
./build.sh --configure -DCMAKE_BUILD_TYPE=Release -DOFFLINE_MODE=ON -DBUILD_CLIENT=OFF -DBUILD_SKYRIM_PLATFORM=OFF
./build.sh --build --target skymp5-server
```

Keep the client on the Windows path. For an end-to-end test using the loopback profile below, run both client and server on the same Windows host. A separate Linux server can exercise native startup and logs. A second computer cannot reach the first through `127.0.0.1`.

## 3. Create an isolated server copy

Stay in `engine`. Choose **one** block. Adjust the path to your licensed `Data` folder. Do not share, publish or commit these files. Keep data, saves and logs outside both Git checkouts. The lab replaces only the settings in the fresh copy and explicitly uses the five master names from the [generator](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/cmake/scripts/generate_server_settings.cmake). Respect filename case on Linux.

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

Stop on any command failure. The [checker](../templates/skymp-server-starter/preflight.cjs) expects an exact loopback-only profile, a standalone GameMode, the native module, the bundled server and five nonempty masters. A passed check says nothing about native ABI compatibility, a player's identity or the correctness of mod contents.

## 4. Start and inspect the host

[Offline mode](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/systems/login.ts) accepts a client-supplied numeric profile. Use only disposable identities and saves. Block inbound traffic outside loopback. Leave local TCP 1234 unused because the [UI service](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/ui.ts) detects a development server there and can start an auxiliary listener. Keep private files out of `data`. The server serves resources from that folder.

```sh
cd ../lab-server
node dist_back/skymp5-server.js
```

The working directory matters for [settings](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/settings.ts), the [native module](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/scampNative.ts) and the [GameMode loader](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-server/ts/index.ts). Require `[lab] labWelcome registered` in the logs. A running process alone is insufficient. In another shell, inspect the Node process with `Get-NetUDPEndpoint -LocalPort 7777` and `Get-NetTCPConnection -LocalPort 3000 -State Listen` on Windows, or `ss -lntup` on Linux. Check for UDP 7777 and HTTP TCP 3000 on `127.0.0.1` only. Stop if any unexpected external listener appears.

## 5. Verify the player experience manually

1. Make a clean Windows game profile with restorable saves. Match the executable version and distribution to [SKSE](https://skse.silverlock.org/) and your Skyrim Platform dependencies. Apply the [client distribution](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/docs/docs_client_installation.md) from the same engine commit to that profile, preserving folder layout.
2. Compare `Data/Platform/Plugins/skymp5-client-settings.txt` against these [generated local values](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/cmake/scripts/generate_client_settings.cmake). Preserve other required keys and signature policies.

```json
{
  "server-ip": "127.0.0.1",
  "server-port": 7777,
  "gameData": { "profileId": 1 },
  "master": "",
  "server-master-key": null
}
```

3. Offline login does not guarantee zero outbound requests. The [peer resolver](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/settingsService.ts) can contact a gateway. Use an isolated network during the test, check the resolved peer and stop if it differs from loopback. Clients with a [trusted signing policy](https://github.com/skyrim-multiplayer/skymp/blob/9fb39136d1d75cd9415d7e903f64279e205185d9/skymp5-client/src/services/services/serverJsVerificationService.ts) require properly signed client callbacks. This lab ships unsigned callbacks. Use your trusted release process when required.
4. Launch the matching SKSE loader and complete the character setup. After spawn, open the console. Look for `[lab 1] Welcome to the local workshop.` Keep it open for several frames and verify it does not repeat each frame.
5. Stop the server, edit the [copied notice](../templates/skymp-server-starter/README.md), restart and reconnect. Verify the new label appears. A stale notice may render briefly. The test checks refresh, not reading by the player.

## 6. Diagnose by observation

| Observation | First check | Recovery |
|---|---|---|
| Cannot load `scam_native.node` | Working directory, OS, CPU architecture, linked runtime | Rebuild server and bundle together for the target machine. |
| Missing master or manifest mismatch | Compare ordered filenames in settings with both profiles | Restore the same local files and restart. Leave generated manifests untouched. |
| No registration line | Read the loader error and resolve `gamemodePath` from the server folder | Restore the standalone file and restart with clients disconnected. |
| Connected, no notice | Look for verification errors, unresolved actor or profile mismatch | Correct client trust/configuration and reconnect. The request waits up to 300 updates. |
| Works until a rebuild | Compare copied files with the new distribution | Repeat in a new directory using the recorded versions. |

To roll back, stop the lab and restore the original client profile. Retain only sanitized evidence for troubleshooting, including the engine revision, tool versions, observed stage and redacted errors. An offline profile, test saves and a successful console message do not establish production readiness.
