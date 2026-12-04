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
- Fila no mesmo arquivo persistente de Guildas, com gravação atômica. Enquanto houver chamado pendente, apenas o Ouvinte atual recebe áudio/legenda privados. Se estiver desconectado ou indisponível, o chamado aguarda.
- Confirmação de término marca a notificação daquele Ouvinte. Mudança de liderança permite ao sucessor ouvir contratos ainda pendentes. Falha de áudio tem tentativas limitadas; interrupção antes da confirmação pode repetir o chamado ao reconectar.
- A aba Mãe Noite mostra os detalhes somente ao Ouvinte. Receber o contrato exige estar próximo de um dos sarcófagos e revalida liderança, sessão e token. Recebimento encerra o chamado; não conclui assassinato, não paga recompensa e não movimenta inventários.
- Contrato fictício identificado como teste deixado no privado para conferir voz, legenda e recebimento. Não há alvo real ou recompensa.
- A conexão do Sacramento Negro/ritual ao método de entrada permanece separada: o H1 ativo não contém o produtor desse evento. Esta mudança não libera o ritual, seus materiais, teleportes ou efeitos.

## Duas sedes

O ponto antigo de Dawnstar era o altar `92e62`, com base STAT e modelo de altar de ruínas. Foi corrigido para o caixão verdadeiro `74766`, base DOOR `1c599`, e corpo `ff8c4`, na célula `193ee`. Falkreath usa caixão `50fe4` e corpo `ff8c3`, célula `ad5a1`. Nenhuma referência é duplicada em cada reinício.

Visibilidade de caixões/corpos só é aplicada quando o jogador está na célula correspondente, pela fila `update`; objetos já habilitados não recebem novo `enable`. Nenhuma fase da campanha é concedida. As Portas Negras preservam pergunta, resposta, distância, tranca, filiação atual e chegada XTEL. Jogador removido perde a resposta e não reaproveita autorização antiga.

## Evidências e limites

168 testes de Guildas passaram, incluindo fila, persistência, sucessão, privacidade, proximidade e respostas das portas. Ensaio de navegador reproduziu o WAV extraído, exibiu a legenda correspondente, recebeu término, impediu duplicação e parou a voz ao revogar o acesso. Preflight nativo no host privado aprovou 192 referências, sem erro ou aviso. Instalação com backup preservou os arquivos de mundo e quatro arquivos protegidos, incluindo carregamento e cliente compartilhado.

Servidor privado reiniciado com a capacidade habilitada. Cliente iniciado para conferência real; esta primeira evidência ainda não constitui aceite de áudio/caixões dentro do Skyrim. Crashes exteriores anteriores continuam em investigação; não atribuir correção de estabilidade a esta mudança. Nenhuma implantação pública ou teste com dois humanos confirmado.

Áudios do jogo e da dublagem ficam apenas no cliente privado. O Acervo recebe documentação Markdown, sem gravações, mods, saves, dados de jogadores ou credenciais.
