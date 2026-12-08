---
titulo: Critérios de implementação do Sistema de Guerras
tipo: sistema
status: ativo
responsaveis: ["Mercurius (Hermaeus Mora), autoria do regulamento"]
atualizado: 2026-12-07
tags: [guerras, integracao, estados, testes, auditoria]
relacionados: [README.md, funcionamento.md, ../../03-decisoes/ADR-0003-codigo-prevalece-sobre-planilhas-de-design.md]
---

# Critérios de implementação do Sistema de Guerras

## Resumo

Esta página deriva invariantes, transições e cenários de aceite do [regulamento](funcionamento.md). O modelo de dados e as recomendações de integração são propostas para um desenvolvimento futuro. As decisões em aberto no fim da página exigem confirmação antes de virarem regras automáticas.

## Dados necessários

| Registro | Dados mínimos e finalidade |
|---|---|
| Guerra | ID estável, versão do regulamento, tipo (entre Lordes ou Reinos), lados, atores principais, causa de RP, objetivos, horário da declaração, alianças registradas, pontuação de abertura, encerramento, motivo, resultado, termos e trégua. |
| Ponto de Interesse | ID do local, categoria e valor, sede ou outra função, titularidade inicial, vínculo político inicial, estado territorial na guerra, titular consolidado quando aplicável e se o ciclo de dois turnos foi resolvido. |
| Ação | ID próprio da ação compartilhada pelos lados, guerra, tipo, alvo/objetivo, horário de início/fim, resultado e referências de gravação por lado presente. |
| Força e pelotões da ação | Por ação e lado, registrar comandante, contingente e pelotões. Por pelotão, registrar Casa, sede que fundamenta a quota, origem efetiva, partida, deslocamento, participantes e se atuou como reforço. Isso permite origens diferentes na mesma batalha. |
| Habilitação na guerra | Por guerra, Casa, personagem e tipo de vínculo, registrar lado, vínculo e evidência. Para Guarda, data de início do vínculo. Para Companion, filiação, contrato, histórico de lado e inclusão na lista entregue à administração. É nesta dimensão que se verifica o limite de membros e Companions da Casa. |
| Participação na ação | Por ação e personagem, registrar lado, pelotão, Casa, habilitação usada, Hold representada e capa esperada. Uma pessoa com mais de um vínculo ocupa uma vaga no lado da ação. |
| Tomada e Retomada | Ponto, ID da ação inicial e do segundo turno quando houver, lado derrotado na Tomada, vencedor, hora do registro da Tomada, primeiro horário elegível, prazo máximo, início válido e resultado confirmado. |
| Morte na ação | Chave do personagem e da ação; conservar a marca de impedimento ao voltar de respawn ou reconexão, sem bloquear ações posteriores independentes. |
| Decisão e evidência | Ator ou autoridade que registrou, horário, ação/ponto, fundamento, referência de evidência e histórico de validações/correções. Os vídeos e listas com dados de jogadores ficam no fluxo de acesso da Staff. |
| Paz e anexação | Estado final e pontos de cada lado, pontos ainda pendentes, consequências negociadas, titularidade reconhecida e eventual ato de anexação. Separar conquista militar, acordo diplomático e alteração territorial efetiva. |

## Relógio e ciclo territorial

Use um relógio de referência no servidor. A faixa militar é avaliada no horário de Brasília; os prazos corridos devem ser preservados na persistência e em reinícios. Para um sistema futuro, é recomendável persistir instantes em UTC e apresentar datas no fuso `America/Sao_Paulo`.

