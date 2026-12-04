---
titulo: Irmandade com porta nativa e Ouvinte separado
tipo: referencia
status: em-teste
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-04
tags: [guildas, irmandade-sombria, ouvinte, nativo, privado]
relacionados: [README.md, mae-noite-voz-contratos-2026-12-04.md, ../../03-decisoes/ADR-0052-mae-noite-dublada-e-chamados.md]
---

# Orientação mais recente — porta nativa e Ouvinte

Esta orientação expressa do dev prevalece sobre o uso anterior de Ouvinte como título do líder e sobre a resposta das portas em CEF.

## Cargos

O líder passa a se chamar **Líder da Irmandade**. **Ouvinte** é uma nomeação separada, na gestão de funções, como as demais funções especiais das guildas. Há um único titular, escolhido entre os membros pela liderança; nomear outra pessoa substitui o anterior, e existe botão de revogação. O líder já tem acesso à Mãe Noite e não precisa ocupar esse cargo. Se o Ouvinte for promovido a líder, sua nomeação separada é liberada.

Somente o líder e o Ouvinte nomeado recebem os chamados, ouvem as falas, veem os detalhes e recebem contratos junto dos sarcófagos. Ser Orador, membro comum ou ter um cargo de texto com o mesmo nome não concede esse acesso. A nomeação não concede gestão de membros/cargos, baú do líder, trancas ou acesso aos registros de gestão. Revogação corta áudio e dados privados. Convites, funções existentes, cargos personalizados e o restante das Guildas são preservados.

## Porta no diálogo do jogo

**Orientação final do dev:** a porta depende somente de estar setado no painel da Irmandade. Não criar missão, objetivo, estágio ou requisito de campanha. A tentativa de missão técnica foi retirada; o plugin final não contém registros QUST nem scripts de missão.

`SkyGuilds-BlackDoors.esp` e dois fragmentos Papyrus próprios usam o **Dialogue Menu**, preservando pergunta, alternativas e dublagem. A condição de filiação é sincronizada com o painel por uma marca nativa privada, adicionada ou removida do jogador conforme o vínculo atual. Não concede cargo nem ingresso em facções vanilla e não se responde pelo painel da guilda. O plugin é separado do SkyGuilds.esp existente e não altera arquivos originais de Skyrim.

A conversa mantém os vínculos vanilla, sem iniciar ou alterar missões. A resposta envia um evento local; o cliente aguarda o fechamento do diálogo antes de pedir a mudança de célula, e o servidor revalida sessão, token, membro atual, distância e tranca. Copiar o evento ou manipular a opção local não concede entrada a quem deixou a Irmandade. As duas sedes mantêm suas respostas e os destinos XTEL originais.

O recurso nativo está instalado no privado, aguardando conferência visual real nesta revisão; código/registro válidos não provam que todas as opções apareceram no Skyrim. O produtor do ritual continua separado, conforme o guia de voz e contratos.

## Voz, caixões e testes

As três gravações da dublagem PT-BR e suas legendas continuam locais. A reprodução de produção passou ao som nativo do Skyrim, com descritores SOUN/SNDR próprios, porque o CEF bloqueava reprodução automática sem clique. A interface apenas desenha a legenda e não toma foco. O cliente real confirmou início e término de gravações nativas sem erro. Um contrato demonstrativo foi recebido e persistido, sem pagamento ou inventário alterado. Não são 200 falas dubladas nem voz gerada com nomes novos.

Falkreath e Dawnstar usam caixões/corpos vanilla verdadeiros. Os quatro objetos são habilitados pelo plugin ao carregar suas células, sem inserir geometria em tempo de execução e sem duplicá-los. As portas de teleporte externas originalmente ocultas permanecem ocultas; a conversa usa os ativadores visíveis. Corrigida a guarda do observador para aceitar apenas booleano `true`, em vez de tratar uma função inicial de armazenamento como observador já instalado. Chamadas nativas permanecem no `update`. Os dois caixões foram vistos no Skyrim, e os dois pares caixão/corpo foram confirmados carregados e habilitados nas respectivas sedes.

**177 testes de Guildas passaram**, incluindo nomeação/substituição/revogação do Ouvinte, acesso do líder e do titular, rejeição dos demais, sessão e reuso de token, reprodução nativa, formato do plugin sem missões, sincronização/revogação da filiação, espera pelo fechamento do diálogo e proteção dos atores de rede. O preflight foi ampliado para rejeitar plugin antigo ou descritores de voz ausentes. No cliente real, as revisões anteriores abriram somente as alternativas erradas; a revisão final por filiação nativa está em reteste. Dois clientes humanos e implantação pública não foram homologados.

## Painéis encontrados no privado

A configuração H1 efetivamente carregada contém quatro painéis: Guilda dos Magos, Guilda dos Alquimistas, Guilda dos Companions e Irmandade Sombria. O personagem de teste foi inscrito nos quatro, preservando sua liderança da Irmandade e o inventário. Filiação simultânea não concede automaticamente liderança nem funções especiais nas outras guildas. Stendarr, Dawnguard e Ladrões descritos em outros candidatos do Acervo não devem ser anunciados como instalados nesta instância H1.

## Crash e retomada

O crash de 04/12 às 00:23 voltou a envolver NavMeshObstacleManager, agora na célula de Dawnstar. A presença de física/Skyrim Platform na pilha não comprova a origem. O log e o estado observado não demonstram que o áudio foi a causa. Mantida investigação aberta.

Como mitigação privada, o limpador deixou de desabilitar/apagar NPCs originais. Mantém as referências carregadas, desliga a IA local e aplica invisibilidade, bloqueio de interação e ausência de colisão. Atores dinâmicos e de rede ficam excluídos dessa rotina. Testes de transição e proteção passaram. Isso não é uma declaração de estabilidade resolvida em gameplay.

O carregamento seguinte caiu em uma tarefa de navegação, com BSWin32TaskletManager/PathingTaskData na pilha e memória física quase ocupada. Um ensaio com o limpador desligado conseguiu carregar, visitar ambas as sedes e sair ao exterior sem nova queda. A revisão que preserva geometria foi então reativada e também carregou e chegou à porta, sem nova queda nesse ensaio. O modo diagnóstico ficou desligado na configuração final. Esses resultados não provam causalidade nem estabilidade em todas as regiões.

Na retomada, o PostgreSQL precisou concluir sua recuperação após desligamento e excedeu o limite antigo de 30 s. O inicializador privado passou a aguardar o banco antes de abrir o servidor de jogo, evitando que o processo do PostgreSQL herde a porta UDP. A conexão de Residências/Comércios foi restabelecida. O índice de terreno foi reconstruído após a mudança do plugin, preservando o sistema de Tendas. Inventário e perfil foram preservados; backups mantidos. Nenhum dado de jogador ou segredo acompanha esta documentação.
