---
titulo: Investigação da Sincronização IED em 08/12/2026
tipo: referencia
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-08
tags: [ied, skse, build, investigacao]
relacionados: [README.md, diario.md, ../../03-decisoes/ADR-0068-build-fiel-e-politica-visual-ied.md]
---

# Investigação IED — 08/12/2026

## Resumo
Investigação local de versões, fontes, preset e canais multiplayer. Dependências nativas ausentes impedem recompilar o IED; nenhuma adaptação foi implementada.

## Resultado

A demanda não está concluída. O ambiente tem compilador e CMake, mas o código público do IED depende de uma biblioteca própria do autor que não está disponível integralmente nas cópias públicas examinadas. Recompilar a DLL, integrar a avaliação remota e executar o aceite multiplayer continuam pendentes. O usuário confirmou que não possui o pacote de dependências nem acesso ao ambiente do autor.

Foi concluída uma investigação de arquivos, fontes e logs; não houve teste com clientes, benchmark, alteração de inventário, instalação de DLL ou alteração nos fontes oficiais.

## Instalação efetivamente inspecionada

Perfil houseCARL/MO2: `C:/modOrganizer`, `AETHERIUS - GRAFICO - QUALIDADE`. Outros perfis e as pastas Cliente 2/Cliente 3 não foram homologados.

| Componente | Evidência |
|---|---|
| Skyrim | `SkyrimSE.exe`, versão 1.6.1170.0; confirmação pelo houseCARL e VersionInfo do executável |
| SKSE | `skse64_1_6_1170.dll`, versão 0.2.2.6 |
| IED | mod Nexus 62001, arquivo 450465, metadados 1.7.4.0; DLL vencedora no mod `Immersive Equipment Displays` |
| Preset | Ready to Play IED 2.8.4.0, arquivo Nexus 778341; vencedor de `SKSE/Plugins/IED/DefaultConfig.json` |
| Settings | `AETHERIUS - OVERWRITE/SKSE/Plugins/IED/Settings.json` |
| Skeleton masculino/feminino | arquivos vencedores fornecidos por `XP32 Maximum Skeleton Special Extended - XPMSSE` |
| Skyrim Platform | DLL vencedora em `AETHERIUS - SKYRIM PLATFORM CEF`, metadados 2.9.0; package.json do cliente declara tipos 2.8.0 |
| Fontes multiplayer | `C:/Code/Aetherius - OFICIAL/aetherius-client-main` e `aetherius-server-main`; cópias sem `.git` na raiz examinada |

Os SHA-256 e tamanhos dos arquivos inspecionados estão em `inventario.json`. A resolução houseCARL não encontrou DefaultConfigUser.json nos provedores ativos, com ressalva de que os BSAs base não foram enumerados por falta da lista de arquivos em Skyrim.ini. Isso não afeta os vencedores loose identificados.

## Duas divergências anteriores à implementação

O log real, gravado em 08/12/2026, começa com:

```text
Immersive Equipment Displays 1.7.4 [28a13212-master] [runtime 1.6.1170.0]
boost 1.83.0, JsonCpp 1.9.5, ImGui 1.90.1 WIP (19002)
```

O hash anunciado `28a13212` existe no upstream, mas seu version.h declara **1.7.3**. O commit público que declara 1.7.4 é `3f014c3e8574ef0e88b2ec0b7cdf58b86c9737b0`. Portanto, versão e hash embutidos divergem; um gitinfo.h desatualizado é uma possibilidade, não uma conclusão comprovada. O checkout foi fixado no commit público de 1.7.4 para investigação. Não é correto declará-lo idêntico ao código exato da DLL instalada.

Além disso, o log real contém:

```text
IED::IJSONSerialization::LoadConfigStore: [Data\SKSE\Plugins\IED\DefaultConfig.json]: parse failed
[Controller] No default configuration could be loaded
```

Há erros de plugins não encontrados, inclusive Helmet Toggle 2 e alguns Creation Club. Também há erros de Headhunter em perfis adicionais, o que não significa que Headhunter pertença ao DefaultConfig vencedor. O resumo separa a falha do DefaultConfig da lista geral de plugins ausentes. Ser o arquivo vencedor no MO2 **não prova que o preset foi aplicado com sucesso**. O INI tem ForceDefaultConfig=false e o IED restaura configurações de co-save; o estado visual efetivo de uma sessão/salvamento precisa ser verificado no jogo antes de prometer equivalência local/remoto.

## Verificação da sugestão sse-imgui