| Marco | Referência e efeito |
|---|---|
| Início da guerra | Declaração inequívoca. Marca a data de referência do vínculo prévio dos Guardas. |
| Duração | Limite de 14 dias corridos a partir da declaração, sujeito a encerramento antecipado. |
| Horário militar | Ações militares proibidas entre 00:00 e 06:00, Brasília, inclusive deslocamentos operacionais e segundo turno. |
| Janela da Retomada | Mínimo de 1 hora e até 18 horas depois do **registro** da Tomada. Pela contagem direta dos itens 35–37, a madrugada restringe o início da ação e a janela continua ancorada ao registro. O PDF não prevê ajuste do relógio pela madrugada. Confirme a leitura e o marco preciso do início antes de automatizar. |
| Decurso de 18 horas | Consolidar a favor do vencedor da Tomada apenas quando inexiste início válido de Retomada. A Retomada iniciada dentro da janela impede resolução por mero decurso. |
| Trégua | Pelo menos 7 dias corridos a partir do encerramento entre os mesmos atores principais. Aproximadamente 14 dias é recomendação. |

| Evento | Pré-condição da regra | Resultado |
|---|---|---|
| Registrar declaração | Causa de RP, intenção inequívoca e trégua mínima respeitada | Ativar guerra e registrar pontos iniciais CONQUISTADO por titular. |
| Confirmar Tomada | Guerra ativa, ponto CONQUISTADO por titular adversário e disponível para o primeiro turno, Batalha de Tomada válida e vitória do atacante | Registrar a TOMADA imediatamente e marcar AINDA NÃO CONQUISTADO. Uma Tomada pendente ou um ciclo consolidado impede nova Tomada do ponto. |
| Iniciar Retomada | Guerra ativa, AINDA NÃO CONQUISTADO, lado derrotado na Tomada, janela válida, horário militar permitido e nenhuma Retomada válida iniciada naquele ciclo | Registrar um único segundo turno. O ponto continua pendente até o resultado. |
| Confirmar resultado da Retomada | Guerra ativa, ponto pendente e resultado de segundo turno iniciado validamente | Fixar CONQUISTADO para o vencedor, que pode ser o antigo titular ou o vencedor da Tomada. Consolidar ciclo e pontuação. |
| Verificar fim das 18 horas | Guerra ativa, prazo decorrido, ciclo pendente e nenhum início válido | Consolidar em favor do vencedor da Tomada e registrar o decurso. |
| Encerrar guerra | Vitória Total, rendição, acordo ou limite regulamentar | Registrar fim com estados e pontuação finais. AINDA NÃO CONQUISTADO precisa de situação e encaminhamento diplomático expressos e fica inelegível para anexação. |

O estado CONQUISTADO atribuído ao titular na abertura permite origem ofensiva. O indicador de ciclo resolvido evita a terceira batalha e distingue esse caso do território registrado na abertura. Ao verificar Vitória Total, considere a conquista da Capital adversária no conflito, pois a inicialização com a própria Capital CONQUISTADO ainda não é um resultado de batalha.

Para preservar resultados em caso de falha, recomenda-se persistir transição, atribuição de pontos e trilha de evidências em operação atômica. Faça início da Retomada, decurso e resultado compartilharem o controle de concorrência do ponto. Fechamento, leitura da pontuação final e pré-requisitos da Capital precisam observar uma versão consistente da guerra e dos pontos relevantes. Um evento comum recebido após o fechamento não pode alterar o resultado final. A rotina de prazos deve tolerar repetição, conferir horário e início válido, e atribuir os pontos uma única vez.

Cada restrição de lotação precisa ser revalidada junto com a gravação que consome a vaga. Controle o teto de participantes por ação e lado, a quota por ação e sede, e os vínculos por guerra e Casa onde são contados. O ingresso de aliados deve conferir a composição dos dois lados na mesma operação. A declaração e a verificação de trégua precisam compartilhar uma chave para os atores principais, cuja identificação permanece em aberto. Esses controles também valem para ações sem alvo territorial quando se aplicam às suas vagas e participantes.

## Validação de uma ação

