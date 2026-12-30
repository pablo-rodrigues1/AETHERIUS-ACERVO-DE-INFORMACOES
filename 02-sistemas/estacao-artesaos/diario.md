---
titulo: Diário da Estação de Trabalho dos Artesãos
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-30
tags: [diario]
relacionados: [README.md, ../../03-decisoes/ADR-0069-regras-de-design-bancadas-v3.md]
---

# Diário da Estação de Trabalho dos Artesãos

## 2026-12-30 — Bancadas V3 atualizadas e som corrigido na v0.60.0 (Claude Opus 5.6)

- **Bancadas:** Curtidor, Alfaiate, Cozinheiro e Artífice com cenas e peças atualizadas e 107 títulos em português. A torta de carne vai ao forno, e mamute e skeever vão à grelha.
- **Som mudo:** a cena guardava o volume já multiplicado pelo da categoria-pai, que estava em zero, e devolvia zero. O defeito existia também na Forja e no caldeirão.
- **Regra:** ao silenciar o jogo, guardar o volume próprio de cada categoria (`volumeMult`), nunca o resultado de `GetCategoryVolume()`.
- **Pendente:** levar a mesma correção para a fonte da Forja. Uma queda isolada ao abrir a forja, no teste local, segue em observação.
- **Situação:** no servidor oficial. O retorno dos sons foi confirmado no teste local.

## 2026-12-24 — Receita divergente desligava as profissões na v0.55.0 (Claude Opus 5.6)

- **Causa:** a receita "Vampire Lord Armor" foi desligada em `receitas-sem-cobj.json` e ficou ligada em `catalogo-itens/`. A conferência das bancadas V3 encontra a diferença e desliga todas as profissões (`V3_CATALOG_INCOMPLETE`).
- **Correção:** desligada também no catálogo. Aplicada no servidor oficial e publicada na v0.55.0.1.
- **Regra:** ao ligar ou desligar uma receita, mude os dois lugares e teste a partida com `AETHERIUS_ARTIFICER_BENCH=true`. O servidor local de testes agora usa essa opção.

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- B3 publicado conforme o [ADR-0084](../../03-decisoes/ADR-0084-graus-do-ferreiro-na-v0540.md). Aço e prata no Adepto. Aço em placas, Élfico e Falmer no Especialista. Mestre bloqueado. A digitação suspende atalhos globais.
- Próximo passo — Comparar os catálogos e a autorização de fabricação por grau e testar os campos de texto.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-20 — Correções da rodada v0.54.0
- O diretor confirmou os graus do catálogo do Ferreiro. Aço e prata começam no Adepto. Aço em placas e famílias Élficas e Falmer começam no Especialista. O Mestre segue bloqueado.
- O servidor verifica também o registro do equipamento antes de publicar e autorizar a receita. Peças de facção aguardam vínculo aprovado. Ébano e a manopla isolada de Escamado deixam o catálogo efetivo.
- A digitação nas bancadas suspende atalhos globais. O cartão do inventário usa o identificador estável do alimento e os valores de sobrevivência do servidor.
- Correções validadas em cópia local, com aceite em jogo pendente. Ver [decisão da forja](../../03-decisoes/ADR-0084-graus-do-ferreiro-na-v0540.md).

## 2026-12-12 — Publicação no GitHub e entrega fechada