Inspecionado [ryobg/sse-imgui](https://github.com/ryobg/sse-imgui), revisão `952016f940e15efe3466128198c7d0fc4557cd09`.

- Fornece uma DLL separada e bindings para plugins via SSE-GUI.
- O ImGui incluído em `share/imgui/imgui.h` declara 1.84 WIP, número 18304.
- O IED usa diretamente ImGui e seus próprios backends DX11/Win32; seu fonte chama `ImGui::SeparatorText` e usa os campos de estilo associados, ausentes no header dessa cópia.
- O log instalado identifica ImGui 1.90.1 WIP, número 19002.

O repositório indicado não é uma substituição direta do projeto ImGui exigido pelo IED e não fornece as abstrações `ext/*` do autor. Não foi adicionado como dependência do modpack.

## Bloqueio de build comprovado

O projeto nativo é uma solução MSBuild própria, com projetos irmãos de `sse-build-resources`, ImGui e Assimp; não é um consumidor direto de CommonLibSSE-NG. Migrá-lo para CommonLib seria uma portabilidade ampla, com risco de ABI/runtime, não uma troca de include.

A consulta ao endereço `SlavicPotato/sse-build-resources` retornou Repository not found. Foram localizadas cópias comunitárias; a examinada foi [schlosserleo/sse-build-resources](https://github.com/schlosserleo/sse-build-resources), revisão `e78b7bf7097156a2a127bdcb1c909e230a56c739`. As pontas consultadas de clayne e Ensrick compartilham o hash `f2ed80e0ec9aabba1cae15729e5e843a99bb5ef3`, base antiga da continuação.

A auditoria estática encontrou **49 headers `ext/*` referenciados pelo IED e ausentes nessa continuação**, incluindo `stl_fixed_string.h`, `BackgroundProcessThread.h`, `LightCreateParams.h`, `SKSEMessagingEvents.h` e `PluginInterfaceSDS.h`. A lista completa, com cada arquivo consumidor, está em inventario.json. Há também dependência de SKSE customizado, não apenas do SDK vanilla.

Tentativa real com MSBuild do VS Community instalado, configuração `Release MT Post 629 143|x64`, eventos de pré/pós-build desativados e sem deployment: falhou com MSB8013, pois o projeto comunitário de recursos não tem essa configuração; o projeto Assimp associado também não existe. Registro em build-original.log. Nenhum link bem-sucedido nem teste de load ocorreu. Renomear a configuração não repõe os headers e tipos ausentes.

Para desbloquear uma recompilação fiel é necessário obter o conjunto compatível de recursos/SDK customizado e fixar suas revisões, resolver a divergência do hash embutido e reproduzir primeiro uma build original carregável. ImGui/Assimp comuns podem ser adquiridos publicamente, mas isso não recupera a biblioteca específica do IED.

## Regras concretas do preset

A extração encontrou 62 entradas customizadas na seção global Player, com 124 configurações por sexo, além das seções de slots, transforms, variáveis, keybinds e outfits. As 20 dependências de plugins referenciadas estão enumeradas no relatório JSON. `checkedInPluginsTxt=false` não prova ausência, pois masters e alguns CC são carregados implicitamente; confirmar com houseCARL.

As entradas de poções Health/Magicka/Stamina têm cflags=17: exigem inventário, descarregam normalmente, mas não têm a flag kCheckFav. Exigir favorito delas alteraria o preset.

As quatro bolsas `NPC - Coin Purse ...`, presentes dentro da seção Player, têm cflags=21, que inclui **kIgnorePlayer**. No fonte, ProcessCustomEntry testa essa flag contra `g_thePlayer`. A política remota precisa preservar a semântica visual de Player também nesse ponto; mudar apenas a seleção da configuração criaria bolsas em remotos que o Player local não tem. Não remover a exclusão nem enviar quantidade exata de ouro sem necessidade. Os limites brutos por sexo estão preservados em preset-player-custom.json.

O script extrai flags e valores; não executa o avaliador do IED e não comprova condições encadeadas, prioridades ou resultado em cena. Nenhum modelo, posicionamento ou preset foi regravado.

## Pontos de integração identificados nos fontes

| Área | Ponto de leitura/intervenção |
|---|---|
| Inventário IED | Inventory.cpp: InventoryInfoCollector soma container base e ExtraContainerChanges; lê ExtraHotkey para kFavorite |
| Favoritos/consumo | CollectorData.h: ItemFlags, itemCount, sharedCount; IEquipment.cpp: CustomEntryValidateInventoryForm; EquipmentOverrideCondtionSet.cpp: match_is_favorited |
| Identidade local | ActorObjectHolder.cpp: kIsPlayer depende de `a_actor == *g_thePlayer` |
| Política Player/NPC | ConfigSlot.cpp e ConfigNodeOverride.cpp selecionam globais por identidade local; ConfigCustom.h/herança e seleção no Controller devem ser auditadas junto |
| Condições locais | ConditionsCommon.cpp usa câmera, MenuTopicManager e iluminação do Player; não podem ser compartilhadas simplesmente alterando kIsPlayer |
| Atualização IED | Controller::SinkEventsT0/receivers de TESObjectLoadedEvent, TESInitScriptEvent, TESEquipEvent e TESContainerChangedEvent; EngineExtensions contém hooks de load/release 3D, ressurreição e favorito |
| UI | ConfigINI.cpp lê GUI/keys; Controller::SinkInputEvents, InitializeInputHandlers e InitializeUI registram/restauram inclusive fallback Backspace |
| Abertura central | IUI::UIOpen/ UIOpenImpl/ UIOpenGetRenderTask; tarefa IUIRenderTaskMain; Controller::DispatchIntroBanner; Main::Initializer::InitUI |
| Inventário de rede | cliente sync/inventory.ts e servidor cpp/server_guest_lib/Inventory.h não serializam favorito/ExtraHotkey |
| Equipamento de rede | cliente sync/equipment.ts: filterWorn envia entradas worn/wornLeft; itens guardados não estão nesse estado |
| Réplica | cliente view/formView.ts aplica aparência, recriação e equipamento; não replica o inventário completo para atores remotos por esse caminho |
| Associação de atores | worldViewMisc.ts resolve referência local/remota pelo WorldView; não é classificação por nome/raça/aparência |
| Canal existente | gamemodeEventSourceService.ts envia CustomEvent confiável; gamemodeUpdateService.ts aplica propriedades de vizinhança no FormView; olhar-service.js exemplifica makeProperty/makeEventSource |
| Autoridade | servidor ActionListener::OnCustomEvent e CustomEvent constroem o evento a partir do ator da conexão; inventário autoritativo acessível via mp.get(actorId, 'inventory') |
| Favoritos preexistentes | UI bridge tem MirrorFavorites para o Player local, com persistência/regras anteriores; não é uma API de favoritos remotos do IED |

As entradas públicas Papyrus/PluginInterface examinadas não revelaram API pronta de favoritos remotos. O mapa de UI exige ainda uma revisão exaustiva quando o build estiver reproduzível; não é uma prova de bloqueio de todos os caminhos.

## Continuação técnica necessária

1. Recuperar dependências e reproduzir o IED original, confirmando versão, ABI, load e estado efetivo do preset/co-save; resolver os erros anteriores à sincronização.
2. Separar identidade local de política visual remota. Preservar operações exclusivas de câmera, input, menus e serialização local. NPCs comuns continuam no caminho original.
3. Projetar a bridge nativa e o canal mínimo, reaproveitando CustomEvent/propriedades de vizinhança se suficientes; isso evita presumir que uma alteração de MpClientPlugin seja obrigatória. Validar limites/capacidades reais antes de escolher o contrato definitivo.
4. Servidor associa o emissor pela conexão e valida posse/elegibilidade contra seu inventário. Resolver forms por plugin e ID de origem usando a convenção existente; nunca publicar IDs de referências dinâmicas locais. Reutilizar equipamento/saque existentes quando suficientes.
5. Projeção remota entra no coletor/avaliador do IED sem AddItem, RemoveItem ou equip de simulação. O contrato precisa cobrir todas as condições concretas utilizadas, inclusive contagens visuais, consumos compartilhados e transformações.
6. Snapshot inicial, revisão e época de sessão emitidas pelo servidor; idempotência, recuperação, limpeza em disconnect/unload e nova aplicação após recriação/3D. Não introduzir nova persistência de favoritos sem conciliar o comportamento existente.
7. Compilação pública remove registro/processamento de abertura e bloqueia ponto central e banner; INI, Settings e co-save não podem reativar a UI. O engine de displays deve continuar ativo. Não bloquear teclas globalmente.
8. Distribuir só após build/load e testes A/B (idealmente C), inversão de papéis, NPCs, transformações, perda/reordenação e UI antiga/remapeada. Medir tráfego, memória e frametime com 1/5/10/20 jogadores, comparando ao original e registrando condições. Não há números medidos nesta investigação.

## Estado dos entregáveis da demanda

| Entregável | Situação |
|---|---|
| Identificação/investigação | Parcialmente concluída; divergência da revisão binária e preset efetivo pendentes |
| Fork modificado do IED | Não implementado; apenas checkout de pesquisa com licença preservada |
| DLL pública sem UI | Não produzida |
| Cliente/servidor e bridge | Não implementados |
| Preset preservado | Arquivo instalado intacto; hashes e extrações registrados |
| Aceite e benchmarks | Não executados |
| Instalação/reversão | Nada foi instalado; não há rollback a executar |

O gate de toolchain de skse-plugin-authoring exige parar antes de produzir lógica nativa sem dependências compiláveis. Por isso esta entrega contém evidências e ponto de retomada, não C++ especulativo nem uma DLL com compatibilidade não verificada.
