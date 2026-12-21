---
titulo: Diário do Sistema de Doenças
tipo: historico
status: ativo
responsaveis: [Melekyy, pablo-rodrigues1]
atualizado: 2026-12-20
tags: [diario, doencas]
relacionados: [README.md]
---

# Diário do Sistema de Doenças

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-20 — Impacto a verificar na v0.54.0 (Codex)

- A transformação temporária da Lua Psicodélica não concede maldição. A purificação dos olhos não altera a condição sobrenatural.
- Próximo passo — Conferir que a troca visual não muda a condição usada pelo contágio.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-12 (entrega 2.0.0) (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Feito:** entrega final 2.0.0 montada, com:
  - o módulo de produção;
  - quatro patches contra o commit `149c377` do servidor: nativo, gamemode, recibo da UI de inventário e migration;
  - o plugin de áudio com 12 sons CC0;
  - os testes;
  - seis documentos (README, arquitetura, integração oficial, configuração, segurança e changelog).

  Os patches passaram no `git apply --check` em cópia limpa, individualmente e em conjunto. O addon e o TypeScript compilaram. Os 76 testes da entrega passaram. A suíte do gamemode deu 776 de 780 aprovações, com as mesmas 4 falhas preexistentes da base limpa.
- **Próximo:** aplicar no oficial, seguindo o guia de integração da entrega. Requer autorização do dono para mexer nos repositórios.
- **Bloqueios:** nenhum.

## 2026-12-12 (madrugada) (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Decisões do dono:**
  - Vampiros, lobisomens e bruxas não pegam nenhuma doença. Continuam transmitindo a da própria maldição, e quem já estava doente segue doente até a cura.
  - A cadeia de contágio passa a ser sem limite de geração. Seguem valendo a cota de 3 vítimas por fonte a cada 10 min, a trava por alvo, os 15 s de exposição e os templos.
- **Codex das Pragas:** já dizia que vampiro (IV.8) e licantropo (V.9) não adoecem. A imunidade da bruxa foi acrescentada em VI.3, com o PDF regenerado.
- **Feito:** 74 testes do módulo e 5 da camada passaram. Boot local com 7 templos, 3 curas, transmissão ativa e 0 falhas. Com fontes de 2ª geração já contagiosas, o benchmark sintético de 10 min com 500 jogadores gerou 14 casos com o grupo disperso, 125 na cidade e 135 na sala; antes, essas fontes geravam 0 casos.
- **Próximo:** teste em jogo, incluindo a propagação por várias gerações.

## 2026-12-12 (noite) (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra + GPT-6 Luna)
- **Feito:** correções implementadas como camada do servidor local de testes, ligada e desligada por `camadas.doencas`, sem alterar os repositórios oficiais. Inclui:
  - contágio passivo com um vínculo por alvo, sorteio único, cota de 3 vítimas e até a 2ª geração;
  - golpe só pelo evento aceito pelo servidor;
  - cura por consumo confirmado pelo servidor, idempotente e só com o jogador vivo;
  - teto de status e regeneração aplicados no servidor, por um patch nativo;
  - persistência no PostgreSQL com três estados e gravação em lotes;
  - sintomas aos vizinhos sem revelar doença ou estágio, e áudio no pacote do cliente;
  - laboratório retirado da produção.

  Resultados: 63 testes do módulo e 5 da camada passaram. No boot local, 22 módulos ativos e 0 falhas, com o log "7 templos, 3 curas ALCH, transmissão ativa".
- **Decisões:**
  - Zonas seguras (lista levantada pelo GPT-6 Luna via houseCARL): só os templos de Kynareth (Whiterun), Mara (Riften), Dibella e o Santuário Interno (Markarth), Talos (Windhelm), dos Divinos (Solitude) e o Santuário de Talos (Markarth). Salões dos Mortos, templos de DLC e santuários daedricos ficaram de fora.
  - Vampiros imunes a doença, conforme o Codex das Pragas IV.8, confirmado pelo dono.
- **Revisão de segurança:** nenhum achado crítico ou alto. Pendências médias:
  - uma queda entre o débito da poção e a gravação pode perder a dose;
  - os 15 s são observados por amostragem;
  - máscara reconhecida por nome;
  - HUD e áudio dependem de validação em jogo.
- **Próximo:** teste em jogo com duas fichas no servidor local. Depois disso, preparar o patch para o oficial.
- **Bloqueios:** nenhum.

## 2026-12-12 (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Responsável:** pablo-rodrigues1 passou a atuar no sistema e assumiu a responsabilidade pelas correções, a pedido do dono. Objetivo: corrigir os problemas da auditoria e integrar no servidor local de testes.
- **Feito:** auditoria da entrega 1.0.0. Os 61 testes e as 87 verificações passam, mas a entrega foi **reprovada para o oficial** por 6 problemas altos:
  - teto de status aplicado só no cliente;
  - cura sem consumo confirmado e possível em fantasma;
  - golpe recusado que infecta;
  - erro de leitura que apaga a doença;
  - doença sem cura quando falta um plugin.

  Benchmark sintético da varredura: até 110 ms com 500 jogadores numa sala.
- **Decisões:** [ADR-0072](../../03-decisoes/ADR-0072-contagio-passivo-um-vinculo-por-alvo.md) — contágio passivo com um vínculo por alvo, sorteio único, cota de 3 vítimas por fonte a cada 10 min, até a 2ª geração, e templos de divindades como única zona segura. Também aprovadas a cura confirmada pelo servidor, o status no servidor, a persistência com três estados e a memória com prazo de expiração. Vampiros imunes a doença, conforme o Codex das Pragas (IV.8), como opção ligada por padrão, ainda aguardando confirmação do dono.
- **Próximo:** implementar as correções como camada do servidor local de testes, levantar a lista de templos no load order e testar em jogo.
- **Bloqueios:** nenhum. Não instalar no oficial até a nova revisão.

## 2026-12-10 (noite) (Melekyy / Claude)
- **Feito:** imunidade após a cura passa de 30 min para 2 dias (48 h, tempo real); depois disso o contato volta a sortear. Morte (caído, fantasma, renascer) não tira a doença nem a perda de status: o cliente reaplica a perda se o jogo zerar os modificadores. Qualquer máscara (no saudável ou no doente) baixa o contágio para 10%; ferramenta `tools/scan-mascaras.cjs` lista as máscaras do load order. 61 testes e 87 verificações aprovados.
- **Decisões:** imunidade de 2 dias, morte sem tirar o efeito e máscara a 10% pedidas pelo dono em 10/12.

## 2026-12-10 (Melekyy / Claude)
- **Feito:** perda de status em degraus fixos 80/60/40/20% (10 min, 25 min, 40 min, 1 h); poções comuns enchem até o máximo reduzido. Uma cura própria por doença (Poção de Curar Doença, Goodberry, Medicina de Sathare). Coceira trocada por `IdleWarmArms` + enxame de insetos, porque idles sob `NPCIdleRoot` não tocam em jogadores. Risada da Praga com 4 cortes da voz do Cicero sorteados (masc. e fem.), gerados no servidor pela ferramenta `extrair-cicero.cjs`; o pacote leva só risadas livres (CC0) como reserva. Comando ao vivo `config/comando-teste.json` para infectar, curar, criar bonecos e tocar sintoma sem reiniciar. 56 testes automáticos e 72 verificações das 3 doenças aprovados; teste dos bonecos no privado (12 bonecos ao lado de 3 doentes) mostrou que só a primeira fonte sorteava quando várias estavam perto do mesmo alvo; corrigido para cada fonte ter o seu sorteio, com teste novo. No 2º teste, os 12 bonecos novos pegaram doença em menos de 2 min (6 Peste do Sangue, 4 Agonia Pestilenta, 2 Praga Louca), com cada doente passando a sua e um boneco doente passando adiante. Guia de instalação passo a passo ([instalacao.md](instalacao.md)).
- **Próximo:** instalar no servidor oficial e testar com dois jogadores humanos.
- **Bloqueios:** nenhum.
- **Decisões:** degraus, curas, coceira e risada definidos pelo dono em 09–10/12.

## 2026-12-08 (Melekyy / Claude)
- **Feito:** parte de doença extraída do candidato ACS de 03/12 e reescrita como módulo próprio `aetherius-doencas`. Contágio direto 50% e entre jogadores 30%, perda de status persistente, Poção de Curar Doença (`000AE723`) como cura, tosse a cada 3 min com som masculino/feminino ouvida por todos os jogadores próximos. IDs conferidos no Skyrim.esm do privado. 20 testes aprovados no Node 22.23.3 do privado. Instalado no privado com seed de teste: perfil 1 infectado, 5 poções e boneco vítima.
- **Próximo:** reinício limpo do privado (a gravação do `gamemode.js` provocou recarga a quente que quebrou módulos antigos), conferência em jogo e teste com dois jogadores.
- **Bloqueios:** nenhum no módulo. A recarga a quente do gamemode não é suportada pelos módulos Casas, Roubo, Social e Guildas: sempre reiniciar o servidor ao mudar o `gamemode.js`.
- **Decisões:** chances 50%/30% definidas pelo solicitante.

## 2026-12-09

- Tosse trocada por gravações reais (2 masculinas, 2 femininas), mais baixas, com entrada/saída suaves, direção do som (HRTF), reflexões e eco de ambiente; intensidade cresce com o estágio.
- Aviso "estou doente" agora é a notificação nativa do Skyrim (canto superior), a cada 5 min; HUD fixo removido.
- Causa dos sistemas quebrados no privado: salvar o `gamemode.js` com o servidor ligado dispara o hot reload do SkyMP, que os módulos antigos não aguentam. Regra: parar, editar, ligar.
- Balanceamento pedido pelo dono: estágio Crítico começa com 1 h online, derruba Vida/Magia/Vigor para 20% e transmite 50% a até 10 m.
- Separado em 3 doenças a pedido do dono: Peste do Sangue (vampiros, tosse, regen de Vida −50%), Agonia Pestilenta (lobisomens, coceira IdleScratching, regen de Vigor −50%) e Praga Louca (bruxas/Corvo-Bruxa, risos macabros com ecos alucinados, regen de Magia −50%). A doença antiga `aetherius_corruption` migra para Peste do Sangue.
- Contágio jogador→jogador: sorteio único no primeiro contato a até 10 m. Jogador sobrenatural (vampiro pela raça, lobisomem pelo SkyTransform `private.skyTransformAllowed`, bruxa pela ponte do Sobrenatural) passa a doença da sua maldição com 50%; jogador doente 30% (Crítico 50%).
- Ponte de leitura com o Sobrenatural documentada no guia do dev, conforme `02-sistemas/sobrenatural/decisoes.md` (keyword só no servidor).
- Correção: o módulo não instalava no privado (`options.updateOwner` com 396696 caracteres, limite do SkyMP 102400) porque o banco de sons ia inteiro no script do dono. Agora vai em 5 partes de até ~90 KB, só para o dono. Teste novo garante o limite. 37 testes aprovados.
- Som no jogo: o navegador do SkyrimPlatform só libera áudio depois que o jogador usa o chat ou clica na UI (política de autoplay do Chrome). O cliente não acumula sons enquanto está travado. Volume da tosse baixado para 0.3 a pedido do dono. Em 3ª pessoa a direção do som segue a câmera. 39 testes aprovados.