- Pasta de entrega fechada: servidor, patches, seis mods, catálogos, documentação, guia de integração e testes. Os testes passaram, e a montagem isolada subiu com 20 módulos e nenhuma falha.
- As estações agora reagem com animação, efeito e som: fole, cadinho, panela, grelha, alambique, banho de tinta, têmpera e outras.
- Os modelos de comida (Skyrim Food Expansion, versão Replacer) foram incorporados ao mod do Cozinheiro.
- Repositório privado: https://github.com/pablo-rodrigues1/Aetherius_Workstation_System. Os mods estão na pré-release `v3.0.0-local-12-12`.
- O GameplayCore recebeu o executor V3 em `modules/crafting-system`, com a migration 0015, pelo [PR #2](https://github.com/pablo-rodrigues1/AetheriusGameplayCore/pull/2). O merge na `main` foi confirmado em [`c2e0b0b`](https://github.com/pablo-rodrigues1/AetheriusGameplayCore/commit/c2e0b0bbbb5145b9f3626eb9dd40ad025d491ae7). O executor continua desligado no host.
- Permissões de redistribuição confirmadas pelo dev: Nirn Necessities (Everglaid), Xtudo e Skyrim Food Expansion (alaxouche).
- Pendente: o aceite em jogo, a validação da migration 0015 no PostgreSQL e a integração no host.

## 2026-12-12 — Catálogos detalhados publicados

- Os [catálogos detalhados](catalogos/README.md) foram publicados: 33 arquivos com as 4.278 receitas de Artífice, Cozinheiro, Alfaiate, Curtidor e Ferreiro, por grau, mais a lista de [insumos](catalogos/insumos.md). Foram gerados a partir de 20 JSONs das quatro bancadas, 5 do Ferreiro e da tabela de decisões por receita. Os nomes vêm da load order.
- As dez receitas do Ferreiro sem custo aparecem bloqueadas (B1). O catálogo v2 do Artífice foi marcado como obsoleto.
- Correção da entrada anterior: o Tecido de Algodão da Tundra é feito no **Alfaiate**, não no Curtidor. São 3 Algodões da Tundra para 1 tecido, num fluxo de fiar, tecer e dobrar.
- Skooma: a ilegalidade é só de RP. A receita exige Cozinheiro Mestre e alambique, sem trava de legalidade no código.
- Ainda pendente: o aceite conectado em jogo.

## 2026-12-12 — Respostas do dev e uma DLL por profissão

- O dev respondeu às 18 perguntas abertas:
  - a mão queimada sai;
  - ação errada é só recusada;
  - a falha final consome os materiais e mostra a dica;
  - cancelar depois de começar perde os materiais;
  - os tempos mínimos dobram;
  - as receitas de Pedra da Alma entram;
  - sai o contorno dourado das ferramentas.
- **Catálogo:**
  - os mods de acessórios estão dentro do pacote de armas e armaduras e serão remapeados;
  - um tecido novo, feito no Curtidor a partir de Algodão da Tundra, vira o principal insumo das
    receitas com tecido;
  - todas as variantes de skooma entram com receita própria;
  - as receitas travadas precisam ficar ativas.
- **[ADR-0071](../../03-decisoes/ADR-0071-uma-dll-por-profissao.md):** uma DLL por profissão.
- **Em andamento:** regras v5 e Animarium; HUD de passos e salas do Curtidor e do Alfaiate; salas
  do Artífice e do Cozinheiro; levantamento do catálogo. A separação das DLLs vem depois das cenas.

## 2026-12-12 — HUD com passo a passo e salas conforme os desenhos

- **Decisão do dev ([ADR-0070](../../03-decisoes/ADR-0070-hud-passo-a-passo-e-sala-fixa.md)):**
  - o canto superior esquerdo mostra a receita e o passo a passo;
  - falhas não encerram o processo;
  - cada sala segue o desenho do dev, com todos os objetos sempre presentes.

  Isso revisa as regras 2 e 3 do ADR-0069 e substitui a regra "sem hand holding" de 30/11.
- **Desenhos recebidos:** Artífice, Cozinheiro, Curtidor e Ferreiro. O Alfaiate não tem desenho e
  será completado a partir das imagens da profissão.
- **Perguntas abertas ao dev** (18 itens, entre fluxo, cenas e catálogo):
  - o custo de um erro e as falhas terminais do ADR-0060;
  - cancelamento e tempos mínimos;
  - a grelha do Cozinheiro, que não está no desenho;
  - os moldes do Curtidor;
  - as receitas do Animarium, que estão fora do catálogo V3;
  - os plugins ausentes (Nirn Necessities e True Northern Crowns);
  - o substituto do tecido inexistente;
  - as receitas sem família;
  - as variantes de skooma e as rotas da cozinha.
- **Próximo:** respostas do dev e depois refazer as quatro salas conforme os desenhos.

## 2026-12-12 — Regras do jogo no servidor local, realces e pausa

- **Etapas 1 e 2 do plano concluídas no servidor local de testes.** As quatro bancadas sobem com SIM_VERSION 4 e protocolo de rede v2. O resultado só sai depois das etapas mínimas de cada receita: tempo de panela, forno, grelha, fermentação e destilação, cobertura e secagem no curtume, e costura das quatro bordas. Quando o pedido de finalizar chega cedo demais, o servidor o recusa sem punir (`FINISH_REFUSED`). Paridade de 4.912 pontos e 103 testes passaram.
- **Catálogo corrigido:** 2.654 receitas habilitadas, sem receita sem família, na estação errada ou com insumo inexistente. O tecido inexistente `Update.esm|6CE001` foi trocado pela Atadura de Linho vanilla. O levantamento de fontes encontrou origem para 166 dos 168 insumos.
- **Cenas:** realce de borda e marcador de destino no Alfaiate e no Curtidor; luz, limpeza da forja e câmera do Cozinheiro ajustadas. As DLLs isoladas compilam e os testes passam. Também foram geradas vistas gerais de cada bancada para avaliação.
- **Pendências levantadas pelo dev:** a sala do Artífice precisa seguir o desenho obrigatório (`bancada-artifice.md`). Faltam fole, fundição, Animarium, estante com 4 moldes e aparato de costura, e há objetos que não estão no desenho. Também há um conflito a decidir: a regra "sem hand holding" de 30/11 contra o realce da próxima ferramenta da ADR-0069.
- **Próximo:** decisão do dev sobre o conflito, refazer a sala do Artífice, build integrado da DLL, teste em jogo e revisão de segurança.
- **Bloqueios:** a decisão sobre hand holding e os desenhos das outras bancadas dependem do dev.

## 2026-12-11 — Entrega reprovada, duas auditorias e plano de correção

- O dev que testou a entrega V3 de 07/12 reprovou o resultado: peças fora do lugar e fluxos irreconhecíveis. A pasta da entrega não existe mais, então as auditorias partiram do código. O desenvolvimento local mudou para `C:\Code\Aetherius - Projects\Professions_Workstation`.
- A auditoria do GPT-6.2 Astra registrou 0 críticos, 5 altos, 10 médios e 2 baixos. A do GPT-6.3 Astra registrou 0 críticos, 16 altos, 17 médios e 2 baixos. Ela confirmou 15 achados da primeira, elevou 2 e não refutou nenhum.
- Principais causas:
  - as cenas mostram ferramentas de todas as famílias, e os moldes antigos e novos se cruzam;
  - o Curtidor descarta peças ainda em medição;
  - a costura do Alfaiate trava depois de estender o tecido;
  - a cozinha aprova o produto no tick zero, e o Curtidor aprova tiras com um corte de 1 cm;
  - o traçado normal do Curtidor é punido como excesso de ações;
  - os testes visuais montam a cena fora da DLL.
- Duas capturas do dev (Bolsa de Alquimista e Aketon comum) viraram casos de aceite obrigatórios.
- O servidor local compilado dos repositórios oficiais ainda não executa a V3. A integração entra por uma camada local, sem alterar os clones. O servidor de teste antigo deixou de ser usado.
- Regras de design aprovadas no [ADR-0069](../../03-decisoes/ADR-0069-regras-de-design-bancadas-v3.md). O plano tem cinco etapas, com 1, 3 e 4 em paralelo:
  1. base no servidor local;
  2. regras do jogo;
  3. cena e fluxo;
  4. catálogo;
  5. aceite em jogo e revisão de segurança.
- Bloqueio: redistribuição suspensa até zerar os achados altos.

## 2026-12-07 — Entrega autossuficiente e travas

- A revisão de código corrigiu acesso ao readback de vértices, preservação do plano reservado de custos, vetores de posição inválidos, ausência do dono da trava e validação de comandos nativos. O veto por saída cobre CraftItem e o evento COBJ e, no addon recompilado, AddItem e PlaceAtMe; replay, journal e recibo complementam a defesa.
- A revisão independente GPT-6.1 Terra aprovou os caminhos examinados sem exploit confirmado: 94/94 testes Node, 17 replays com 4.924 pontos equivalentes MSVC/WASM e CTest 2/2 e 1/1. Ela não comprova cobertura de mutadores externos, execução nativa ponta a ponta ou durabilidade sob queda. O encerramento posterior registra TESTE reiniciado com o addon novo; faltam testes em dois clientes e recuperação com PostgreSQL.
- A entrega autossuficiente de aproximadamente 635 MB contém três mods, patches e addon, fontes, guia, roteiro e 1.496 hashes. Integração em cópia limpa dos espelhos iniciou quatro bancadas e Animarium 5/5, com testes de servidor, cliente e governador aprovados; nenhuma sessão em jogo foi aberta.
- O mapeamento curado reúne 147 FormKeys, pelo menos 100 unidades de cada e 49.995 recomendadas no total. O seed portátil foi exercitado em dados descartáveis, criou backup e mostrou idempotência; o smoke de 148 insumos mede combinações do catálogo. A revisão cruzada do seed continua pendente no relatório.

## 2026-12-07 — Encerramento: auditoria, XP e pacote final

- A auditoria inicial identificou receitas sem estação ou insumos e 17 componentes cíclicos. Após correções no TESTE, 2.427 receitas habilitadas passaram no adaptador, 2.417 foram resolvidas e dez coroas foram omitidas por plugin opcional; não restaram ciclos no grafo nem issues no smoke. Corrigidos custos e conversões, roteamento de ferramentas, coleta, pool de gemas perfeitas e 12 receitas de fundição. Margens foram ajustadas nominalmente; obtenção e preços reais ainda exigem teste.
- O perfil calibrado de XP projeta 59,28–62,58 dias até Mestre nas dez profissões em atividade máxima sustentada com suprimento e sucesso contínuos. A revisão independente GPT-6.1 Terra aprovou com ressalva documental: o README local do Cozinheiro tinha custos e estado do plugin antigos. O teste com resolver passou; patches do oficial foram checados em cópia, sem implantação. O perfil de XP exige primeiro coleta/fundição e catálogos corrigidos; rebuild pode restaurar o baseline.
- As 35 bebidas aprovadas incluem Leite (2 trigos) e Água (1 carvão, registro ESL); não consomem jarra ou garrafa. O pacote final de 223 arquivos e o ESL estão instalados e ativos no perfil local, mas esta versão não foi aceita em jogo. Próximo passo: testar as quatro bancadas, Alt+Tab/Frame Generation, veto, materiais, bebidas, consumo e card. O TESTE foi conferido em execução com as quatro bancadas prontas e o arquivo de conexão instalado conferido por hash. A cópia local do mod visual está na pasta de entrega, com 453 arquivos conferidos por SHA-256. O resultado visual será validado no jogo após ativar o mod e seu plugin por último.

## 2026-12-07 — Pacote com bebidas e catálogo auditado

- O pacote Release reuniu 222 arquivos conferidos por SHA-256. Os dois manifestos de segurança do TESTE receberam o hash da DLL reconstruída. O plugin de profissões permanece em mod separado e a Água foi resolvida pelo servidor na receita da bancada.
- O boot isolado registrou prontidão das quatro profissões, zero ocorrências no catálogo e quatro avisos de plugins opcionais. Os dois inventários sintéticos receberam o seed das bebidas e foram conferidos para os 148 insumos do catálogo atual.
- Passaram 17 replays legados, 101 testes Node incluindo catálogo e XP por grau, testes nativos e veto das quatro bancadas. O TESTE segue parado. A instalação e o aceite em jogo seguem pendentes.

## 2026-12-07 — Pacote com baldes vanilla e registros de ferro

- A DLL Release inclui o fogareiro atualizado e o especular ambiente compartilhado. O registro da cozinha referencia Iron01, e o Alfaiate usa baldes vanilla e a malha de água do Curtidor.
- A montagem limpa conferiu 228 arquivos por SHA-256 e excluiu os dois DDS de latão, bath.nif e pigment.nif. Os dois manifestos de segurança receberam o novo hash da DLL enquanto o TESTE seguiu ativo.
- Passaram os 17 replays legados, 61 testes Node, testes nativos e smoke de veto das quatro profissões. A instalação e o aceite em jogo seguem pendentes.

## 2026-12-07 — Baldes de tingimento e enxágue do Alfaiate

- As duas tinas de cobre deram lugar ao balde de madeira vanilla. A água usa a malha compartilhada com o Curtidor e os DDS do Skyrim. O corante aplicado dá um tom leve só ao banho, enquanto a água de enxágue permanece neutra. O sim e os replays mantêm as mesmas regras.
- O README do Alfaiate mostra as capturas D3D11 com água limpa e banho vermelho. A entrega muda a DLL e retira o antigo `bath.nif` do Data do Alfaiate. O pacote único deve manter o asset de água do Curtidor.

## 2026-12-07 — Pacote final dos ajustes visuais

- Pacote Release reconstruído com 231 arquivos conferidos por SHA-256. A montagem inclui os quatro NIFs, seis DDS e duas licenças da cozinha, o carretel do Alfaiate e a água do barril do Curtidor. O antigo pigment.nif saiu do pacote.
- O TESTE seguiu em execução com o mesmo processo. A montagem atualizou os dois manifestos de segurança e reutilizou o cliente e a UI Bridge já compilados. O WASM local reconstruído coincide com as duas cópias do servidor.
- Passaram os 17 replays legados, os 61 testes Node, o CTest da DLL e da bridge, e o smoke isolado com veto nas quatro profissões. Instalação e aceite em jogo seguem pendentes.

## 2026-12-07 — Materiais originais no Alfaiate

- A auditoria retirou os multiplicadores artificiais e as substituições de materiais por shape. A roca de Grand Solitude mantém a madeira original. O corte e a passadoria adotam as folhas de linho do Skyrim, e os corantes aparecem como ingredientes do jogo em nove tigelas Dwemer. A interface identifica o ingrediente por cor durante o arrasto e no banho.
- A DLL Release e o CTest passaram. A suíte integrada passou 37/37, e os 17 replays legados preservaram os hashes e 4.924 pontos de estado e eventos. A validação via D3D11 WARP verificou DDS, apoios e bounds das 107 shapes. O pacote único precisa ser remontado com a DLL atual e sem o NIF de pigmento aposentado.

## 2026-12-07 — Cesto de costura vanilla no Alfaiate

- A referência do dev apontou o kit estampado com rótulos. A revisão substituiu o kit por cesta de vime vanilla com linho e peças metálicas do jogo, substituiu os rolos dos cestos por clutter vanilla e adotou os manequins de Hearthfire. O carretel simples usa madeira e linho do jogo, sem rótulo.
- O corte, a tinturaria e o acabamento mantêm os gestos e a autoridade do replay. A roca e o tecido estendido mantêm as malhas de mod com materiais de madeira e linho já verificados. Os cestos, as tinas e a paleta dos corantes foram conferidos nas capturas.
- DLL Release, CTest 1/1 e a suíte do Alfaiate passaram. Os 17 replays legados preservaram os hashes. O README do Alfaiate reúne as capturas D3D11 e os detalhes de origem. O pacote único precisa incluir o novo NIF do carretel.

## 2026-12-06 — Pacote único das quatro profissões

- O pacote Release local reúne DLL compartilhada, UI Bridge, cliente JS, assets, créditos e licenças. O arquivo SHA256 lista 225 artefatos e os manifestos de segurança nas duas árvores do TESTE incluem os hashes das DLLs. O relatório local está em ESTACAO_DE_TRABALHO_ARTESAOS/TESTE/PACOTE_4_PROFISSOES.md.
- O patch de convivência preserva o veto do Artífice desde a criação do mundo. Antes do ajuste, a lista ficava vazia até a conexão da bancada. O smoke isolado cobriu o veto em todas as saídas de receitas mapeadas das quatro profissões e a delegação de saídas externas ao catálogo.
- Passaram 61 testes Node, os testes nativos e os 17 replays de referência do Artífice, com 4.924 pontos iguais em MSVC e WASM. O smoke de V2 confirmou o Artífice legado. O servidor TESTE ficou parado e o pacote aguarda instalação e aceite em jogo.

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-07 — Materiais do Curtidor

- O saco do Curtidor agora usa o MiscSackLarge vanilla com abertura recortada, e os dois materiais usam os modelos oficiais de Leather01 e LeatherStrips. A água do balde usa a geometria vanilla de LargeRainBarrelWater com material compatível e duas DDS do Skyrim. Os tints da cena foram removidos.
- O Release, os replays do Curtidor e do Artífice e as capturas D3D11 foram verificados. O novo NIF da água entra em assets-v3/tanner/Data no pacote local.

## 2026-12-07 — Conjunto compacto do Curtidor

- A revisão dos enquadramentos colocou a bigorna no vão entre a forja e a mesa. O fole vanilla e a escala foram preservados, o carvão ficou à frente e as câmeras foram reenquadradas. Os bounds de repouso passaram no perfil de referência. O Release, os testes Node e os 17 replays legados passaram. A validação em jogo fica com o pacote integrado.

## 2026-12-07 — Cestos abertos e composição do Alfaiate

- A tinturaria e a costura usam cestas abertas do Skyrim. Tecido, carretel e retalho são objetos visíveis e separados. O jogador retira o tecido do cesto e o estende no tampo ou mergulha na tina conforme a estação. Carretel e retalho usam as operações já existentes de arremate e reforço, sem mudar a reserva de insumos do servidor.
- As câmeras foram aproximadas das ferramentas e usam ângulos mais inclinados. A luz principal de fiação ilumina a roca e o tear, e o cesto de acabamento fica junto do ferro e do manequim no enquadramento. A captura D3D11 e a DLL leem o mesmo preset de câmera e luz.
- A checagem geométrica amostra o fundo das cestas sob cada insumo e verifica interseções e DDS. CTest 1/1, Node 37/37 e os 17 replays do Artífice passaram. As novas capturas e a análise estão no README local do Alfaiate. A integração no pacote e o aceite no Skyrim ficam com a orquestração.

## 2026-12-07 — Layout do Curtidor

- Ajuste visual solicitado pelo dev. A forja vanilla com fole usa a mesma escala do Artífice, o mini curtume subiu ao tampo, a estante aproximou 23 unidades e o baú aberto agora encara o jogador. Couro e tiras podem ser arrastados da bolsa aberta para a mesa e devolvidos.
- A composição recebeu novos enquadramentos e luz de preenchimento. Build Release, testes e 17 replays legados passaram. As capturas D3D11 e a lista de decisões estão em ESTACAO_DE_TRABALHO_ARTESAOS/curtidor/README.md. O teste dentro do Skyrim fica para o pacote integrado.

## 2026-12-07 — Materiais do ateliê do Alfaiate

- A revisão visual substituiu a madeira alaranjada da roca pelo par de DDS dos tampos SMIM vencido por Weathered Furniture. O tear e os utensílios de madeira usam o mesmo par. O kit de costura de Divine Elegance e o carretel com linha do Ghostshelf Keep substituíram os modelos próprios.
- O corte e a passadoria receberam malha com dobras do Ghostshelf Keep e DDS de linho vencidos por Skyland AIO. A bancada de tingimento usa um tecido dobrado nativo do Ghostshelf Keep. Os caminhos foram verificados em leitura pelo houseCARL no perfil AETHERIUS - ARTIFICE LOCAL.
- A DLL, o CTest e os 37 testes Node passaram. Os 17 replays do Artífice preservaram os hashes. As capturas do renderer passaram na checagem de apoio, interseções e DDS e estão vinculadas no README do Alfaiate.

## 2026-12-07 — Conclusão compartilhada do Alfaiate

- A correção da revisão Terra integra o Alfaiate ao passe de apresentação e ao card do Artífice pelo registro V3. O sucesso mostra a peça giratória com iluminação e profundidade próprias sobre a oficina desfocada e atenuada. O card recebe a qualidade ou a dica decidida pelo servidor. O modelo de linho é o fallback visual.
- Validação offline: DLL Release, CTest 1/1, suíte conjunta Node 37/37 e 17 replays do Artífice byte-idênticos. Foram inspecionadas capturas D3D11 da túnica, do capuz, do linho como fallback e da falha. Evidências no README local do Alfaiate e em artifice/referencias/alfaiate_07-12/. A validação no Skyrim fica para o pacote conjunto.

## 2026-12-07 — Conclusão compartilhada do Curtidor

- A revisão independente encontrou a peça girando acima da mesa. O Curtidor e o Artífice passaram a usar o mesmo card e o mesmo passe de apresentação do produto, com fundo desfocado e escurecido, iluminação dedicada e profundidade própria. O contrato também foi liberado para Alfaiate e Cozinheiro.
- Build Release da DLL e do capturador, três testes CTest, seis testes Node e 17 replays legados passaram. A imagem D3D11 do couro e do card ficou em ESTACAO_DE_TRABALHO_ARTESAOS/artifice/referencias/curtidor_07-12/render_resultado.png. A validação no Skyrim segue para o pacote integrado.

## 2026-12-06 — Materiais da cozinha 3D

- O forno usa Hearthfires com o override Embers XD. A bandeja e o prato vêm do clutter de Skyrim. O alambique usa o NIF e os DDS vencedores do Grand Solitude. O fogareiro usa o fogo do Embers XD com suporte e caldeirão do Skyrim.
- Tábua, rolo, espátula, concha e válvulas reaproveitam os meshes dos mods de referência com DDS já existentes no VFS. O staging gera NIFs e preserva as licenças dos mods. O capturador valida as texturas e a montagem do caldeirão.
- A revisão mantém as receitas e os replays. Release, CTest, 56 testes Node e 17 replays legados MSVC/WASM passaram. O procedimento e as seis capturas D3D11 estão no relatório local do Cozinheiro. O pacote aguarda integração e aceite em jogo.

## 2026-12-06 — Bebidas do Cozinheiro no TESTE

- Cinco propostas com insumo e estação confirmados: Hidromel Nórdico, Hidromel Honningbrew, Cerveja Ale e Vinho Alto no fermentador, e Vinho Tinto Especiado no fermentador e refinador. As entradas mantêm os FormIDs e graus do catálogo. A estação física de entrada continua sendo CraftingCookpot. Skooma fica fora da seleção.
- O Cozinheiro passou a usar a conclusão compartilhada com fundo escurecido, pedestal, produto giratório e card. A captura D3D11 mostra o Vinho Tinto Especiado com o mesh vencedor do USSEP. A mudança atende ao achado da revisão independente.
- Validado offline: cinco replays das novas receitas em MSVC/WASM, 56 testes Node, Release e CTest. O ambiente de TESTE recebeu os dados de configuração, sem instalação no MO2 nem reinício do servidor. Validação em Skyrim conectado pendente.

## 2026-12-06 — Cozinheiro e convivência das bancadas

- Núcleo V3, avaliador e renderer passam a selecionar a profissão na mesma DLL e no mesmo servidor. O replay do Artífice conserva o envelope e o hash. O Cozinheiro usa operações e eventos de 1000 a 1099.
- Panela, forno, grelha e preparo simples cobrem as 109 receitas do canário auditado. Fermentador e refinador têm gabaritos verificados. As bebidas sem estação ou insumos, incluindo skooma, continuam indisponíveis conforme ADR-0039.
- Os erros de processo reduzem a qualidade. Queimar a mão ou finalizar um produto diferente causa falha terminal. Medidores e avisos permanecem visíveis durante o trabalho. O passo a passo fica habilitado no INI de TESTE.
- Validação offline: 17 replays do Artífice com 4.924 pontos idênticos, seis gabaritos do Cozinheiro em MSVC/WASM, CTest da DLL, 29 testes Node incluindo o veto offline e cinco capturas D3D11 com bounds aprovados. Revisão cruzada, integração do menu/veto no pacote e aceite em jogo ficam para a validação conjunta. Design e reprodução em `ESTACAO_DE_TRABALHO_ARTESAOS/cook/README.md`.

## 2026-12-06 — Curtidor

- Implementação local no V3. A bancada usa o slot de cena compartilhado, a faixa 1200–1299 e o replay autoritativo. O envelope PRF1 inclui a física compartilhada apenas para drivers que a usam. A forja lê o carvão reservado pelo servidor. O catálogo tem 647 entradas habilitadas com materiais mapeadas; 12 escudos continuam sem insumos definidos.
- Validação offline: Release da DLL única sem warnings, 17 replays do Artífice com hash idêntico, seis gabaritos e nove replays do Curtidor em MSVC e WASM, 28 testes Node e cinco capturas D3D11 com bounds aprovados. Faltam revisão cruzada, pacote e aceite em jogo. README local em ESTACAO_DE_TRABALHO_ARTESAOS/curtidor/README.md.


- Início da bancada 3D do Curtidor na mesma DLL e no mesmo replay v3 do Artífice. O catálogo TESTE usa a profissão `tanner`. Os fluxos cobrem curtume, corte e costura, forja de peças e montagem. A seleção nativa continua regida pelo catálogo e o servidor decide pela reprodução das ações.

## 2026-12-06 — Alfaiate

- Início da bancada 3D do Alfaiate sobre o sim e a DLL v3 do Artífice. A frente cobre fiação e tecelagem, tingimento, corte e costura e acabamento. A infraestrutura de convivência tem implementação compartilhada com Cozinheiro e Curtidor.

- Implementação local concluída. A bancada do Alfaiate compartilha a DLL e o sim V3 com o Artífice e reserva ações 1100–1119. O ateliê tem quatro estações, medidores permanentes, avisos de processo e decisão por replay no servidor.
- O catálogo por grau forneceu 819 entradas elegíveis. Couro segue corte e acabamento. Fibra acrescenta fiação/tecelagem e tecido com cor explícita acrescenta tingimento. Corantes da cena preservam os insumos aprovados pelo catálogo.
- Release e CTest passaram, bem como os 10 replays MSVC/WASM do Alfaiate, quatro decisões do avaliador, o registro de receitas e o veto nativo em cópia do hook do TESTE. Os 17 replays do Artífice conservaram seus hashes. O pacote único, a revisão cruzada e o aceite no Skyrim ficam com a orquestração. Evidências em `ESTACAO_DE_TRABALHO_ARTESAOS/alfaiate/README.md` e `artifice/referencias/alfaiate_07-12/`.

## 2026-12-07 — Bebidas e entrega visual

- O README local do Cozinheiro registra 35 saídas em TESTE: cinco anteriores, 28 propostas aprovadas, Jarra de Leite e Água. O diagnóstico anterior de vasilhames foi superado: Leite usa 2 trigos e Água usa 1 carvão, ambos com recipiente incluso; Água usa o registro AETHERIUS - PROFISSOES.esp|000800. Energizing Drink fica desabilitada; o próximo boot conectado precisa ser testado.
- A entrega prevê Update Visual - Comidas e JK Understone Keep, independente do ESL de profissões, com ESP e BSA. A instrução é colocá-lo por último; o checklist ainda pede cópia completa e teste em jogo, além de verificar permissões de distribuição pública.

## 2026-12-05 — Rebase, versões e foco

- No teste da v6, duas tentativas passaram pela rota nativa e foram recusadas no servidor; não há evidência de entrega. A correção suspende entrada sem foco, recupera o relógio, protege saídas por veto e reenvia inventário. Alt+Tab e composição do Community Shaders/Frame Generation exigem reteste real; desenhar no buffer de cena é causa compatível com o ghosting observado.
- O dev decidiu falha terminal por mão queimada ou produto errado; desvios restantes afetam qualidade e avisos. Cancelamento após compromisso mantém política própria de débito. Medidores com faixa ideal são permanentes e o passo a passo é de teste.
- O resfriamento foi reduzido à metade no ar e na bigorna, passando a SIM_VERSION 2; relatados 159 testes por plataforma, 18 replays, 17 testes do avaliador e 41 do servidor. A troca exige cliente e servidor compatíveis.
- Estudo do AetheriusForja e decisão posterior de rebase: GPL-3.0, fonte e créditos; render, cena, áudio e input são herdados, mantendo replay autoritativo. SPEC 25 define SIM_VERSION 3 e rollback conjunto. Revisões locais registram achados e correções; convivência em jogo segue pendente.

## 2026-12-04 — Cena e abertura

- O dev abriu a bancada em jogo. A cena 6BC foi retrabalhada com oficina opaca, DDS, seis estações e efeitos mínimos; Release, CTest 8/8, paridade de 18 logs e pacote com 90 hashes conferidos foram registrados. A revisão Neon e o teste integrado permaneciam necessários.

## 2026-12-03 — Ambiente local e identidade

- Teste isolado encontrou conflito de ABI entre CEF do Skyrim Platform e Meridian; cópia local da UI sem Meridian permitiu boot. A análise identificou login local sem vínculo de identidade oficial, bloqueando snapshots de Ofícios e Classes antes da seleção da bancada. O F7 tinha bloqueio de sessão separado. Não se atribuiu a falha visual do RaceMenu a causa sem evidência.
- Builds e suítes foram verificados em ambiente isolado; a sessão autenticada e o aceite da bancada ficaram pendentes à época.

## 2026-12-02 — Fases 4, 5 e 6

- SPEC 22 e 23 entregaram servidor e ponte TypeScript; correções de integração passaram por revisão final Neon sem achados. Foram relatados 37 testes de servidor, 13 de cliente, 17 de avaliador e nove patches Northstar. A adaptação ao oficial com gate SkyGuilds fail-closed foi revisada; o dev confirmou as cinco receitas do Animarium.
- SPEC 24 e fases 6A–6E produziram DLL, cena, transporte e arrastar e soltar. Revisões Neon registraram achados corrigidos; pacote 6BC e suítes passaram offline. Gestos e integração em jogo seguiram pendentes. Em GAP longo/CLOCK_LAG decidiu-se manter a cobrança e avisar conexão instável.

## 2026-12-01 — Simulação e avaliador

- Design e contrato foram revisados; modelos 3D v2.1 e partes vanilla tiveram correções registradas. SIM_VERSION 1 foi congelada com 159 testes MSVC/WASM e 18 replays idênticos. Avaliador da fase 3 foi corrigido e congelado com 17 testes e 11 gabaritos. A revisão independente da fase 3 usou outra instância Neon mediante autorização expressa do dev.
- Foram preparados contratos da bridge e catálogos por grau; propostas dos graus superiores ainda exigiam avaliação do dev.

## 2026-11-30 (pablo-rodrigues1 / Claude Opus 5.5 orquestrador, Gemini 4 Neon)
- **Feito:**
  - Início do sistema. Orquestração: Opus 5.5 Low; Gemini 4 Neon executa e revisa; Opus 5.5 Low assume entregas insuficientes; Haiku 5.5 High faz consultas houseCARL para os Gemini.
  - Estudo dos mods Hearthbrew (`d38dd02`) e Hearthcooking (`dc106fa`) e do sistema de profissões oficial; revisão cruzada aprovou os estudos sem achados.
  - Bancada do Artífice definida (layout, objetos, regras sem hand holding, fluxos por tipo de item, Animarium com 5 válvulas). Ver [bancada-artifice.md](bancada-artifice.md).
  - Catálogo do Artífice v2: **Novato fechado**, **Aprendiz quase fechado**. Ver [catalogo-artifice.md](catalogo-artifice.md).
  - Nirn Necessities - SMP Accessories (Nexus 112481, com permissão do autor) e Faster HDT-SMP entram na entrega.
  - Mantos e golas do Armor and Weapons Pack saem do Artífice para o **Alfaiate**.
- **Próximo:** fechar o Aprendiz (máscaras do Nirn, âmbar); catálogos Adepto, Especialista e Mestre; design detalhado e contrato cliente↔servidor.
- **Bloqueios:** nenhum.
- **Decisões:** [ADR-0044](../../03-decisoes/ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md), [ADR-0045](../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md).
