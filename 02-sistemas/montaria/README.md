---
titulo: Montaria sincronizada (cavalos)
tipo: sistema
status: rascunho
fase: em-desenvolvimento
responsaveis: [kdu, mercurius17]
repositorio: "pacote separado: patch sobre aetherius-server v0.38 (ainda não integrado ao oficial)"
depende_de: [../sincronizacao-de-npcs/README.md]
atualizado: 2026-12-01
tags: [multiplayer, cavalos, montaria, host, servidor, cliente]
relacionados: [diario.md, ../olhar-sincronizado/README.md, ../../07-guia-da-staff/perguntas-frequentes/cavalos.md]
---

# Montaria sincronizada (cavalos)

## Resumo
Faz os cavalos funcionarem no multiplayer: "E" no cavalo monta, quem monta controla o cavalo e os outros jogadores veem a pessoa na sela. É a base pedida pelo Mercurius (01/12) antes dos mods de cavalo (HorsePower, Witcher Horse Expansion, Simplest Horses) e dos barcos.

## Onde está o código
- Repositório: pacote `missoes/2026-12-01-cavalos` (patch `servidor-montaria-sobre-v0.38.patch`).
- Servidor C++:
  - `server/cpp/server_guest_lib/aetherius_mount/MountHosting.{h,cpp}`;
  - as propriedades `aetheriusIsHorse` e `aetheriusHoster`, em `addon/property_bindings/PropertyBindingFactory.cpp`.
- Gamemode:
  - `montaria-service.js`, módulo `montaria` (`ENABLE_MONTARIA=true`);
  - `montaria/client.js`, trechos enviados ao cliente.
- Testes:
  - `unit/AetheriusMountTest.cpp`, tag `[AetheriusMount]`;
  - `montaria-service.test.js`.

## Escopo
- Inclui:
  - montar e desmontar;
  - passar o controle do cavalo (host) para quem monta;
  - mostrar o cavaleiro na sela para os outros;
  - dono do cavalo e cavalo ocupado;
  - `/cavalo criar` para a staff.
- Não inclui (ainda):
  - venda e compra de cavalos;
  - chamar o próprio cavalo;
  - inventário do cavalo;
  - os mods de cavalo;
  - barcos.

## Funcionamento
Por que não funcionava:
1. O cliente do SkyMP bloqueia a ativação de todo NPC.
2. O servidor ignorava a ativação de NPC vivo.
3. O cavalo é movido pelo PC que hospeda o NPC (hoster), não por quem monta.

```mermaid
sequenceDiagram
  participant C as PC do cavaleiro
  participant S as Servidor
  participant O as Outros PCs
  C->>S: Activate(cavalo)
  S->>S: é cavalo? vivo? dono? livre?
  S->>C: HostStart(cavalo) + aetheriusMontaria {s,h}
  S->>O: aetheriusMontaria {s,h}
  C->>C: cavalo.activate(jogador, true): monta
  C->>S: monta (1) / desce (0)
  C->>S: movimento do cavalo (agora é o hoster)
  O->>O: boneco do cavaleiro na sela da cópia local
```

- **Reconhecimento do cavalo:** a raça tem "Horse" no EditorID ou há a keyword `ActorTypeHorse` na raça ou no NPC. A HorseRace vanilla não tem essa keyword.
- **Boneco montado nos outros PCs:** fica com `Variable10 = -1000`, a trava do próprio SkyMP que impede o `translateTo` de tirar o boneco da sela.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| Confirmação da montaria | 6 s | Sem o cliente confirmar que montou, o cavalo é liberado |
| Tentativas de montar (dono) | 4, 1 por segundo | A primeira espera 300 ms para o host chegar |
| Tentativas de montar o boneco (outros PCs) | 5, a cada 1,2 s | Depois disso o boneco volta ao movimento normal |
| Cavalo padrão do `/cavalo criar` | 0x68d6e (Skyrim.esm) | Um dos cavalos do LCharHorse |
| Dono | `aetheriusCavaloDono` = profileId | Só o dono monta |

## Dependências
| Depende de | Por quê |
|---|---|
| Hosting de NPCs do SkyMP | O cavaleiro precisa ser o hoster do cavalo |
| Patch C++ deste pacote | Sem `aetheriusIsHorse`/`aetheriusHoster`, o serviço fica inerte |

## Decisões relacionadas
- Policy no gamemode (JS) e só o mínimo em C++ (reconhecer cavalo e passar host). Assim o cliente não precisa ser recompilado.

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Teste em jogo com 2 jogadores, sobretudo o boneco remoto montando via `cavalo.activate(boneco)`.
- Mods de cavalo:
  - baixar e avaliar os arquivos;
  - o inventário do Simplest Horses fica só no PC local;
  - o `.esp` do Witcher Horse Expansion precisa ir para o servidor.
- Venda de cavalos especiais, a partir do `/cavalo criar <baseId>` e do dono.
