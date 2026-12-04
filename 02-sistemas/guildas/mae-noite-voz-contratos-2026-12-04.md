---
titulo: Mãe Noite dublada e chamados de contratos no privado
tipo: referencia
status: em-teste
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-04
tags: [guildas, irmandade-sombria, mae-noite, privado]
relacionados: [irmandade-sombria.md, privado-h1-norden-2026-12-03.md, ../../03-decisoes/ADR-0052-mae-noite-dublada-e-chamados.md]
---

# Mãe Noite — voz e contratos

**Orientação posterior do dev:** [líder e Ouvinte separado podem ouvir; portas usam diálogo nativo](irmandade-nativa-e-ouvinte-2026-12-04.md). As exclusividades descritas nesta primeira etapa devem ser lidas com essa correção.

Pedido expresso de 04/12 substitui a etapa de conversa apenas textual no privado. A Mãe Noite usa três gravações da dublagem PT-BR já instalada: saudação, chamado e convite para se aproximar. As legendas vêm das respostas correspondentes na tradução instalada. Não há geração de voz nem áudio novo com nomes de jogadores. Os detalhes variáveis ficam escritos no painel do Ouvinte. Os 200 textos ambientais anteriores continuam como biblioteca legada quando a nova capacidade está desligada; não são anunciados como 200 falas dubladas.

## Contratos e permissões

- Entrada exclusivamente pelo serviço de servidor `guilds.motherContracts.submit`, com `source`, `externalId`, `title`, `target`, `location` e `details`. Chave composta impede repetição da mesma solicitação. Não existe evento de navegador para criar contratos.
- Fila no mesmo arquivo persistente de Guildas, com gravação atômica. Enquanto houver chamado pendente, somente o líder atual e o Ouvinte nomeado recebem áudio/legenda privados. Para quem estiver desconectado ou indisponível, o chamado aguarda.
- Confirmação de término marca a notificação daquele Ouvinte. Mudança de liderança permite ao sucessor ouvir contratos ainda pendentes. Falha de áudio tem tentativas limitadas; interrupção antes da confirmação pode repetir o chamado ao reconectar.
- A aba Mãe Noite mostra os detalhes somente ao líder e ao Ouvinte nomeado. Receber o contrato exige estar próximo de um dos sarcófagos e revalida função atual, sessão e token. Recebimento encerra o chamado; não conclui assassinato, não paga recompensa e não movimenta inventários.
- Contrato fictício identificado como teste deixado no privado para conferir voz, legenda e recebimento. Não há alvo real ou recompensa.
- A conexão do Sacramento Negro/ritual ao método de entrada permanece separada: o H1 ativo não contém o produtor desse evento. Esta mudança não libera o ritual, seus materiais, teleportes ou efeitos.

## Duas sedes

O ponto antigo de Dawnstar era o altar `92e62`, com base STAT e modelo de altar de ruínas. Foi corrigido para o caixão verdadeiro `74766`, base DOOR `1c599`, e corpo `ff8c4`, na célula `193ee`. Falkreath usa caixão `50fe4` e corpo `ff8c3`, célula `ad5a1`. Nenhuma referência é duplicada em cada reinício.

Na revisão nativa, o plugin habilita os caixões/corpos originais no carregamento de cada célula; a rotina não os habilita durante a execução. Nenhuma fase da campanha é concedida. As Portas Negras preservam pergunta, resposta, distância, tranca, filiação atual e chegada XTEL. Jogador removido perde a resposta e não reaproveita autorização antiga. A comprovação visual atual de cada sede e da alternativa correta está no guia mais recente vinculado acima.

## Evidências e limites

**Sequência e privacidade — revisão posterior:** corrigida a repetição da saudação. A conversa alterna duas gravações quando não há contrato e inclui as três quando há; grava a última escolha por perfil e não corta a gravação ativa. O aviso automático de contrato conserva sua regra de notificação. Além do envio somente ao dono, o cliente confere perfil e permissão atual de líder/Ouvinte, interrompendo voz/legenda ao revogar. Orador, membro e não membro não recebem o conteúdo. 190 testes aprovaram essas regras. Atualização aplicada ao servidor ativo sem reinício; confirmação desta reprodução na próxima conexão, sem homologação com dois humanos.

Na R34, a legenda também usa ShowSubtitle/HideSubtitle no HUD real; não há elemento sobreposto ou áudio do navegador no caminho de produção. Avisos das Guildas passam à fila nativa de mensagens do Northstar no canto superior direito. As cinco vagas de Orador não dão acesso à Mãe Noite: continuam somente líder e Ouvinte. Os 187 testes e a instalação no servidor privado foram conferidos; a aparência final no Skyrim aguarda o jogo aberto. O dev confirmou que encerrou Steam/MO2 durante as tentativas.

Na etapa inicial, 168 testes passaram. A revisão mais recente aprovou 187 testes e preflight de 199 referências. A reprodução de produção usa Sound.play do Skyrim, com som local e legenda correspondente; o cliente confirmou início/término nativos sem erro. Ambos os caixões foram vistos no jogo. O ensaio de navegador é apenas evidência histórica: o CEF bloqueou reprodução automática sem clique e não é mais usado para tocar a voz. Instalações mantiveram backups e a separação do ambiente privado. O acesso pela porta depende só da filiação no painel, sem missão adicional; conferir o aceite da alternativa na orientação mais recente.

A etapa inicial de instalação não constituía aceite no jogo. Os ensaios posteriores confirmaram a voz nativa e os dois caixões. As alternativas corretas também foram vistas e selecionadas no diálogo normal, sem missão adicional. A viagem de Dawnstar sofreu novo crash de navegação; a mitigação v4 está em reteste. Nenhuma implantação pública ou teste com dois humanos confirmado.

Áudios do jogo e da dublagem ficam apenas no cliente privado. O Acervo recebe documentação Markdown, sem gravações, mods, saves, dados de jogadores ou credenciais.
