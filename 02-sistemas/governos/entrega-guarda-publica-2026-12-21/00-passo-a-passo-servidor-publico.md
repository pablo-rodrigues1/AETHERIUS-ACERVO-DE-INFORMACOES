---
titulo: Guarda — passo a passo para o servidor público
tipo: processo
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, governos, skymp, servidor-publico, entrega]
relacionados: [README.md, 01-instalacao-servidor.md, 02-instalacao-cliente.md, 06-testes-e-diagnostico.md]
---


# Passo a passo da Guarda no servidor público

## Resumo

Roteiro em 10 passos para o dev instalar a Guarda no Aetherius RP público, da cópia de segurança até a volta atrás. Cada passo diz como conferir antes de seguir. Parte da [entrega de 21/12/2026](README.md).

## Antes de começar

- [ ] Ter uma **cópia de homologação** do servidor público. Não instale direto em produção.
- [ ] Ter o ZIP da entrega com o SHA-256 conferido no [README](README.md).
- [ ] Ter **três contas** para o teste: dois Guardas da mesma Casa e uma pessoa de fora.
- [ ] Escolher a tecla das algemas (passo 7).

## Passo 1: backup

1. Pare o servidor de homologação.
2. Copie `storage/`, o mundo do SkyMP, o banco de dados e o gamemode para uma pasta datada, fora do repositório.
3. O backup guarda dados de jogadores. Não envie ao acervo nem ao Git.

**Conferir:** a pasta abre e os arquivos têm o mesmo tamanho dos originais.

## Passo 2: dependências

| Sistema | Obrigatório? | O que libera |
|---|---|---|
| SkySocial (`ENABLE_SKYSOCIAL`) | **Sim** | Diário de inventário, que move todos os septims |
| Casas (`ENABLE_SKYHOUSES`) | **Sim** | Quem é Guarda ou Juramentado, bancos e tesouro |
| Guildas (`ENABLE_SKYGUILDS`) com `guild-tributes.js` e `shipments.js` | Para tributos | Dívida, pagamento e aviso aos Ladrões |

Instale antes a [entrega das Guildas de 17/12](../../guildas/entrega-publica-2026-12-17/00-passo-a-passo-servidor-publico.md), se for usar tributos.

**Conferir:** o servidor sobe sem a Guarda, e os painéis de Casas e Guildas abrem.

## Passo 3: copiar o módulo

1. Copie `server/gamemode/aetherius-guarda` e `server/gamemode/guarda-service.js` do ZIP para `server/gamemode/`.
2. A pasta precisa ficar ao lado de `sky-houses` e `sky-guilds`, com esse nome exato.

**Conferir:** existem `server/gamemode/aetherius-guarda/src/host.cjs` e `server/gamemode/guarda-service.js`.

## Passo 4: aplicar os patches

1. Na raiz de `aetherius-server`, rode o `--check` e depois aplique o patch do servidor.
2. Na raiz de `aetherius-client`, faça o mesmo com o patch do cliente.

```bash
git apply --check --ignore-whitespace <pasta-do-zip>/patches/aetherius-server.patch
git apply --ignore-whitespace <pasta-do-zip>/patches/aetherius-server.patch
```

Se o `--check` falhar, o código mudou depois de 16/12. Aplique à mão pelos quadros dos guias [01](01-instalacao-servidor.md) e [02](02-instalacao-cliente.md). **Não troque a pasta `sky-houses` pela do servidor local:** a pública é mais nova.

**Conferir:** `git diff --stat` mostra quatro arquivos no servidor e um no cliente.

## Passo 5: configurar

1. No `.env` do gamemode, ponha `ENABLE_GUARDA=true`.
2. Confira se `ENABLE_SKYSOCIAL` e `ENABLE_SKYHOUSES` também estão ligados.
3. Se quiser guardar os dados em outro lugar, defina `GUARDA_DIR`.
4. Se a ordem de plugins do público for diferente, gere de novo a área das cidades na pasta `server`:

```bash
node gamemode/aetherius-guarda/tools/scan-cities.cjs .
```

**Conferir:** `config/guarda.json` está com `testMode: false`.

## Passo 6: testes automáticos

Na pasta `server`:

```bash
node --test gamemode/aetherius-guarda/tests/*.test.cjs
```

**Conferir:** 49 aprovados com as Guildas de 17/12 instaladas. Sem elas, os testes de tributo que dependem do pacote são pulados.

## Passo 7: cliente e tecla

1. Publique o `house-render.js` novo pelo processo normal de versão do launcher.
2. Escolha uma das opções: manter G nas algemas e mudar a tecla do grupo, ou dar outra tecla às algemas. Ver o [guia 02](02-instalacao-cliente.md).

**Conferir:** o arquivo instalado no cliente tem o texto `AetheriusGuardDutyRender`.

## Passo 8: subir e ler o log

1. Faça uma parada completa e suba o servidor. Propriedades novas não entram por hot reload.
2. Todos os jogadores precisam reconectar.

**Conferir:** o log tem uma linha como esta, sem erro do módulo `guarda`:

```text
[guarda] instalada: 9 capitais; montar guarda 5 Septins/15:00; patrulha 5/parada; requer Guarda no Painel dos Reis; sem salário.
```

O aviso `Guildas sem tributos` significa que só o transporte ficou desligado.

## Passo 9: teste com jogadores

1. O Rei nomeia dois Guardas no painel de Casas e fixa o banco da capital.
2. Os líderes das guildas definem o tributo, e uma dívida precisa estar vencida.
3. Siga o roteiro do [guia 06](06-testes-e-diagnostico.md), da primeira à última linha.

**Conferir:** os saldos do tesouro, da guilda e dos Guardas batem com a tabela do guia 06.

## Passo 10: produção e volta atrás

1. Repita os passos 1 a 8 em produção, em horário combinado com a Staff.
2. Para desligar, ponha `ENABLE_GUARDA=false` e reinicie. O painel de Casas volta à lista normal da Guarda.
3. **Não apague** `storage/aetherius-guarda` se houver transporte aberto: o valor do baú está registrado ali.
4. Só restaure o backup inteiro junto. Tesouro, Guildas, inventários e Guarda precisam ser do mesmo momento.

**Conferir:** antes de desligar, `transports.json` não tem missão em `missions` nem prêmio em `rewards`.
