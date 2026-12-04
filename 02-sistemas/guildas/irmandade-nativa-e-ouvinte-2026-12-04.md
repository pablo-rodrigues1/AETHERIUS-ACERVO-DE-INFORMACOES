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

**Orador** integra a aba **Cargos principais**, ao lado da nomeação do Ouvinte. Há até **cinco Oradores**, nomeados e revogados individualmente pela liderança entre os membros. A tela mostra ocupação/limite e bloqueia nomeação quando lotada; o servidor também rejeita a sexta nomeação, inclusive por requisição direta. Nomear novamente o mesmo titular não ocupa outra vaga. Revogar ou remover o titular da guilda libera a vaga. As nomeações persistem e aparecem como Orador nos membros; não são cargos de texto personalizados. Ser Orador não concede acesso à Mãe Noite nem poderes de liderança.

O líder passa a se chamar **Líder da Irmandade**. **Ouvinte** é uma nomeação separada, na gestão de funções, como as demais funções especiais das guildas. Há um único titular, escolhido entre os membros pela liderança; nomear outra pessoa substitui o anterior, e existe botão de revogação. O líder já tem acesso à Mãe Noite e não precisa ocupar esse cargo. Se o Ouvinte for promovido a líder, sua nomeação separada é liberada.

Somente o líder e o Ouvinte nomeado recebem os chamados, ouvem as falas, veem os detalhes e recebem contratos junto dos sarcófagos. Ser Orador, membro comum ou ter um cargo de texto com o mesmo nome não concede esse acesso. A nomeação não concede gestão de membros/cargos, baú do líder, trancas ou acesso aos registros de gestão. Revogação corta áudio e dados privados. Convites, funções existentes, cargos personalizados e o restante das Guildas são preservados.

## Porta no diálogo do jogo

**Orientação final do dev:** a porta depende somente de estar setado no painel da Irmandade. Não criar missão, objetivo, estágio ou requisito de campanha. A tentativa de missão técnica foi retirada; o plugin final não contém registros QUST nem scripts de missão.

`SkyGuilds-BlackDoors.esp` e dois fragmentos Papyrus próprios usam o **Dialogue Menu**, preservando pergunta, alternativas e dublagem. A condição de filiação é sincronizada com o painel por uma marca nativa privada, adicionada ou removida do jogador conforme o vínculo atual. Não concede cargo nem ingresso em facções vanilla e não se responde pelo painel da guilda. O plugin é separado do SkyGuilds.esp existente e não altera arquivos originais de Skyrim.

A conversa mantém os vínculos vanilla, sem iniciar ou alterar missões. O cliente aguarda o fechamento do diálogo antes de pedir a mudança de célula, e o servidor revalida sessão, token, membro atual, distância e tranca. Copiar o evento ou manipular a opção local não concede entrada a quem deixou a Irmandade. As duas sedes mantêm suas respostas e os destinos XTEL originais.

| Sede | Resposta normal no diálogo, exclusiva de membro atual |
|---|---|
| Falkreath | Silêncio, meu irmão. |
| Dawnstar | Inocência, meu irmão. |

O cliente privado bloqueia eventos Papyrus da campanha. Essa proteção permanece ativa. Para esse ambiente, o adaptador acompanha a pergunta e a fala de acolhimento do próprio diálogo nativo, na mesma sessão; resposta errada, cancelamento, acolhimento antigo ou token substituído não solicitam entrada. O evento do fragmento continua compatível com hosts que o executem. Não há botão de resposta no painel nem nova missão técnica.

### Marcadores de viagem do cliente privado

O ensaio detectou que aceitar a resposta no servidor não bastava: faltavam os marcadores de chegada aos interiores. A tabela de viagens ignorava a ligação de portas externas ocultas. O gerador agora aceita a ligação de origem oculta quando o destino existe e está habilitado, preservando a origem oculta. Os interiores das duas sedes entram na tabela; nenhum objeto é habilitado por esse gerador.

A instalação guarda backup e, somente com o Skyrim fechado, troca a tabela de marcadores dentro do cliente existente. A conferência reversa garante que as demais alterações do bundle foram preservadas. O teste deve conferir a célula real do personagem no cliente, além da posição registrada pelo servidor.

As alternativas corretas foram vistas e selecionadas no diálogo nativo de ambas as portas, com as falas de acolhimento originais. A seleção válida de Dawnstar foi aceita pelo servidor e iniciou o carregamento do destino original; o cliente caiu durante essa transição. Portanto, opção visível/selecionável está conferida, mas a travessia completa ainda não está aceita. O produtor do ritual continua separado, conforme o guia de voz e contratos.

## Voz, caixões e testes

As três gravações da dublagem PT-BR e suas legendas continuam locais. A reprodução usa o som nativo do Skyrim, com descritores SOUN/SNDR próprios. A revisão R34 também passa a legenda ao campo real do HUD, por ShowSubtitle/HideSubtitle; não cria legenda, áudio ou notificação no navegador. Não toma foco nem muda a preferência geral de legendas. Ao terminar ou revogar a função, só limpa a legenda se ela ainda for sua, preservando a fala de outro personagem. O cliente real confirmou início/término do áudio na revisão anterior; a nova apresentação da legenda aguarda conferência visual. Um contrato demonstrativo foi recebido e persistido, sem pagamento ou inventário alterado. Não são 200 falas dubladas nem voz gerada com nomes novos.