1. Verificar Estado de Guerra, janela militar e tipo de ação. Em conflito territorial, verificar o ponto, a proteção da Capital e a etapa do ciclo. Em ação sem objetivo territorial, registrar o resultado independente da pontuação.
2. Verificar filiação e registro. Contar pessoas distintas, inclusive quem tiver mais de um vínculo e quem for admitido como reforço. Validar Guarda pelo vínculo anterior à declaração e Companion pelo contrato, pela filiação e pelas vagas. Registrar a Casa e o lado usados naquela ação.
3. Verificar sede habilitante e origem. Vincular cada pelotão à sede que fundamenta sua quota e valida a partida física da primeira mobilização. Contar até um pelotão de 20 por sede e por ação. Uma origem avançada posterior usa apenas uma quota previamente validada e permanece condicionada a CONQUISTADO. O lado completo usa até 40 vagas por ação.
4. Validar marcha, evidências, capas e regularidade do deslocamento. Ações que convergem artificialmente para o mesmo objetivo compartilham uma identidade para contagem e morte. A presença de um opositor conectado não é pré-condição; a gravação exigida depende dos lados presentes.
5. Usar o resultado confirmado e as evidências para mudar o estado territorial. Proporcionalidade, intenção, metagame, memória, convergência artificial, inspeções e capacidade de assegurar o ponto ao final exigem avaliação contextual.

## Base de código consultada

Espelhos locais em `C:\Code\Aetherius - OFICIAL\ATUALIZADO\aetherius-server-main` e `C:\Code\Aetherius - OFICIAL\ATUALIZADO\aetherius-client-main`, consultados em 07/12/2026. São cópias sem metadados Git. O pacote `server/gamemode/sky-houses/package.json` identifica o módulo como `sky-houses` 0.1.0. O SHA-256 de `server/gamemode/sky-houses/src/political-map.js` é `b6a4d97f36650e58479412e30374f15e6d3f917176a89813c74836672f8f764d`.

| Ponto existente | O que a cópia faz | Pergunta de integração com o regulamento |
|---|---|---|
| `war-declare` em `server/gamemode/sky-houses/src/runtime.js:82` e `political-map.js:109–121`. Botão em `client/ui-core/modules/house/house-render.js:152`. | Somente líder da Casa Maior reconhecida para a Hold pode declarar nesse fluxo. O registro contém `id`, `attacker`, `targets` e `zone`, com anúncio e auditoria. | Como aceitar as declarações de Lordes e as demais formas de declaração do RP, registrar motivo e objetivos e associar aliados, prazos e ações ao registro existente? |
| `warZone`, `snapshot` e `packet` em `political-map.js:41–45,124–142`. | A zona cartográfica reúne Holds em caminhos mínimos de adjacência entre atacante e alvos. O servidor publica `aetheriusPoliticalMap` com revisões, domínio, guerras e zona agregada. | Como relacionar a camada cartográfica atual à Zona Vermelha aprovada e aos Pontos de Interesse de cada guerra? |
| `staffAction` em `political-map.js:79–106`. Operações em `client/admin-panel/app.js:611–627`. | Quem tem permissão administrativa pode encerrar uma guerra ativa ou anexar/liberar Holds com motivo auditado. O ramo de anexação altera o domínio por Hold sem consultar conquista de Capital ou Retomada. | Como registrar resultado e termos de guerra e vincular anexações decorrentes do conflito às evidências exigidas pelos itens 50–51 e 58–61? |

Esses trechos mostram o comportamento da cópia consultada. Para qualquer integração, reconfirme a versão de destino e trate a conciliação com o manual segundo o [ADR-0003](../../03-decisoes/ADR-0003-codigo-prevalece-sobre-planilhas-de-design.md).

## Integrações e limites

