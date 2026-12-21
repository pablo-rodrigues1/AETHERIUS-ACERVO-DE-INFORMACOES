---
titulo: Guarda — entrega para o servidor público (21/12/2026)
tipo: guia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, governos, skymp, servidor-publico, entrega]
relacionados: [../README.md, ../diario.md, ../integracao-skymp-r67.md, ../../guildas/entrega-publica-2026-12-17/README.md, ../../profissoes/entrega-guarda.md]
---


# Guarda: entrega para o servidor público

## Resumo

Entrega do sistema de Guardas para o dev integrar no Aetherius RP público: posto, patrulha, algemas e o caminho completo do pagamento de tributos, com sincronização pelo SkyMP. A única parte de desenvolvimento pendente é o **modelo e a física da carroça**. O pacote passou nos testes automáticos e ainda não foi homologado no Skyrim com jogadores.

## Partes deste documento

1. [Passo a passo](#parte-1-passo-a-passo)
2. [Instalação no servidor](#parte-2-instalação-no-servidor)
3. [Instalação no cliente](#parte-3-instalação-no-cliente)
4. [Sincronização entre jogadores](#parte-4-sincronização-entre-jogadores)
5. [Caminho do pagamento de tributos](#parte-5-caminho-do-pagamento-de-tributos)
6. [Configuração](#parte-6-configuração)
7. [Testes e diagnóstico](#parte-7-testes-e-diagnóstico)
8. [Pendência da carroça](#parte-8-pendência-da-carroça)

## Pacote (fora do acervo)

O acervo só aceita `.md`, então o ZIP é entregue à parte pelo Melekyy.

| Campo | Valor |
|---|---|
| Arquivo | `aetherius-guarda-publico-2026-12-21.zip` |
| Tamanho | 147.146 bytes, 32 arquivos |
| SHA-256 | `255ac05137c95141e550c3aae4e2a13fd243c6dee76c7eac12959c0bffd189f1` |
| Conteúdo | `server/gamemode/aetherius-guarda` (código, config, testes, ferramentas), `server/gamemode/guarda-service.js`, `patches/` (servidor e cliente) |
| Testes | 49 aprovados, 0 falhas, com o SkyMP simulado |
| Origem | Profissão Guarda `e0adc8b`, de AndreSoldera (AGPL), com o adaptador do Aetherius |

Os patches foram gerados sobre a cópia do código público de 16/12/2026.

## Estado de cada parte

| Parte | Código | Teste automático | Teste em jogo |
|---|---|---|---|
| Turno, posto e patrulha | Pronto | Aprovado | Pendente |
| Algemas | Pronto | Aprovado | Pendente |
| Aba Guarda no painel de Casas | Pronto | Aprovado | Pendente |
| Tributos: saque, entrega, prêmio, estorno e recuperação de queda | Pronto | Aprovado | Pendente |
| Sincronização entre jogadores | Pronto | Aprovado com jogadores simulados | Pendente com dois clientes |
| Carroça: modelo e física | **Pendente** | Não se aplica | Pendente |

Até o modelo final chegar, a carroça usa uma peça estática do próprio Skyrim. O pagamento depende só da posição dela, então pode ser testado antes. Ver [parte 8](#parte-8-pendência-da-carroça).

## O que precisa existir no público

| Requisito | Por quê |
|---|---|
| SkySocial e Casas (Governos R67) | Diário de inventário, cargos da Guarda e tesouro |
| [Entrega das Guildas de 17/12](../../guildas/entrega-publica-2026-12-17/README.md) | Só para os tributos. A cópia pública de 16/12 ainda não tem esse código |
| Banco da capital fixado pelo Rei | O saque começa nesse ponto |
| Escolha da tecla das algemas | A tecla padrão G também abre o grupo do SkySocial |

Sem as Guildas de 17/12, posto, patrulha e algemas funcionam, e o transporte aparece desligado.

## O que mudou em relação ao servidor local

- O saque usa o ponto de banco que o Rei fixou no mandato.
- Uma queda do servidor no meio do pagamento não debita, paga nem devolve duas vezes.
- O prêmio de quem saiu do jogo fica guardado e é pago na volta.
- O movimento da carroça tem limite de distância por tempo real.
- A tecla das algemas pode ser trocada, e as teclas são ignoradas com um painel aberto.
- Os blocos de teste saíram, e o serviço recusa subir se eles voltarem.

## Parte 1: Passo a passo

Roteiro em 10 passos para o dev instalar a Guarda no Aetherius RP público, da cópia de segurança até a volta atrás. Cada passo diz como conferir antes de seguir.

### Antes de começar

- [ ] Ter uma **cópia de homologação** do servidor público. Não instale direto em produção.
- [ ] Ter o ZIP da entrega com o SHA-256 conferido na tabela do pacote.
- [ ] Ter **três contas** para o teste: dois Guardas da mesma Casa e uma pessoa de fora.
- [ ] Escolher a tecla das algemas (passo 7).

### Passo 1: backup

1. Pare o servidor de homologação.
2. Copie `storage/`, o mundo do SkyMP, o banco de dados e o gamemode para uma pasta datada, fora do repositório.
3. O backup guarda dados de jogadores. Não envie ao acervo nem ao Git.

**Conferir:** a pasta abre e os arquivos têm o mesmo tamanho dos originais.

### Passo 2: dependências

| Sistema | Obrigatório? | O que libera |
|---|---|---|
| SkySocial (`ENABLE_SKYSOCIAL`) | **Sim** | Diário de inventário, que move todos os septims |
| Casas (`ENABLE_SKYHOUSES`) | **Sim** | Quem é Guarda ou Juramentado, bancos e tesouro |
| Guildas (`ENABLE_SKYGUILDS`) com `guild-tributes.js` e `shipments.js` | Para tributos | Dívida, pagamento e aviso aos Ladrões |

Instale antes a [entrega das Guildas de 17/12](../../guildas/entrega-publica-2026-12-17/00-passo-a-passo-servidor-publico.md), se for usar tributos.

**Conferir:** o servidor sobe sem a Guarda, e os painéis de Casas e Guildas abrem.

### Passo 3: copiar o módulo

1. Copie `server/gamemode/aetherius-guarda` e `server/gamemode/guarda-service.js` do ZIP para `server/gamemode/`.
2. A pasta precisa ficar ao lado de `sky-houses` e `sky-guilds`, com esse nome exato.

**Conferir:** existem `server/gamemode/aetherius-guarda/src/host.cjs` e `server/gamemode/guarda-service.js`.

### Passo 4: aplicar os patches

1. Na raiz de `aetherius-server`, rode o `--check` e depois aplique o patch do servidor.
2. Na raiz de `aetherius-client`, faça o mesmo com o patch do cliente.

```bash
git apply --check --ignore-whitespace <pasta-do-zip>/patches/aetherius-server.patch
git apply --ignore-whitespace <pasta-do-zip>/patches/aetherius-server.patch
```

Se o `--check` falhar, o código mudou depois de 16/12. Aplique à mão pelos quadros da [parte 2](#parte-2-instalação-no-servidor) e da [parte 3](#parte-3-instalação-no-cliente). **Não troque a pasta `sky-houses` pela do servidor local:** a pública é mais nova.

**Conferir:** `git diff --stat` mostra quatro arquivos no servidor e um no cliente.

### Passo 5: configurar

1. No `.env` do gamemode, ponha `ENABLE_GUARDA=true`.
2. Confira se `ENABLE_SKYSOCIAL` e `ENABLE_SKYHOUSES` também estão ligados.
3. Se quiser guardar os dados em outro lugar, defina `GUARDA_DIR`.
4. Se a ordem de plugins do público for diferente, gere de novo a área das cidades na pasta `server`:

```bash
node gamemode/aetherius-guarda/tools/scan-cities.cjs .
```

**Conferir:** `config/guarda.json` está com `testMode: false`.

### Passo 6: testes automáticos

Na pasta `server`:

```bash
node --test gamemode/aetherius-guarda/tests/*.test.cjs
```

**Conferir:** 49 aprovados com as Guildas de 17/12 instaladas. Sem elas, os testes de tributo que dependem do pacote são pulados.

### Passo 7: cliente e tecla

1. Publique o `house-render.js` novo pelo processo normal de versão do launcher.
2. Escolha uma das opções: manter G nas algemas e mudar a tecla do grupo, ou dar outra tecla às algemas. Ver a [parte 3](#parte-3-instalação-no-cliente).

**Conferir:** o arquivo instalado no cliente tem o texto `AetheriusGuardDutyRender`.

### Passo 8: subir e ler o log

1. Faça uma parada completa e suba o servidor. Propriedades novas não entram por hot reload.
2. Todos os jogadores precisam reconectar.

**Conferir:** o log tem uma linha como esta, sem erro do módulo `guarda`:

```text
[guarda] instalada: 9 capitais; montar guarda 5 Septins/15:00; patrulha 5/parada; requer Guarda no Painel dos Reis; sem salário.
```

O aviso `Guildas sem tributos` significa que só o transporte ficou desligado.

### Passo 9: teste com jogadores

1. O Rei nomeia dois Guardas no painel de Casas e fixa o banco da capital.
2. Os líderes das guildas definem o tributo, e uma dívida precisa estar vencida.
3. Siga o roteiro da [parte 7](#parte-7-testes-e-diagnóstico), da primeira à última linha.

**Conferir:** os saldos do tesouro, da guilda e dos Guardas batem com o roteiro da parte 7.

### Passo 10: produção e volta atrás

1. Repita os passos 1 a 8 em produção, em horário combinado com a Staff.
2. Para desligar, ponha `ENABLE_GUARDA=false` e reinicie. O painel de Casas volta à lista normal da Guarda.
3. **Não apague** `storage/aetherius-guarda` se houver transporte aberto: o valor do baú está registrado ali.
4. Só restaure o backup inteiro junto. Tesouro, Guildas, inventários e Guarda precisam ser do mesmo momento.

**Conferir:** antes de desligar, `transports.json` não tem missão em `missions` nem prêmio em `rewards`.

## Parte 2: Instalação no servidor

Arquivos novos, alterações no código público, ordem de carga e dados gravados pela Guarda.

### Arquivos novos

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

### Alterações do patch

| Arquivo em `server/gamemode/` | Alteração |
|---|---|
| `.env.example` | `ENABLE_GUARDA` e `GUARDA_DIR` |
| `phase0-basic.js` | Módulo `guarda`, registrado depois de `skyguilds` |
| `sky-houses/src/core-bridge.js` | Aceita a ação `guard-duty` e espera a resposta do serviço |
| `sky-houses/src/runtime.js` | Inclui `guardDuty` no modelo do painel e encaminha a ação |

O banco de Casas não muda. O patch não altera o mapa político, os mandatos nem o tesouro das residências.

### Ordem de carga

```mermaid
flowchart LR
  A[SkyDeath] --> B[SkySocial e Casas]
  B --> C[Guildas]
  C --> D[Guarda]
```

A dependência declarada é `skysocial`. As Guildas são opcionais, mas precisam vir antes no arquivo.

### Conferência na subida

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

### Dados gravados

Ficam em `storage/aetherius-guarda/`, ou na pasta de `GUARDA_DIR`.

| Arquivo | Conteúdo |
|---|---|
| `state.json` | Referência da testemunha usada pelo diário |
| `receipts.json` | Pagamentos de posto e patrulha já feitos |
| `transports.json` | Missões abertas, histórico, semana de cada região e prêmios a pagar |
| `cuffs.json` | Quem está algemado |

Inclua a pasta no backup, junto com `storage/` de Casas e Guildas e com o mundo. A pasta não vai para o Git.

O turno e a contagem do posto ficam só em memória. Depois de reiniciar ou reconectar, o Guarda começa o serviço de novo. Transporte, prêmio e algemas continuam.

### Interface com outros módulos

`mp.__aetheriusGuarda` expõe o serviço para o painel e as Guildas.

| Membro | Uso |
|---|---|
| `duty(actorId)` | Modelo da aba Guarda |
| `dutyAction(actorId, op, value)` | Executa a ação; devolve uma Promise |
| `transport` | Missões, somente leitura para os Carregamentos |
| `cuffs` | Algemas |
| `dispose()` | Desliga ciclos e devolve o gancho de ativação |

Operações de `dutyAction`: `shift-start`, `shift-end`, `watch`, `patrol`, `stop`, `tp-start` e `tp-cancel`.

## Parte 3: Instalação no cliente

O cliente recebe um arquivo de interface alterado. O restante do código da Guarda é enviado pelo servidor quando o jogador conecta.

### Interface

| Arquivo em `aetherius-client` | Alteração |
|---|---|
| `client/ui-core/modules/house/house-render.js` | Mostra o serviço na aba Guarda e o renderizador `AetheriusGuardDutyRender` |

O `house-module.js` e o `aetheriusUiSystem.ts` não mudam. A rota de Casas já leva o modelo e as ações.

Publique pelo processo normal de versão e manifesto. Um cliente antigo continua abrindo Casas, sem os botões do serviço.

### Plugins

| Plugin | Situação |
|---|---|
| `Skyrim.esm` | Obrigatório; tem a carroça provisória, o baú e o cavalo |
| `EnemyModsGhostshelfKeep.esp` | Porta dos Alquimistas; sem ele, o servidor avisa e o destino não existe no mundo |

A Guarda não traz plugin próprio. O modelo final da carroça pode exigir um, conforme a [pendência](#parte-8-pendência-da-carroça).

A pose de segurar o baú usa `OffsetCarryMQ201DrinkTray`, e a do posto usa `IdleHandsBehindBack`. As duas precisam funcionar no conjunto de animações distribuído aos jogadores.

### Teclas

| Tecla | Quando | O que faz |
|---|---|---|
| E (Ativar do jogo) | Banco, porta, baú ou carroça | Interage |
| X | Com o baú na mão | Solta o baú |
| G, por padrão | Guarda perto e de frente | Algema ou solta |
| W, S, A, D e Shift | Conduzindo | Dirige a carroça |

As teclas são ignoradas com um painel aberto.

#### Conflito da tecla G

No público, G também abre o grupo do SkySocial. A Guarda lê o código da tecla em `sp.storage.aetheriusKeybinds.cuff` e, sem esse valor, usa 34 (G).

O dev precisa escolher uma das opções antes de abrir aos jogadores:

1. Acrescentar `cuff` às teclas do launcher com outro padrão. É a opção recomendada, porque preserva o costume do grupo.
2. Manter G nas algemas e mudar o padrão da tecla do grupo.

#### Tecla E perto de jogadores

O SkySocial também usa E para interagir com pessoas. Teste E na carroça com outro jogador ao lado, porque os dois sistemas podem responder.

## Parte 4: Sincronização entre jogadores

O servidor guarda o estado e decide cargos, dinheiro e etapas. O jogo de cada pessoa mostra o resultado e envia intenções. O condutor também envia a posição da carroça, que o servidor limita.

### Visão geral

```mermaid
sequenceDiagram
  participant A as Jogo do Guarda
  participant S as Servidor
  participant B as Jogo de quem está perto
  A->>S: evento (ação, tecla ou posição da carroça)
  S->>S: confere conexão, cargo, distância e estado
  S->>S: grava no diário ou em disco
  S-->>A: propriedade do dono
  S-->>B: propriedade de vizinho ou mundo próximo
```

### Propriedades

| Propriedade | Quem recebe | Conteúdo |
|---|---|---|
| `aetheriusGuarda` | O próprio jogador | Avisos nativos |
| `aetheriusGuardaWorld` | Cada jogador, com o que está perto dele | Carroças até 12.000 unidades, baús no chão até 8.000, dica e calibração |
| `aetheriusGuardaCarry` | O próprio e os vizinhos | Pose de carregar o baú |
| `aetheriusGuardaCuff` | O próprio e os vizinhos | Algemado ou solto |
| `aetheriusGuardaWitness` | Ninguém | Marca interna da testemunha do diário |

O painel usa `guardDuty`, dentro do modelo de Casas. Cada pessoa recebe só o próprio serviço. Guardas comuns não recebem o saldo do tesouro.

### Eventos

| Evento | Ações | Conferência do servidor |
|---|---|---|
| `_aetheriusGuardaAction` | Painel, turno, posto, patrulha, transporte e pose | Conexão, cargo e etapa |
| `_aetheriusGuardaCart` | `use`, `drop`, `picked`, `cuff`, `move`, `leave`, `fall` | Conexão, distância, posse e limites |

O evento nunca informa perfil, valor, dívida ou alvo da algema. O servidor obtém esses dados.

### Ritmo

| Atualização | Intervalo |
|---|---|
| Regras, missão e pagamentos | 1 segundo |
| Mundo próximo, só quando muda | 200 ms |
| Posição enviada por quem conduz | Cerca de 150 ms |
| Pose do posto | Ao mudar e a cada 2 segundos; vale por 3,5 segundos |

Quem observa vê a carroça interpolada entre as posições recebidas.

### Identidade

O cargo vem de `houses[].guards` e `houses[].commander` das Casas Maiores, em cada conferência. O Juramentado conta como Guarda. Rei e Mão só acompanham.

A chave é o `profileId`, que identifica a **conta**. Se o público permitir vários personagens por conta, o cargo e as algemas valem para todos eles. Casas usa a mesma regra.

### Entrada, saída e queda

| Situação | Resultado |
|---|---|
| Jogador entra na área | Recebe baú, carroça, pose e algemas no próximo ciclo |
| Guarda sai com o baú na mão | O baú cai no último lugar |
| Condutor sai | O banco fica livre e a carroça para |
| Toda a escolta sai por 10 minutos | A missão falha e o valor volta ao tesouro |
| Servidor reinicia | Missão, baú, prêmio e algemas voltam do disco |
| Servidor cai com a carroça andando | A carroça volta à última posição gravada, que pode ser mais antiga |

O último caso entra na [pendência da carroça](#parte-8-pendência-da-carroça). O dinheiro não depende dele.

### Reforço recomendado

Ligar as algemas ao estado `RESTRAINED` de `core/character-state.js` e às regras de `core/action-policy.js`, para o servidor também aplicar a restrição. Esse estado usa a chave do personagem, e a Guarda usa a conta. Faça a conversão antes de abrir aos jogadores.

## Parte 5: Caminho do pagamento de tributos

O Guarda saca no banco da capital o tributo vencido, leva o baú de carroça e paga na porta de cada guilda. Esta parte descreve etapas, movimentos de dinheiro, falhas e o contrato com Casas e Guildas.

### Quem participa

| Sistema | Responsabilidade |
|---|---|
| Guildas | O líder define o valor semanal; o sistema calcula a dívida e guarda o pago |
| Casas | Cargo da Guarda, tesouro da Casa Maior e ponto do banco |
| Guarda | Missão, baú, escolta, entrega e prêmio |
| SkySocial | Diário que move os septims |

As três guildas são Companions, Colégio de Winterhold e Alquimistas.

### Etapas

```mermaid
stateDiagram-v2
  [*] --> banco: Guarda inicia no painel
  banco --> carga: saque no banco
  banco --> [*]: cancelado ou 30 min
  carga --> rota: baú na carroça
  rota --> volta: todas as guildas pagas
  volta --> [*]: carroça na origem
  carga --> [*]: falha
  rota --> [*]: falha
```

| Etapa no código | O que acontece |
|---|---|
| `bank` | Quem iniciou vai ao banco; o saque é automático ao chegar |
| `load` | O baú está na mão e a carroça espera na estrebaria |
| `route` | A escolta leva o baú às guildas |
| `return` | Tudo pago; a carroça volta à origem |

### Condições para iniciar

- Ser Guarda ou Juramentado de uma Casa Maior.
- O Rei já ter fixado o banco da capital.
- Existir tributo vencido, e nenhuma das guildas devidas ter recebido da região na semana.
- O tesouro cobrir **todo** o valor vencido.
- Não haver transporte aberto na região nem outro saque nos últimos 7 dias.

O painel mostra o motivo quando não dá para iniciar.

### Movimentos de dinheiro

```mermaid
flowchart LR
  T[Tesouro da Casa] -->|saque| B[Valor no baú]
  B -->|na porta| G[Guarda portador]
  G -->|mesmo passo| C[Cofre da guilda]
  B -->|falha| T
  B -->|arrombamento| L[Ladrão]
```

| Movimento | Por onde passa | Identificador |
|---|---|---|
| Saque | `houses.banks.commit` | `tribute-transport:<missão>` |
| Baú para o portador | `journal.commit` | `aetherius-guarda-transporte-entrega` |
| Portador para a guilda | `guildTributes.pay` | `transporte-<missão>-<guilda>` |
| Estorno do portador | `journal.commit` | `aetherius-guarda-transporte-estorno` |
| Devolução ao tesouro | `houses.banks.commit` | `tribute-refund:<missão>` |
| Prêmio da escolta | `journal.commit` | `aetherius-guarda-transporte` |

O prêmio é dinheiro novo; não sai do tesouro nem do tributo.

### Contrato com as Guildas

A Guarda usa `mp.__skyGuilds.guildTributes`:

```js
const divida = guildTributes.quote('companions', 'whiterun'); // { owed, nextPaymentAllowedAt, ... }
guildTributes.pay(actorId, 'companions', {
  requestId: 'transporte-<missão>-companions', // repetir não cobra duas vezes
  expected: divida.owed,                       // recusa se a dívida mudou
});
```

A região vem de `holdOf`, que a Guarda define só durante a chamada e depois restaura. O cliente nunca informa região nem valor.

No saque, a Guarda chama `shipments.announce({ hold, source: 'tribute-transport', guild })`. Os Ladrões recebem o aviso 3, 13 e 23 minutos depois.

| Guilda | Nome no código | Carroça precisa estar em | Raio |
|---|---|---|---|
| Companions | `companions` | Estrebaria de Whiterun | 2.500 |
| Colégio de Winterhold | `mages` | Ponte do Colégio | 3.200 |
| Alquimistas | `alchemists` | Forte Ghostshelf | 2.500 |

Para pagar, o Guarda leva o baú na mão até a porta da sede, com a carroça dentro do raio. Setenta unidades equivalem a cerca de um metro.

### Escolta e prêmio

- Guardas da mesma Casa entram sozinhos ao chegar a 20 metros da carroça, até 10 pessoas.
- Recebe quem somou **8 minutos** perto da carroça. O condutor recebe mesmo sem os 8 minutos.
- São **20 septims por guilda paga** e **60 na volta**, para cada um.
- Quem está fora do jogo recebe quando voltar.

### O que derruba o baú

Soltar com X, levar dano, correr, morrer, sair do jogo, ser algemado ou usar outra animação. Queda de lugar alto não derruba.

### Falhas

| Situação | Destino do valor que resta |
|---|---|
| Ninguém da missão a 20 metros do baú por 60 segundos | Volta ao tesouro |
| Toda a escolta fora do jogo por 10 minutos | Volta ao tesouro |
| Baú arrombado por alguém de fora | Fica com o ladrão |
| Tributo alterado antes do saque | Nada sai; cancele e inicie de novo |

O que já foi pago a uma guilda não volta. Depois do saque não dá para cancelar. Uma missão que falhou depois do saque também ocupa a semana da região.

O arrombamento gasta gazua: 50% de chance, ou 25% ao forçar. A gazua quebra quando falha.

### Queda do servidor

Na subida, a Guarda compara a missão com os identificadores gravados por Casas, Guildas e diário.

| Queda depois de | O que acontece na volta |
|---|---|
| Debitar o tesouro | Continua sem debitar de novo |
| Entregar septims ao portador | A mesma pessoa conclui, sem receber de novo |
| Pagar a guilda | A missão marca como paga |
| Devolver ao tesouro | A missão é encerrada sem segunda devolução |
| Pagar o prêmio | O prêmio sai da fila sem repetir |

Isso depende de restaurar os arquivos juntos. Voltar só um deles a uma data antiga quebra a comparação.

### O que o pagamento usa da carroça

Só `cart.cell`, `cart.pos`, `cart.yaw` e `cart.driver`. Trocar modelo ou física não muda este fluxo, se o [contrato da carroça](#parte-8-pendência-da-carroça) for mantido.

## Parte 6: Configuração

Variáveis de ambiente, valores e arquivos em `server/gamemode/aetherius-guarda/config/`. Mudanças pedem reinício, exceto a calibração da carroça.

### Ambiente

| Variável | Padrão | Uso |
|---|---|---|
| `ENABLE_GUARDA` | `false` | Liga o módulo |
| `GUARDA_DIR` | `storage/aetherius-guarda` | Pasta dos dados |

### Posto e patrulha

Arquivo `guarda.json`.

| Chave | Valor | Uso |
|---|---|---|
| `testMode` | `false` | Encurta o posto para 15 segundos; proibido no público |
| `watchMinutes` | 15 | Tempo parado para receber |
| `watchReward` | 5 | Septims por período |
| `patrolReward` | 5 | Septims por povoado e pela volta |
| `witness` | FormIDs do `Skyrim.esm` | Referência interna do diário; não alterar |

- **Posto:** só na capital do Guarda, parado e com a pose Mãos para trás (tecla K, Diálogo). Andar, sair da pose ou da cidade pausa a contagem.
- **Patrulha:** começa na capital e segue a rota. Passar em um ponto de passagem não paga.
- **Salário:** continua na folha de Casas, a cada 30 minutos. A Guarda não paga salário.

O valor da patrulha fica gravado em cada ponto de `guard-routes.json`. Se mudar `patrolReward`, confira também o campo `reward` das rotas.

### Regras do transporte

Arquivo `transport.json`, bloco `rules`.

| Chave | Valor | Uso |
|---|---|---|
| `maxParty` | 10 | Pessoas na missão |
| `escortRadius` | 1400 | Distância da escolta, cerca de 20 m |
| `escortMinutes` | 8 | Tempo mínimo para o prêmio |
| `rewardFixed` | 20 | Prêmio por guilda paga |
| `returnFixed` | 60 | Prêmio pela volta |
| `bankMinutes` | 30 | Prazo para chegar ao banco |
| `bankReach` | 450 | Distância do saque |
| `doorReach` | 420 | Distância da porta para pagar |
| `returnRadius` | 1800 | Chegada na origem |
| `abandonSeconds` | 60 | Baú sem ninguém perto |
| `offlineFailSeconds` | 600 | Toda a escolta fora do jogo |
| `weekMs` | 604800000 | Uma semana por região |
| `carryMaxSpeed` | 260 | Velocidade com o baú |
| `maxCartSpeed` | 1100 | Limite aceito da carroça |
| `pickChance` | 0,5 | Chance da gazua |
| `forceFactor` | 0,5 | Multiplica a chance ao forçar |

`rewardPercent` e `returnPercent` só valem se os valores fixos forem zero.

### Regiões e saídas da carroça

Bloco `holds` de `transport.json`. Os nomes diferem entre os sistemas; não unifique sem ajustar os três.

| Capital | Casas | Guildas | Saída da carroça |
|---|---|---|---|
| `whiterun` | `whiterun` | `whiterun` | Estrebaria |
| `solitude` | `haafingar` | `haafingar` | Estrebaria |
| `windhelm` | `eastmarch` | `eastmarch` | Estrebaria |
| `riften` | `rift` | `the-rift` | Estrebaria |
| `markarth` | `reach` | `the-reach` | Estrebaria |
| `morthal` | `hjaalmarch` | `hjaalmarch` | Posto da Guarda |
| `dawnstar` | `pale` | `the-pale` | Posto da Guarda |
| `falkreath` | `falkreath` | `falkreath` | Posto da Guarda |
| `winterhold` | `winterhold` | `winterhold` | Posto da Guarda |

As quatro saídas em Posto da Guarda são as mais importantes de conferir no mundo, porque essas capitais não têm estrebaria nesta configuração.

### Arquivos gerados

| Arquivo | Conteúdo | Ferramenta |
|---|---|---|
| `city-areas.json` | Ruas e interiores de cada capital | `tools/scan-cities.cjs` |
| `holds-map.json` | Mapa das regiões | `tools/scan-holds.cjs` |
| `guard-routes.json` | Pontos de patrulha | `tools/build-routes.cjs` |

Gere `city-areas.json` de novo quando mudar plugin de cidade ou a ordem de carga.

### Calibração da carroça

O `cart-tune.json` é relido a cada 2 segundos, sem reiniciar. Os campos estão em [parte 8](#parte-8-pendência-da-carroça).

### Algemas

Os valores são padrão em `src/cuffs.cjs`: alcance de 170 unidades, frente de 75 graus, espera de 700 ms e soltura automática em 60 minutos.

## Parte 7: Testes e diagnóstico

O que foi testado, o roteiro de homologação com jogadores e como ler o log.

### O que já foi testado

Em 21/12/2026, 49 testes automáticos passaram na cópia pública, sem falhas.

| Arquivo em `tests/` | Cobre |
|---|---|
| `host.test.cjs`, `vendor-guard.test.cjs` | Turno, posto, patrulha e cargos |
| `transport.test.cjs`, `transport-client.test.cjs` | Missão, baú, carroça e código do cliente |
| `casas.test.cjs` | Aba Guarda com o módulo público de Casas e os patches |
| `publico.test.cjs` | Diário e bancos públicos, tributos das Guildas, quedas e estornos |
| `owner-size.test.cjs` | Tamanho do código enviado ao jogo |

O SkyMP e os jogadores são **simulados**. Falta provar no jogo: subida real no servidor público, dois clientes, animações, visual da carroça e uso prolongado.

### Roteiro com jogadores

Use os Guardas A e B da mesma Casa e a pessoa C, de fora. Anote os saldos antes de começar.

#### Cargo e painel

| # | Ação | Esperado |
|---|---|---|
| 1 | A abre Casas, aba Guarda | Vê posto, patrulha e transporte |
| 2 | Rei e Mão abrem a mesma aba | Acompanham, sem botões de serviço |
| 3 | C procura o serviço | Não consegue iniciar |
| 4 | O Rei remove A da guarda durante o turno | A não recebe mais |

#### Posto e patrulha

| # | Ação | Esperado |
|---|---|---|
| 5 | A monta guarda por 15 minutos com Mãos para trás | Recebe 5 septims uma vez |
| 6 | A anda durante a contagem | A contagem pausa |
| 7 | A inicia patrulha fora da capital | Recusado |
| 8 | A completa a rota | 5 por povoado e 5 na volta |
| 9 | A para a patrulha fora da capital | Aceito |

#### Algemas

| # | Ação | Esperado |
|---|---|---|
| 10 | A algema C, de frente e perto | Os dois recebem aviso e B vê a pose |
| 11 | C tenta lutar | Bloqueado |
| 12 | C reconecta | Continua algemado |
| 13 | B solta C | C volta ao normal |
| 14 | Alguém que não é Guarda usa a tecla | Nada acontece com as algemas |

#### Tributos

| # | Ação | Esperado |
|---|---|---|
| 15 | A inicia sem banco fixado | Aviso de que o Rei ainda não fixou |
| 16 | A inicia e chega ao banco | Baú na mão e tesouro menor no total exato |
| 17 | B chega perto da carroça | Entra na escolta |
| 18 | A põe o baú atrás da carroça | A, B e C veem o baú no mesmo lugar |
| 19 | A conduz; B e C olham | Mesma posição e direção para todos |
| 20 | A tenta pagar com a carroça longe | Recusado, com o nome do lugar |
| 21 | A paga em cada porta | A guilda recebe e a dívida zera |
| 22 | A carroça volta à origem | Missão concluída |
| 23 | A tenta iniciar de novo | Só na próxima semana |

#### Falhas e dinheiro

| # | Ação | Esperado |
|---|---|---|
| 24 | A corre ou leva dano com o baú | O baú cai para todos |
| 25 | A escolta larga o baú por 60 segundos | O resto volta ao tesouro |
| 26 | C arromba o baú com gazua | C leva o resto; não há devolução |
| 27 | A e B saem por mais de 10 minutos | O resto volta ao tesouro |
| 28 | O servidor reinicia com o baú no chão | A missão continua, sem novo débito |
| 29 | O servidor reinicia logo depois de um pagamento | A guilda recebe uma vez só |
| 30 | B sai antes do prêmio, com 8 minutos feitos | Recebe ao voltar |

### Conta que precisa fechar

```text
saque = pago às guildas + devolvido ao tesouro + levado por ladrão + valor ainda no baú
```

O prêmio fica fora da conta, porque não sai do saque.

### Log

| Linha | Significado |
|---|---|
| `transporte <id> iniciado em` | Missão criada |
| `Septins sacados do tesouro` | Débito feito |
| `pagos a <guilda> por` | Guilda recebeu |
| `pagamento de <guilda> conciliado` | Pagamento reconhecido depois de uma queda |
| `devolvidos ao tesouro` | Devolução feita |
| `posição da carroça recusada` | Movimento fora do limite |
| `ERRO ao devolver` ou `estorno de ... falhou` | **Pare e confira os saldos à mão** |

### Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| A aba mostra só a lista da guarda | Módulo desligado ou cliente antigo | Ver o log e o `house-render.js` |
| "O sistema de tributos das Guildas está desligado" | Guildas sem a entrega de 17/12 | Instalar a entrega |
| "O Rei ainda não fixou o banco desta capital" | Ponto não fixado neste mandato | O Rei fixa em Casas |
| O posto não conta | Pose, movimento ou área da cidade | Conferir `city-areas.json` |
| G abre o grupo junto com as algemas | Conflito de tecla | Ver a [parte 3](#parte-3-instalação-no-cliente) |
| Nada aparece no jogo depois de atualizar | Hot reload | Reiniciar o servidor e reconectar |
| A carroça não aparece | `PlaceAtMe` sem Guarda em Tamriel | Aproximar um Guarda e ver o log |

### Critério de aceite

Liberar os tributos aos jogadores quando as 30 linhas passarem na homologação com a conta fechada. O modelo final da carroça repete as linhas 17 a 22 e 28.

## Parte 8: Pendência da carroça

O modelo e a física da carroça são a única parte de desenvolvimento em aberto da Guarda. Esta parte diz o que existe hoje, o que falta e o contrato que mantém o pagamento de tributos funcionando.

### O que existe hoje

| Parte | Solução provisória |
|---|---|
| Carroça parada | Peça estática do Skyrim, `104f6f:Skyrim.esm`, criada pelo servidor |
| Carroça andando | Peças locais posicionadas pelo jogo, sem física |
| Cavalo | Visual, `68d03:Skyrim.esm`, com IA desligada |
| Baú | Visual, `9424c:Skyrim.esm` |
| Condutor | Animação `IdleCartTravelDriverEnterInstant` |
| Altura no terreno | Sonda invisível com suavização |

Isso basta para testar saque, escolta, entrega e volta.

### O que falta

- [ ] Modelo final da carroça, com licença e autoria registradas.
- [ ] Rodas que giram.
- [ ] Colisão com terreno, objetos e jogadores.
- [ ] Engate do cavalo e comportamento em ladeira e curva.
- [ ] Posição do banco e do baú medida no modelo novo.
- [ ] Gravação da posição durante a condução, para uma queda do servidor não voltar a carroça no caminho.
- [ ] Confirmação com dois jogadores.

### Contrato a manter

O servidor guarda a carroça em `mission.cart`.

| Campo | Significado | O pagamento usa? |
|---|---|---|
| `cell` | Mundo ou célula | Sim |
| `pos` | Ponto do **cavalo**, não do corpo | Sim |
| `yaw` | Direção em graus | Sim |
| `driver` | `profileId` de quem conduz, ou `null` | Sim |
| `speed` | Velocidade em unidades por segundo | Não |
| `body` | Posição e direção do corpo | Não; recoloca a carroça parada |
| `ref` | Referência dinâmica criada no servidor | Não |

O condutor envia `move` pelo evento `_aetheriusGuardaCart`:

```js
[cavaloX, cavaloY, cavaloZ, yaw, velocidade, corpoX, corpoY, corpoZ, yawCorpo]
```

Ao descer, envia `leave` com `[corpoX, corpoY, corpoZ, yawCorpo]`.

#### Pontos no referencial do cavalo

| Ponto | Deslocamento `[x, y]` | Uso |
|---|---|---|
| Banco | `[0, -150]` | Sentar |
| Meio | `[0, -260]` | Distância da escolta |
| Traseira | `[0, -386]` | Baú |
| Corpo | `[0, -300]` | Origem do modelo provisório |
| Eixo traseiro | `[0, -410]` | Zona para pôr e tirar o baú |

O eixo `y` positivo aponta para a frente. Se o modelo tiver outras medidas, ajuste os valores em `src/transport.cjs` e em `config/cart-tune.json` **juntos**.

### Onde trocar

| Arquivo | O que mudar |
|---|---|
| `src/transport.cjs` | `CART_BASE`, `HITCH`, `SEAT`, `MID`, `BACK` e `REAR_AXLE` |
| `src/transport-client.js` | `FORMS`, animações e movimento |
| `config/cart-tune.json` | Banco, baú, engate, velocidade e curva |

O bloco `models` de `transport.json` é informativo. O código usa as constantes acima.

| Chave de `cart-tune.json` | Valor | Uso |
|---|---|---|
| `trailer` | `cart` | Modelo usado ao conduzir |
| `hitch` | 300 | Distância do cavalo ao corpo |
| `seat` e `chest` | `[0,106,0]` e `[0,-95,72]` | Posição do condutor e do baú |
| `walk` e `trot` | 120 e 260 | Velocidades |
| `turn` | 55 | Graus por segundo |

### Regras para a física nova

1. O servidor continua dono do estado. Uma física local só envia posição, dentro dos limites já existentes.
2. Só um jogo simula por vez: o do condutor. Os outros interpolam.
3. Nenhuma colisão pode soltar o baú, pagar ou encerrar missão sem o servidor decidir.
4. Crie a referência com `PlaceAtMe` do Papyrus e aceite só identificador a partir de `0xff000000`. Em teste anterior, `mp.place` devolveu um identificador inválido e derrubou o servidor.
5. Desligue a referência do servidor enquanto alguém conduz e ligue de novo ao parar, para não aparecerem duas carroças.
6. Um plugin novo entra no servidor e em todos os clientes, na mesma ordem.

### Aceite da carroça

- [ ] Condutor e observador veem a mesma posição, sem duplicata, em plano, ladeira e ponte.
- [ ] Reconectar e trocar de área não duplica nem some com a carroça.
- [ ] O baú aparece no lugar certo e só sai pela traseira.
- [ ] Reinício parado e em movimento recupera a carroça.
- [ ] As linhas 17 a 22 e 28 do [roteiro](#parte-7-testes-e-diagnóstico) passam de novo.

### Material de apoio

O recorte `Carroca-Aetherius-Handoff-2026-12-19.zip`, entregue à parte pelo Melekyy, tem os trechos do protótipo, a pesquisa, as calibrações e o roteiro de validação. Este documento vale onde houver diferença.