Os avisos das Guildas usam a fila nativa Debug.notification, posicionada pelo SkyHUD/Northstar atual no canto superior direito. A faixa antiga de aviso dentro do painel foi retirada. Cada ocorrência tem identificador próprio: atualizar o painel não repete o aviso, e duas ações diferentes com o mesmo texto continuam gerando duas ocorrências. Durante carregamento, aguarda HUD disponível e descarta avisos que já expiraram. Os demais sistemas não foram reescritos por esta alteração.

**Correção posterior de sequência e privacidade:** a conversa sem contrato escolhia sempre a saudação. Agora alterna as duas gravações adequadas já instaladas; havendo contrato pendente, as três gravações participam da conversa. Não anuncia uma criança com novo contrato quando não há contrato. A última escolha fica salva por perfil, sem repetir a anterior após reconexão. Clicar durante uma gravação não a corta nem avança a sequência. O aviso automático de contrato continua uma ocorrência própria, sem virar reprodução contínua.

Áudio e legenda são locais no cliente autorizado. O servidor só envia a propriedade ao próprio destinatário, nunca aos vizinhos. Oradores, membros e jogadores externos não recebem o conteúdo. O cliente também confere perfil destinatário e permissão atual de líder/Ouvinte antes de reproduzir; perder a autorização interrompe som e legenda mesmo se ainda houver um pacote antigo em memória. A voz não usa animação/ator de fala compartilhado. Não criar missão nem mudar as respostas das portas para obter essa privacidade.

Essa correção passou em **190 testes** e foi aplicada ao serviço em execução, preservando a fila e o inventário, sem reiniciar o jogo. O cliente já não estava em execução na conferência final; a confirmação da reprodução desta revisão fica para a próxima conexão. Não equivale a teste com dois jogadores humanos.

Falkreath e Dawnstar usam caixões/corpos vanilla verdadeiros. Os quatro objetos são habilitados pelo plugin ao carregar suas células, sem inserir geometria em tempo de execução e sem duplicá-los. As portas de teleporte externas originalmente ocultas permanecem ocultas; a conversa usa os ativadores visíveis. Corrigida a guarda do observador para aceitar apenas booleano `true`, em vez de tratar uma função inicial de armazenamento como observador já instalado. Chamadas nativas permanecem no `update`. Os dois caixões foram vistos no Skyrim, e os dois pares caixão/corpo foram confirmados carregados e habilitados nas respectivas sedes.

**187 testes de Guildas passaram**, incluindo as cinco vagas de Orador, rejeição da sexta, revogação, persistência, botões de nomeação, avisos nativos sem duplicação, legenda nativa sem apagar outro falante, acesso do líder/Ouvinte e condição da porta sem missão. Três testes do gerador de marcadores também passaram. O preflight aprovou 199 referências. O servidor privado em execução confirmou o limite e os módulos R34 instalados; nenhum cliente estava conectado na conferência final. O dev informou que fechou Steam/MO2 durante as tentativas. Não insistir na reabertura nem declarar aceite visual novo. Dois clientes humanos e implantação pública não foram homologados.

## Painéis encontrados no privado

A configuração H1 efetivamente carregada contém quatro painéis: Guilda dos Magos, Guilda dos Alquimistas, Guilda dos Companions e Irmandade Sombria. O personagem de teste foi inscrito nos quatro, preservando sua liderança da Irmandade e o inventário. Filiação simultânea não concede automaticamente liderança nem funções especiais nas outras guildas. Stendarr, Dawnguard e Ladrões descritos em outros candidatos do Acervo não devem ser anunciados como instalados nesta instância H1.

## Crash e retomada

Às 14:32 de 04/12, o crash voltou a ocorrer ao carregar Dawnstar depois da resposta correta, em Skyrim+04C3914/NavMeshObstacleManager. A revisão v3 que preservava referências não resolveu a estabilidade. A v4 suspende o limpador também durante o diálogo e a fila de viagem, antes da tela de carregamento, e mantém o período de estabilização. Seus testes passaram; foi instalada com o cliente fechado e backup. Retomada em Falkreath, sem mudar inventário ou vínculos. Não afirmar que essa mitigação resolveu a causa sem repetir a travessia real.

O crash de 04/12 às 00:23 voltou a envolver NavMeshObstacleManager, agora na célula de Dawnstar. A presença de física/Skyrim Platform na pilha não comprova a origem. O log e o estado observado não demonstram que o áudio foi a causa. Mantida investigação aberta.

Como mitigação privada, o limpador deixou de desabilitar/apagar NPCs originais. Mantém as referências carregadas, desliga a IA local e aplica invisibilidade, bloqueio de interação e ausência de colisão. Atores dinâmicos e de rede ficam excluídos dessa rotina. Testes de transição e proteção passaram. Isso não é uma declaração de estabilidade resolvida em gameplay.

O carregamento seguinte caiu em uma tarefa de navegação, com BSWin32TaskletManager/PathingTaskData na pilha e memória física quase ocupada. Um ensaio com o limpador desligado conseguiu carregar, visitar ambas as sedes e sair ao exterior sem nova queda. A revisão que preserva geometria foi então reativada e também carregou e chegou à porta, sem nova queda nesse ensaio. O modo diagnóstico ficou desligado na configuração final. Esses resultados não provam causalidade nem estabilidade em todas as regiões.

Na retomada, o PostgreSQL precisou concluir sua recuperação após desligamento e excedeu o limite antigo de 30 s. O inicializador privado passou a aguardar o banco antes de abrir o servidor de jogo, evitando que o processo do PostgreSQL herde a porta UDP. A conexão de Residências/Comércios foi restabelecida. O índice de terreno foi reconstruído após a mudança do plugin, preservando o sistema de Tendas. Inventário e perfil foram preservados; backups mantidos. Nenhum dado de jogador ou segredo acompanha esta documentação.