| Área | Evidência observada e ponto de integração |
|---|---|
| Casas, Governos e Guardas | A [revisão R41 privada](../expansao-dos-paineis/regras-e-integracao-r41.md) documenta cadastro de **20 membros** e **60 Guardas**, Casa Menor sem Guarda e jurisdição urbana própria. Já o regulamento de guerra admite até **40 vínculos de membros + Companions** e não fixa número de vínculos de Guarda. Preserve os controles de cada contexto, verifique a base oficial e decida expressamente como conciliá-los. O teto de 40 combatentes por lado independe dessa decisão. |
| Território | Os IDs de Casas, locais e Holds devem ser estáveis. Nome cosmético, mapa, lealdade e localização física são conceitos distintos na R41 e no [ADR-0057](../../03-decisoes/ADR-0057-jurisdicao-e-estandartes-r41.md). O registro de aquisição política pela guerra requer confirmação dos sistemas responsáveis antes de alterar jurisdição, cadastros ou impostos. |
| Companions e Banco Central | A [documentação de Guildas](../guildas/README.md) descreve filiação, cargos e sedes. Confirme o regulamento e o registro oficial dos contratos perante o Banco Central, incluindo validade, penalidades e acesso à evidência. Os painéis bancários de Casas, por si só, não comprovaram esse fluxo. |
| Mapa, capas e estandartes | A camada Guerra do [Northstar](../northstar/README.md) e a zona local de mastro na R41 documentam capacidades distintas. O perímetro operacional da Zona Vermelha e o catálogo de capas por Hold exigem confirmação. A exibição do mapa deve consumir a situação validada no servidor. |
| Morte e fiscalização | Verifique integração com o evento de morte/respawn e com [Painel administrativo](../painel-adm/README.md) quando houver projeto de automação. Os vínculos, gravações, resultado e eventuais correções precisam de trilha de evidência, inclusive quando houver desconexão. |
| Performance e rede | Como proposta de integração, publique ao cliente apenas o estado de apresentação necessário, atualize-o quando houver mudanças e mantenha histórico e evidência sob acesso da Staff. Resolva prazos no servidor; evite recalcular o território em cada atualização de posição do jogador. |

## Cenários de aceite derivados do regulamento

| Cenário | Resultado esperado |
|---|---|
| 2 Reinos × 1, 3 × 2 e 3 × 1 após ingresso | Os dois primeiros arranjos respeitam a diferença de um Reino; 3 × 1 é irregular. |
| 20 jogadores de uma sede com 20 de outra sede válida como reforço | 40 no lado, dentro do teto. O 41º excede o teto. 21 apoiados por uma única sede excedem a quota. A Metrópole sem sede não fundamenta um pelotão adicional. |
| 39 membros de Casa e 2 Companions vinculados | A soma de 41 excede as vagas da Casa mesmo que só 20 pretendam agir. |
| Guarda vinculado antes e Guarda nomeado após a declaração | O primeiro pode ser elegível mediante comprovação. O segundo fica fora daquela guerra. Não afiliado pode passar pela Zona Vermelha sob inspeção, sem integrar a força. |
| Grupo de 9, grupo de 10 e dois grupos artificiais de 8 no mesmo objetivo | Escaramuça, Exército em Marcha e uma ação conjunta. O fracionamento não contorna marcha, vagas ou impedimento por morte. |
| Ofensiva às 03:00 e ofensiva às 15:00 sem defensor conectado | A primeira é irregular. A segunda pode ser válida com origem, deslocamento, contingente, registros e vídeo do atacante, e sem metagame. |
| Tomada registrada às 22:30 de Brasília | A Retomada às 23:00 é prematura. Às 03:00 incide a proibição militar. Às 07:00 passaram mais de 1 hora e menos de 18. Na contagem direta, as 18 horas chegam às 16:30 do dia seguinte. |
| Um forte vale 2 pontos e acaba de sofrer TOMADA | Registre o resultado e o estado pendente. Não conte seus 2 pontos como conquista consolidada nem permita partir dali para nova ofensiva. |
| Retomada válida iniciada na 17ª hora; nenhum resultado ao término das 18 horas | O prazo de iniciar foi cumprido. Não declarar vitória por ausência de Retomada. O segundo turno resolve a disputa, observado eventual encerramento da guerra. |
| Retomada válida com vitória do lado que perdeu a Tomada, derrota desse lado e ausência de Retomada válida | Respectivamente, CONQUISTADO para o lado que retomou, CONQUISTADO para quem venceu a Tomada e CONQUISTADO para quem venceu a Tomada após o decurso. Um terceiro turno é vedado após a resolução. |
| Segunda Tomada solicitada enquanto a primeira aguarda Retomada, ou rotina de prazo executada depois do encerramento | A segunda Tomada é inválida e o resultado já encerrado permanece íntegro. |
| Capital com ponto periférico relevante disponível; Tomada isolada da Capital | A primeira ofensiva é vedada. A segunda situação mantém a Capital pendente; ainda não caracteriza Vitória Total. |
| Morte seguida de respawn ou reconexão | Vedado retornar à mesma ação para combater, reforçar, perseguir ou recuperar equipamento. A elegibilidade de ação posterior independente segue as regras normais. |
| Fim aos 14 dias, com pontuações diferentes e um ponto pendente | A maior pontuação vence. Ponto pendente fica fora da anexação e recebe situação expressa no registro final. Capital sem conquista própria fica fora das exigências de anexação. |
| Reino com uma Capital e um forte próprios, apoiado por aliado com uma Capital e duas vilas | Poder Territorial do Reino de 7 pontos e Poder Diplomático de 7 pontos. Os territórios do aliado conservam a própria titularidade. |
| Nova declaração entre os mesmos atores seis dias após o encerramento | Vedada, mesmo que conversas e fatos de RP continuem. |

