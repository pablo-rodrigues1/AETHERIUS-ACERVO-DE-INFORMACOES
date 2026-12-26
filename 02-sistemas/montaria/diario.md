---
titulo: Diário da Montaria sincronizada
tipo: historico
status: ativo
responsaveis: [kdu]
atualizado: 2026-12-26
tags: [diario]
relacionados: [README.md]
---

# Diário da Montaria sincronizada

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-26 — Correções na v0.56.0 (Claude Opus 5.6)

- O vigor do cavalo só é gasto com alguém montado. Chamar funciona à distância, informa o motivo da recusa e mostra a espera na HUD.
- Dentro das cinco cidades muradas o chamado é recusado com aviso.
- **Situação:** publicado no GitHub na v0.56.0. Falta a troca no servidor oficial e o teste da staff.

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- O estábulo libera comandos de movimento ao fechar. C1 evita consultar dados de cavalos quando o módulo está desligado. A correção não implica ativação da montaria.
- Próximo passo — Testar saída do painel com teclado e controle e confirmar exclusão de cavalos na ordem de retorno.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-13, entrega pronta para integração (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Pacote:** ZIP da entrega gerado (255 MB). A conferência de completude teve 13.965 referências e nenhuma faltando. Não foi duplicado o que o cliente oficial já distribui.
- **Patch do servidor:** aplica limpo na versão atual do servidor oficial.
- **Decisão:** a equipe não fará teste em jogo. O dev que integrar segue o roteiro de 2 jogadores e faz as etapas do LEIA-ME:
  - Pandora com o HorsePower;
  - conexão de diademas e apoiador;
  - migração do banco.
- **Status:** pronto para integração.

## 2026-12-12, selas e entrega final (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Selas:** grátis para todos e escolhidas por cavalo no estábulo: Nórdica (padrão), Imperial, Sombria ou Sem sela. A sela Vigilante não entra. Quem aplica a sela é o servidor, e ela não vira item.
- **Testes de garantia com o servidor real:**
  - compra decidida pelo servidor;
  - o cavalo aparece com a pelagem, a sela e os status certos, também para quem observa;
  - o cavalo continua existindo depois de logout, reinício do servidor e troca de pelagem ou sela, sem duplicar;
  - o cavalo só some no vigor zero, ao recolher, quando fica retido ou quando morre.
- **Entrega final:** pacote montado no projeto local (`Montaria/ENTREGA-FINAL`), com o patch do servidor, o mod do MO2, o guia do Pandora, os testes, as imagens e o resumo de segurança.
- **Revisão de segurança:** nenhum achado crítico ou alto.
- **Falta:**
  - teste em jogo com 2 jogadores, seguindo o roteiro;
  - integração no servidor oficial pelo dev.

## 2026-12-12, Cavalos v2: ajustes de regra e visual (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Pelagens:**
  - Comum, Cinza e Preto são grátis para todos;
  - qualquer jogador compra qualquer pelagem com diademas, e ela fica para sempre;
  - o apoiador só EMPRESTA o acesso: I = 10 reais, II = 18 reais, III = 18 reais + exóticas, IV = 18 reais + exóticas + fantasia. Lendárias só se compram;
  - quando o apoiador acaba, a pelagem emprestada volta para Cavalo comum.
- **Cavalos do mundo sem dono:** bloqueados para todos. Só valem os comprados no estábulo.
- **Estábulos:** os 9 estão ativos (os 4 novos foram aprovados).
- **Nomes em português:** inclui Pégaso, Pesadelo, Gelo Eterno, Zebralo e Appaloosa Respingado.
- **Pesadelo:** todo preto. As asas do Pesadelo e do Pégaso ficaram na cor do corpo.
- **Tela do estábulo:** layout "Vitrine", com ícones estilizados e fundo preto translúcido no padrão Northstar.
- **Imagens:** em 3/4, com expressão neutra. As lendárias mostram as chamas e o brilho.
- **Pendente:** teste em jogo com 2 jogadores, para confirmar principalmente os efeitos das lendárias, que dependem de script do jogo.

## 2026-12-12, Sistema de Cavalos v2 (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Regras novas (decisão do usuário):**
  - o cavalo custa 5.000 septims;
  - as cores são pagas em diademas: real 300, exótica 3.000, fantasia 5.000, Ember Heart/Deathcharger/Wraith 10.000 (liberadas para todos);
  - a cor fica desbloqueada no personagem para sempre.
- **Vigor (tempo invocado):** 30 min (45 min no Apoiador III e IV). A recarga completa leva 2 h, fica 50% mais rápida do Apoiador I ao III e 75% mais rápida no IV.
- **Espaços para cavalo:** 1 sem apoiador, 2 no Apoiador II e III e 3 no Apoiador IV. Sem apoiador, o cavalo extra fica retido, nunca é apagado, e o alforje dele volta ao inventário.
- **Cores por tier:**

  | Tier | Cores disponíveis |
  |---|---|
  | Sem apoiador | 3 reais |
  | I | 10 reais |
  | II | 18 reais |
  | III | 18 reais e 3 exóticas |
  | IV | 18 reais, 3 exóticas e 3 de fantasia |

- **Status padronizados:** todos os cavalos com HP 500, Fôlego (Stamina) 500 e SpeedMult 120. O bônus de alimentado foi desligado.
- **Morte permanente:** o espaço é liberado, os itens do alforje voltam ao inventário e é preciso comprar outro cavalo.
- **Estábulos:** 5 vanilla ativos (Whiterun, Solitude, Windhelm, Riften e Markarth). Para Falkreath, Morthal, Dawnstar e Winterhold há pontos propostos, que aguardam aprovação.
- **Interface:** UI Northstar no estábulo, com a imagem renderizada de cada cor (27 imagens).
- **Adaptadores:** os de diademas e apoiador ficam para o dev do oficial conectar.
- **Estado:** integrado no servidor local, com 29 testes passando. A revisão de segurança não teve achado crítico nem alto.
- **Pendente:**
  - decidir se os cavalos do mundo sem dono podem ser montados (hoje contornam a compra);
  - revisar as 18 cores;
  - aprovar os 4 estábulos;
  - teste em jogo com 2 jogadores.

## 2026-12-12, Pandora e inventário (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Pandora para os testes locais:** foi gerado o output combinado `AETHERIUS - CAVALOS - Pandora QUALIDADE`, com o combate C10 do Hotfix v0.52.8 mais o HorsePower.
  - Fica só no perfil Qualidade e só 5 arquivos diferem do Hotfix (os de cavalo e de personagem que o HorsePower altera).
  - O combate foi conferido arquivo por arquivo contra o ZIP oficial.
- **Incidente:** na primeira geração, o MO2 gravou 66 arquivos dentro do mod do Combat Hotfix. Eles foram restaurados do ZIP oficial, com todos os hashes conferidos.
- **Lição:** o Pandora precisa ser gerado sem os provedores concorrentes ativos. O passo a passo para o oficial foi escrito para o dev que integrar (`Montaria/PANDORA-OFICIAL.md` no projeto local). O dev do oficial precisa regenerar o Pandora com o `hpmhr` incluído.
- **Decisões:**
  - ENB Light mantido;
  - CBPC não será usado, só itens estáticos do IED, cujos 17 nós de fixação existem nos esqueletos.
- **Inventário do Witcher Horse:** 61 cavalos novos e 35 vanilla com visual alterado. 26 já estão no catálogo de venda.
  - HP e Stamina são praticamente iguais em todos (289 e 106).
  - Só os dois Unicórnios são mais fortes (562 e 148).
  - A categorização aguarda decisão.
- **Pendente:**
  - teste em jogo (ataque montado com personagem masculino e feminino, sem regressão do combate);
  - categorias;
  - task de mudança do sistema.

## 2026-12-12, mods consolidados (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Feito:** os mods de cavalo foram reunidos num único mod do MO2, `AETHERIUS - CAVALOS`, por enquanto só no perfil Qualidade. Os 6 mods originais continuam guardados e desligados.
- **Plugins:** `Horsepower.esp`, `Horsepower_Fall_Damage.esp` e `AETHERIUS - CAVALOS.esp`, nesta ordem, iguais no cliente e no servidor.
  - O `AETHERIUS - CAVALOS.esp` é um ESL que junta Witcher Horses 2.0, Simplest Horses (do patch CTD), o patch Witcher-Simplest, o patch do Stendarr Rising e o Horse Flickering Mane Fix.
  - O HorsePower ficou separado porque a DLL dele procura o plugin pelo nome.
- **Configs do Kdu:** aplicadas (tecla do Simplest Horses desligada).
- **Servidor local:** camada ligada, os 30 cavalos do catálogo resolvem no ESP novo e os testes deram 23/23.
- **Pandora:** não dá para gerar um output só dos cavalos. O HorsePower também altera `defaultmale`, `defaultfemale` e os arquivos gerais de animação, que os outputs atuais já geram. A proposta é um output completo combinado, isolado no perfil Qualidade, e aguarda decisão.
- **Pendências:**
  - Pandora;
  - CBPC, que não está instalado e é dependência do IED Horse Gear;
  - Witcher instalado com ENB Light;
  - teste em jogo (com um jogo novo).

## 2026-12-12, correção (pablo-rodrigues1 / Claude Opus 5.5 + GPT-6.3 Astra)
- **Feito:** a montaria foi portada para a v0.52.9 como camada local do `Servidor_Local` (`camadas/montaria`). A camada continua desligada até os mods estarem instalados.
- **Correções:**
  - **alforje:** guardado no personagem dono, por UUID da compra, e não no NPC. Sobrevive a morte, respawn e restart;
  - **host:** reservado no servidor, com prazo, sessão, sequência e cavalo exato. A rotina genérica não toma mais o cavalo;
  - **movimento:** orçamento de deslocamento pelo relógio do servidor e vínculo entre cavaleiro e cavalo. Valores provisórios: 1200/300/1800 u/s;
  - **compra:** uma única transação no banco (pedido, débito e ledger). Não há estorno separado, e repetir o mesmo pedido não cobra de novo;
  - **limite:** 3 por ficha, contando os cavalos mortos;
  - **cliente:** prazo relativo (TTL), imune ao relógio do PC. A trava `Variable10` foi removida;
  - **eventos:** limite de taxa e entrada tipada.
- **Comandos:** `/cavalo comprar <id> [1-3]`, alforje e chamar continuam como antes.
- **Testes:**
  - JS e PostgreSQL 22/22;
  - C++ 7/7 (38 asserções);
  - regressões de SkyDeath, SkySocial e loot 122/122;
  - addon compilado.
- **Revisão de segurança:** sem achados críticos, altos ou médios em aberto.
- **Pendências:**
  - teste em jogo com 2 jogadores e os mods reais;
  - seguir, aguardar e nome individual;
  - combate montado, HorsePower e IED;
  - decidir se cavalo morto libera vaga (hoje não libera).
- **Instalação dos mods:** pablo-rodrigues1 está instalando os mods no MO2.

## 2026-12-12 (auditoria / Claude Opus 5.5 + GPT-6.3 Astra)
- **O que foi feito:** auditoria do pacote "AETHERIUS - CAVALOS 01-12", lido como entrega de dev. Não houve integração.
- **Testes (numa cópia):**
  - JS 21/21;
  - C++ `[AetheriusMount]` 3/3.
- **O patch não aplica no servidor atual (v0.52.9):** falha em `PropertyBindingFactory.cpp` e `MpObjectReference.cpp`. Precisa ser portado.
- **Achado crítico:** o alforje é o inventário do próprio NPC. Quando o cavalo morre e renasce, `MpActor::RespawnWithDelay` apaga tudo que não tem `SweetCantDrop`, e os itens guardados somem. O alforje precisa de um armazenamento próprio, ligado ao id da montaria.
- **Achados altos:**
  - outro jogador toma o host depois de 2 s sem movimento, sem checar dono nem reserva;
  - a reserva aceita cavalo distante, e o evento "desci" não confere qual cavalo;
  - não há limite de velocidade por tempo para a montaria;
  - a permissão do alforje (`aetheriusAlforje`) nunca é revogada, e um erro ao ler o dono deixa o cavalo livre;
  - a compra cobra antes de criar o cavalo, e o estorno anuncia sucesso mesmo quando falha;
  - o limite de 3 é burlável com um cavalo morto;
  - o serviço vende mesmo sem o C++.
- **Achados médios:**
  - a trava `Variable10` pode ficar presa;
  - os eventos não têm limite de taxa;
  - "comprar" sem nome cobra 1000.
- **Ainda não entregue em relação ao pedido:**
  - seguir e aguardar;
  - nome individual;
  - combate montado validado no servidor;
  - sela e alforje visíveis via IED;
  - HorsePower com o Pandora.
- **Olhar:** o JS de correção do pacote envia `Variable07 = 1`, mas o código atual já usa `Variable05` e espera o sinal `4243`. Não aplicar esse JS.
- **Decisão:** a integração fica bloqueada até os achados crítico e altos serem corrigidos. Depois vêm nova auditoria e o teste com 2 jogadores.
- **Quem corrige:** pablo-rodrigues1 passou a atuar no sistema em 12/12. O objetivo é corrigir os achados e portar a montaria para a v0.52.9 por uma camada local do `Servidor_Local` (orquestração do Claude, execução do GPT-6.3 Astra). Os mods de cavalo vão ser instalados no MO2 pelo próprio pablo-rodrigues1. Recomenda-se combinar a divisão do trabalho com o kdu e o mercurius17.

## 2026-12-01, noite (kdu / Claude Opus 5.5)
- **Pedido do kdu:** resolver o inventário do cavalo e deixar tudo pronto para o Mercurius.
- **Feito:**
  - **alforje pelo servidor:** em `MpObjectReference.cpp`, a `SkyDeathLootable` também abre o cavalo quando `aetheriusAlforje` = id de quem ativa. O gamemode pede a ativação nativa (`Activate` com defaultProcessingOnly), e a tela de baú da UI faz o resto;
  - **tecla Y:** toque abre o alforje, segurar chama o cavalo. Também `/cavalo alforje` e `/cavalo chamar`;
  - a tecla do Simplest Horses foi desligada (era H, a mesma de saquear).
- **Bug corrigido:** `mp.set(…, 'worldOrCellDesc')` não existe no servidor; agora é `locationalData`. Quebrava o `/cavalo criar` e a compra.
- **Testes:**
  - JS 21/21;
  - addon recompilado;
  - sonda no servidor local: o alforje só abre para o autorizado;
  - o patch aplica limpo na v0.38 pura e na base 13/11.
- **Bloqueios:** a conta do GitHub neste PC não vê o repositório do servidor oficial (só o acervo e os repos de sistemas).

## 2026-12-01, fim da tarde (kdu / Claude Opus 5.5)
- **Mods baixados pelo kdu:** Simplest Horses (54225) e CBPC (21224).
- **Feito:**
  - os mods instalados no perfil de teste e no servidor local, com 5 .esp no load order (boot OK, 437 plugins);
  - CBPC instalado só com a DLL 1.6.1170 e as configs de sistema, sem as de corpo;
  - roteiro de teste para o Mercurius (`COMO-TESTAR.md`, 16 itens).
- **Achado:** a tecla do Simplest Horses abre o inventário do cavalo (`OpenInventory`) só no cliente, e o servidor recusa pôr ou tirar item. O item some na tela e volta ao reconectar.
- **Bloqueios:** nenhum. O teste em jogo fica com o Mercurius.

## 2026-12-01, tarde (kdu / Claude Opus 5.5)
- **Mods baixados pelo kdu e avaliados** (leitura dos .esp):
  - Witcher Horse Expansion: `Witcher Horses 2.0.esp` (ESL) com 62 cavalos novos na raça vanilla, 54 atores e 97 objetos no mundo (santuários), magias "Conjure".
  - HorsePower: DLL SKSE, comportamento do cavalo, patches para o Pandora, 2 .esp ESL, SPID por `ActorTypeHorse`.
  - IED CBPC Horse Gear: precisa do CBPC.
  - Simplest Horses: só o patch de CTD.
- **Feito:**
  - catálogo de 30 cavalos (`montaria/catalogo.js`);
  - `/cavalo lista`, `/cavalo comprar <nome>` (ouro pelo `transaction-service`, estorno se falhar, limite 3) e `/cavalo criar <nome>`.
- **Ambiente de teste:**
  - mods `CAVALOS - ...` no MO2, ligados só no perfil TESTE SERVIDOR LOCAL;
  - os 3 .esp no fim do `aetherius-loadorder.json` do servidor local;
  - backups em `C:\aeth\backup\*.pre-cavalos`.
- **Testes:**
  - JS 16/16;
  - boot do servidor local: os 30 cavalos resolvem, e Pesadelo, Unicórnio Celestial e Zebra são reconhecidos como cavalo.
- **Decisão:** a venda é pelo comando, e não pelos santuários do mod (Papyrus). Os preços são provisórios.
- **Bloqueios:**
  - HorsePower precisa do Pandora pelo MO2 (pessoa);
  - os preços dependem do Mercurius.

## 2026-12-01 (kdu / Claude Opus 5.5)
- **Pedido:** Mercurius (08:15): "arruma os cavalos primeiro". Quer os mods HorsePower, Witcher Horse Expansion, Simplest Horses (+ patch CTD) e IED CBPC Horse Gear; depois os barcos.
- **Causa:** foram encontradas três falhas juntas:
  - o cliente bloqueia a ativação de NPC;
  - o servidor ignora a ativação de NPC vivo;
  - o cavalo é movido pelo hoster, não por quem monta. O pedido normal de host tem uma trava de 2 s.
- **Feito:**
  - C++ `MountHosting` (`IsHorse`, `ForceHoster`) e as propriedades `aetheriusIsHorse`/`aetheriusHoster`;
  - `montaria-service.js` com os trechos de cliente (dono monta, vizinhos põem o boneco na sela);
  - `/cavalo criar [baseId]` para a staff.
- **Descoberta:** a HorseRace do Skyrim.esm não tem a keyword `ActorTypeHorse`, só Animal e Creature. O reconhecimento usa o EditorID da raça.
- **Testes:**
  - C++ 3/3 (13 verificações);
  - JS 11/11;
  - boot do servidor local com o addon novo: cavalo reconhecido, NPC humano não.
- **Achado à parte:** o olhar sincronizado gravava o z em `Variable10`, e `< -999` congela o boneco remoto no SkyMP. Corrigido para `Variable05` (ver o diário do olhar).
- **Entrega:** `missoes/2026-12-01-cavalos` e o zip "AETHERIUS - CAVALOS 01-12" na área de trabalho.
- **Próximo:**
  - testar em jogo com 2 jogadores;
  - baixar os mods de cavalo e avaliar cada um.
- **Bloqueios:** não dá para baixar do Nexus daqui (precisa de login).
