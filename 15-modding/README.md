# From a content plugin to a tested mod profile

[Português brasileiro](README.pt-BR.md) · [Getting started](../08-getting-started/README.md) · [SkyMP 9fb39136](https://github.com/skyrim-multiplayer/skymp/tree/9fb39136d1d75cd9415d7e903f64279e205185d9)

Build one small change at a time. The following exercises use a fictional signpost with no rewards, scripts that only log, and an optional native diagnostics DLL. They require your own legally obtained game files and compatible Windows development tools. No game assets or binaries are included. Verify all exercises in a separate game profile and a disposable world before considering deployment.

## Decide what goes where

| Artifact | Client | Server |
|---|---|---|
| Record plugin | Matching masters and enabled load order | Matching records in `dataDir` and `loadOrder` as required by the server |
| Art archive | Provide client assets according to the mod's terms | This revision checks for a same-stem BSA while generating the manifest. Do not assume the server loads scripts from it. |
| Papyrus | A `.psc` is source. The game consumes compiled `.pex`. | Supply required compiled scripts in the server data directory's `scripts` folder. Check native function coverage and event dispatch. |
| SKSE DLL | Match the exact runtime, loader, library and dependencies. | Never place a client DLL in the server as a Node extension. |
| Game mode | The client receives the event and update bodies shared by the server. | Keep decision rules and credentials on the server. See the [game mode lab](../09-server-development/README.md). |

Record exact executable version, storefront, SKSE, SP, SkyMP client/server builds and profile. Check [SKSE's runtime table](https://skse.silverlock.org/) separately from SP and every DLL's compatibility matrix. A shared marketing name or an SKSE build for the same storefront is insufficient evidence. Never distribute other authors' mods or game files without permission.

## Lab 1 · Trace one activation

1. In Creation Kit, use your own test plugin `LabMarker.esp`. Create a test activator and place a reference in a disposable interior. Record the editor ID, plugin filename, local record ID, master list and the test cell. Do not hardcode the combined FormID observed in a particular load order.
2. Attach the following new script to that reference and compile it in the Creation Kit environment matching your game. Ensure that the script name and source filename agree. Verify the output timestamp of `LabMarkerTrace.pex` in the staging profile.

```papyrus
Scriptname LabMarkerTrace extends ObjectReference

Event OnActivate(ObjectReference akActionRef)
    If akActionRef != None
        Debug.Trace("LabMarker activated")
    EndIf
EndEvent
```

3. Test locally first. Enable Papyrus logging and tracing only in the disposable profile, activate the object once and check its Papyrus log for the marker. Restore the previous logging settings. A local trace demonstrates only local script execution.
4. For an independent server test, match records and masters and place the compiled script under `data/scripts` when using the default directory. Use the signed-off client and server pair. Verify the actual activation dispatch and server log on this build. The linked `PapyrusDebug.cpp` routes `Trace` to the server logger. A linked method alone does not guarantee that a given object received the event.
5. Repeat using a second character, then reconnect. If you see two traces, identify the process producing each. An activation event may occur after normal game processing. Never treat the trace as a pre-activation veto or use both runtimes to grant the same reward.

For an unfamiliar method, inspect `Register` in the matching class and then its implementation. In this revision `Game.GetPlayer` resolves a default actor through a compatibility policy and can return no actor. Prefer the actual event argument when identifying the activator, then verify ownership through authenticated server state before any durable effect.

## Lab 2 · Check the manifest and the delivered profile

Use a copy of the server's full settings. Add the plugin after its required masters to `loadOrder`. For this generator use a lowercase `.esp` or `.esm` suffix. Its filename helper explicitly checks those two suffixes. Test other formats separately against the distribution. Restart the isolated server to regenerate `data/manifest.json`. Keep generated manifests out of source control.

The following local check takes a manifest and **the expected plugin names in order**. Save it as `order.cjs`. Run `node order.cjs data/manifest.json Skyrim.esm LabMarker.esp` only for a two-plugin fixture. For a real profile supply its complete list. This checks structure and order only. It does not inspect files on disk or establish authenticity.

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

Compare the generated file with what a client actually receives. The pinned generator may list a BSA alongside a plugin in `mods`. The inspected client fetches the manifest through the master API, reads `mods` and compares the sequence against `Game.getModCount` and `Game.getModName`, including size and CRC32. A gateway or fork can change that list. When a mismatch follows a BSA entry, record the first differing index in the generated, served and client lists before repacking files. Resolve discrepancies at their source. Keep verification enabled.

## Lab 3 · Optional native diagnostics plugin

Use a Windows x64 toolchain, CMake, MSVC and an installed CommonLibSSE NG package discoverable by CMake. Follow the library's package-manager instructions and pin the dependency baseline. The following minimal files use the API at revision `b93280e8`. They demonstrate plugin initialization only. Building for a particular game version still requires confirming support for that target.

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

Configure from the project's own directory. Supply your package toolchain via your preset or CMake environment if needed. Install the resulting DLL in a separate profile under `Data/SKSE/Plugins`. Confirm loader acceptance in its log, then remove the test DLL and verify the baseline still loads. Keep diagnostics symbols separate from shipped binaries. A missing dependency, incompatible runtime or stale duplicate DLL must be resolved before investigating network behavior.

## Release and rollback gate

- Export the winning files from the virtual profile. Separate your original work, third-party dependencies, required local game data and generated outputs. Record external installation links and licenses.
- Test the baseline, content only, content plus scripts and finally optional native components. Record startup, cell entry, activation by two players, disconnect and clean restart for each variant.
- Stop at the first divergence. Restore the matching previous profile, settings and world snapshot together. Removing a plugin from a persistent world can leave stale references. Repeat the same acceptance sequence after recovery.

## Sources and verification points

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
