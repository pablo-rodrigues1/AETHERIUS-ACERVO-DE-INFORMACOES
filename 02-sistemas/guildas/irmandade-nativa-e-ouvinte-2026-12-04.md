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

`SkyGuilds-BlackDoors.esp` e dois fragmentos Papyrus próprios prepararam a conversa no **Dialogue Menu**, preservando pergunta, alternativas e dublagem. A resposta certa usa uma GlobalVariable local atualizada pelo estado autorizado de filiação. Não se responde pelo painel da guilda. O plugin é separado do SkyGuilds.esp existente e acrescentado ao fim das listas privadas; não altera arquivos originais de Skyrim.

A conversa usa uma quest técnica sem scripts de campanha, estágios, missões ou facções. A resposta envia um evento local, e a travessia só ocorre quando o servidor revalida sessão, token, membro atual, distância e tranca. Copiar o evento ou manipular a opção local não concede entrada a quem deixou a Irmandade. As duas sedes mantêm suas respostas e os destinos XTEL originais.

O recurso nativo está instalado no privado, aguardando conferência visual real nesta revisão; código/registro válidos não provam que todas as opções apareceram no Skyrim. O produtor do ritual continua separado, conforme o guia de voz e contratos.

## Voz, caixões e testes

As três gravações da dublagem PT-BR e suas legendas continuam locais. O primeiro ensaio no Skyrim detectou caminho de áudio errado; corrigido para a raiz real da página. Após a correção, o cliente confirmou início e término da gravação. Um contrato demonstrativo foi recebido e persistido, sem pagamento ou inventário alterado. Não são 200 falas dubladas nem voz gerada com nomes novos.

Falkreath e Dawnstar usam caixões/corpos vanilla verdadeiros, com ativação restrita à cena correspondente. Corrigida a guarda do observador para aceitar apenas booleano `true`, em vez de tratar uma função inicial de armazenamento como observador já instalado. Novas chamadas nativas permanecem no `update`, sem habilitar referências distantes e sem repetir `enable` em objetos já ativos. A comprovação visual dos dois caixões continua separada dos testes de referências.

**170 testes de Guildas passaram**, incluindo nomeação/substituição/revogação do Ouvinte, acesso do líder e do titular, rejeição dos demais, porta sem CEF, sessão, remoção durante conversa e reuso de token. Preflight privado aprovou 194 referências sem erro ou aviso. Reprodução WAV/legenda no navegador também passou. Dois clientes humanos e implantação pública não foram homologados.

## Crash e retomada

O crash de 04/12 às 00:23 voltou a envolver NavMeshObstacleManager, agora na célula de Dawnstar. A presença de física/Skyrim Platform na pilha não comprova a origem. O log e o estado observado não demonstram que o áudio foi a causa. Mantida investigação aberta.

Como mitigação privada, o limpador passou de DisableNoWait para Disable latente, preservando referências e seus limites de célula/carregamento. Testes de segurança do limpador passaram. Isso não é uma declaração de estabilidade resolvida em gameplay.

Na retomada, o PostgreSQL precisou concluir sua recuperação após desligamento e excedeu o limite antigo de 30 s. A conexão de Residências/Comércios foi restabelecida e o início futuro passou a aguardar de forma assíncrona, sem bloquear o servidor. Inventário, posição e perfil foram preservados; a diferença no arquivo de ator ao fechar o servidor era apenas o campo dinâmico de roubo, gravado pelo serviço existente. Backups mantidos; nenhum dado de jogador ou segredo acompanha esta documentação.
