---
titulo: Guarda — instalação no servidor
tipo: guia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, governos, skymp, servidor-publico, entrega]
relacionados: [README.md, 00-passo-a-passo-servidor-publico.md, 05-configuracao.md]
---


# Instalação da Guarda no servidor

## Resumo

Arquivos novos, alterações no código público, ordem de carga e dados gravados pela Guarda. Parte da [entrega de 21/12/2026](README.md).

## Arquivos novos

| Caminho em `server/gamemode/` | Papel |
|---|---|
| `guarda-service.js` | Confere os requisitos, instala e desliga o serviço |
| `aetherius-guarda/vendor/guard.cjs` | Turno, posto e patrulha |
| `aetherius-guarda/src/host.cjs` | Ligação com SkyMP, Casas e diário de inventário |
| `aetherius-guarda/src/transport.cjs` | Missão do tributo |
| `aetherius-guarda/src/cuffs.cjs` | Algemas |
| `aetherius-guarda/src/client.js` e `transport-client.js` | Código que o servidor envia ao jogo |
| `aetherius-guarda/src/territory.cjs` | Regiões; também usado pelos Carregamentos das Guildas |
| `aetherius-guarda/config/` | Regras, rotas, cidades e destinos |

## Alterações do patch

| Arquivo em `server/gamemode/` | Alteração |
|---|---|
| `.env.example` | `ENABLE_GUARDA` e `GUARDA_DIR` |
| `phase0-basic.js` | Módulo `guarda`, registrado depois de `skyguilds` |
| `sky-houses/src/core-bridge.js` | Aceita a ação `guard-duty` e espera a resposta do serviço |
| `sky-houses/src/runtime.js` | Inclui `guardDuty` no modelo do painel e encaminha a ação |

O banco de Casas não muda. O patch não altera o mapa político, os mandatos nem o tesouro das residências.

## Ordem de carga

```mermaid
flowchart LR
  A[SkyDeath] --> B[SkySocial e Casas]
  B --> C[Guildas]
  C --> D[Guarda]
```

A dependência declarada é `skysocial`. As Guildas são opcionais, mas precisam vir antes no arquivo.

## Conferência na subida

O `guarda-service.js` verifica tudo antes de registrar qualquer propriedade. Se algo faltar, a Guarda não sobe e o log explica.

| Mensagem | O que fazer |
|---|---|
| `Addon incompatível com a Guarda` | O SkyMP não tem a função citada |
| `Diário de inventário do SkySocial indisponível` | Ligar `ENABLE_SKYSOCIAL` e ver o log dele |
| `Casas indisponível` | Ligar `ENABLE_SKYHOUSES` |
| `guarda.json está com testMode ligado` | Voltar para `false` |
| `transport.json ainda tem o bloco de teste` | Usar o arquivo do pacote |
| `Registro ausente na load order` | Conferir o `Skyrim.esm` do servidor |
| `Porta de guilda fora da load order` | É só aviso: o pagamento usa a posição da porta |

## Dados gravados

Ficam em `storage/aetherius-guarda/`, ou na pasta de `GUARDA_DIR`.

| Arquivo | Conteúdo |
|---|---|
| `state.json` | Referência da testemunha usada pelo diário |
| `receipts.json` | Pagamentos de posto e patrulha já feitos |
| `transports.json` | Missões abertas, histórico, semana de cada região e prêmios a pagar |
| `cuffs.json` | Quem está algemado |

Inclua a pasta no backup, junto com `storage/` de Casas e Guildas e com o mundo. A pasta não vai para o Git.

O turno e a contagem do posto ficam só em memória. Depois de reiniciar ou reconectar, o Guarda começa o serviço de novo. Transporte, prêmio e algemas continuam.

## Interface com outros módulos

`mp.__aetheriusGuarda` expõe o serviço para o painel e as Guildas.

| Membro | Uso |
|---|---|
| `duty(actorId)` | Modelo da aba Guarda |
| `dutyAction(actorId, op, value)` | Executa a ação; devolve uma Promise |
| `transport` | Missões, somente leitura para os Carregamentos |
| `cuffs` | Algemas |
| `dispose()` | Desliga ciclos e devolve o gancho de ativação |

Operações de `dutyAction`: `shift-start`, `shift-end`, `watch`, `patrol`, `stop`, `tp-start` e `tp-cancel`.