## Decisões em aberto antes da automação

| Tema | O que o regulamento deixa para definição |
|---|---|
| Catálogo territorial | Locais e IDs reconhecidos, valores de cidades de Lordes e outros tipos que não se enquadram na tabela e critério de periferia “relevante disponível”, inclusive durante uma Tomada pendente. Os itens 15, 27 e 51 equiparam Metrópole sede à Capital para mobilização. Confirme a aplicação das regras de proteção, Vitória Total e anexação às Metrópoles, com ou sem sede. |
| Formação das forças | Fonte de quotas para Lordes em guerra local ou como Casa Menor de reforço, compartilhamento de sede, validade da mobilização por sede para ações posteriores, quando aferir composição durante uma convergência e eventual substituição de participantes. |
| Declaração e vínculos | Critérios de registro para converter conflito local em guerra de Reinos, vínculo de membro adquirido durante o conflito, contrato Companion posterior à declaração, mudança de lealdade/liderança e prova exigida da afiliação anterior. A exigência textual de vínculo anterior é explícita para Guardas. |
| Divisas, deslocamento e gravação | Perímetro da Zona Vermelha, capa exata de cada Hold, evidências de rota e chegada, distância/tempo para independência de ações e procedimento se um defensor passar a participar depois que a ação já começou. |
| Prazos, empate e interrupção | Qual evento comprova o início da Retomada (por exemplo, partida física ou início do confronto), como aplicar a madrugada à janela, inclusão dos instantes exatos nas bordas, procedimento para ações que cheguem à madrugada, precedência no encontro do prazo de 18 horas com o limite de 14 dias, ação iniciada sem resultado ao fim da guerra, repetição da Tomada após vitória inicial da defesa e igualdade de pontos sem acordo. |
| Pontuação final | Os itens 31 e 59 permitem uma leitura literal que soma todos os pontos CONQUISTADO no momento do fim, inclusive os iniciais que continuem nessa situação. Confirme se o Sistema de Pontos deve usar esse total ou apenas conquistas do conflito. Confirme se um ponto pendente fica fora da soma de ambos ou ainda pontua para o titular anterior enquanto não há transferência permanente (itens 34, 59 e 61). Defina também a agregação em coalizões e o efeito de mudanças de lealdade. O ponto pendente segue inelegível para anexação. |
| Vitória Total e anexação | Defina quem pode encerrar após Vitória Total e como a conquista da Capital de um aliado afeta a coalizão. Confirme se a consolidação por decurso sem Retomada satisfaz a exigência de Capital “CONQUISTADO em batalha” para anexação. O decurso pode consolidar o ponto durante o conflito. Defina quem confirma o ato territorial. |
| Formalidades e revisão | Quem valida evidência e publica resultado, como corrigir registros, como identificar os mesmos atores principais em coalizões/sucessões para a trégua e regra de transição para guerras abertas quando uma adequação anunciada entra em vigor. |

Cada definição que mudar regra ou arquitetura deve ser registrada no Acervo e ligada aos testes correspondentes. Para confirmar o comportamento existente, use os repositórios oficiais e as revisões dos sistemas integrados.
