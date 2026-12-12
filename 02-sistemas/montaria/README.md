---
titulo: Montaria sincronizada (cavalos)
tipo: sistema
status: rascunho
fase: em-desenvolvimento
responsaveis: [kdu, mercurius17, pablo-rodrigues1]
repositorio: "pacote separado: patch sobre aetherius-server v0.38 (ainda não integrado ao oficial)"
depende_de: [../sincronizacao-de-npcs/README.md]
atualizado: 2026-12-12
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
  - `montaria/client.js`, trechos enviados ao cliente;
  - `montaria/catalogo.js`, os cavalos à venda (nome, plugin, preço).
- Testes:
  - `unit/AetheriusMountTest.cpp`, tag `[AetheriusMount]`;
  - `montaria-service.test.js`.

## Escopo
- Inclui:
  - montar e desmontar;
  - passar o controle do cavalo (host) para quem monta;
  - mostrar o cavaleiro na sela para os outros;
  - dono do cavalo e cavalo ocupado;
  - `/cavalo criar` para a staff;
  - compra de cavalos com ouro (`/cavalo lista`, `/cavalo comprar`);
  - alforje do cavalo salvo no servidor (tecla Y) e chamar o cavalo (segurar Y).
- Não inclui (ainda):
  - chamar o próprio cavalo;
  - os mods de cavalo no oficial (estão só no teste local);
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
| Tecla do cavalo | Y (0x15). Toque: alforje; segurar 0,7 s: chamar | H é a de saquear (SkyDeath/SkyRobbery) |
| Alcance do alforje | 4 m (o C++ aceita até 5,12 m) | Montado, abre sempre |
| Chamar o cavalo | 5 m atrás, só em mundo aberto (WRLD), espera de 15 s | Se o cavalo já estiver a menos de 15 m, não teleporta |
| Cavalos por personagem | 3 (`MONTARIA_MAX_CAVALOS`) | Só conta os vivos, para a compra |
| Preços | comum 1000g, raça 2000-3000g, especial 8000-12000g, mítico 20000-30000g | **Provisórios**, o Mercurius define |

## Dependências
| Depende de | Por quê |
|---|---|
| Hosting de NPCs do SkyMP | O cavaleiro precisa ser o hoster do cavalo |
| Patch C++ deste pacote | Sem `aetheriusIsHorse`/`aetheriusHoster`, o serviço fica inerte |
| `transaction-service` | Cobra e devolve o ouro da compra |
| Witcher Horse Expansion (`Witcher Horses 2.0.esp`) | 26 dos 30 cavalos do catálogo. Sem ele, só os 4 comuns aparecem |

## Decisões relacionadas
- Policy no gamemode (JS) e só o mínimo em C++ (reconhecer cavalo e passar host). Assim o cliente não precisa ser recompilado.
- Catálogo por `id local:arquivo` com `mp.getIdFromDesc`: a posição do plugin no load order não importa.
- Venda pelo comando, não pelos santuários do Witcher Horse, que dependem de Papyrus.
- Alforje pelo caminho do baú do ferido do SkyDeath (`SkyDeathLootable` + `aetheriusAlforje`), e não pelo inventário local do Simplest Horses, cuja tecla fica desligada.

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- **Auditoria de 12/12 ([diário](diario.md)): integração bloqueada.** O alforje perde os itens quando o cavalo renasce, há falhas no host, na compra e no limite, e o patch não aplica na v0.52.9. A correção foi assumida em 12/12 pela equipe de pablo-rodrigues1 e entra por uma camada local do `Servidor_Local`.
- Teste em jogo com 2 jogadores, sobretudo o boneco remoto montando via `cavalo.activate(boneco)`.
- Mods de cavalo (avaliados em 01/12; instalados só no perfil de teste e no servidor local):
  - **Witcher Horse Expansion:** pronto para teste. O .esp vai no servidor e no cliente.
  - **HorsePower:** falta rodar o Pandora pelo MO2, com saída no mod separado `CAVALOS - Pandora Output`. Nunca gravar no `Pandora - Output` dos perfis oficiais.
  - **IED CBPC Horse Gear + CBPC:** ligados no teste. O CBPC entrou só com a DLL e as configs do sistema, sem as de corpo, para não afetar o FSMP.
  - **Simplest Horses (+ patch CTD + patch Witcher):** ligado no teste, com a tecla dele desligada (`iHorse_hotkey=0`). O alforje é o nosso.
- Preços finais do catálogo (Mercurius).
