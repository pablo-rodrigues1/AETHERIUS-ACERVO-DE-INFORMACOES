---
titulo: Mãe Noite dublada e chamados privados do Ouvinte
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-04
tags: [guildas, irmandade-sombria, mae-noite]
relacionados: [ADR-0036-irmandade-sedes-e-mae-noite.md, ../02-sistemas/guildas/mae-noite-voz-contratos-2026-12-04.md]
---

# ADR-0052 — Mãe Noite dublada e chamados

## Contexto

O dev autorizou a nova etapa: voz da própria Mãe Noite em português e legendas quando houver contrato; manter respostas das Portas Negras exclusivas de membros e caixão nas duas sedes. A base ativa H1 não possui um produtor de contratos/ritual instalado. O ponto anterior de Dawnstar era um altar, não o caixão real.

## Decisão

- Substituir no privado a conversa exclusivamente textual por três gravações existentes na dublagem PT-BR local, com textos dos mesmos INFO da tradução instalada. Não sintetizar nomes nem reutilizar falas que mandam cumprir missões vanilla sem relação com o contrato.
- Entrada por método de servidor idempotente; fila durável, notificação privada e recebimento presencial apenas pelo Ouvinte atual. Não criar poderes para Orador/membro comum.
- Não adicionar assassinato, pagamento, recompensa ou ritual implícitos. Conectar o produtor real ao método documentado quando ele existir no host.
- Corrigir Dawnstar para as referências vanilla verdadeiras, habilitar os dois caixões/corpos só nas células correspondentes e preservar as portas por filiação/tranca/distância.
- Publicar somente Markdown. Áudio convertido permanece local. Distinguir teste de navegador, preflight nativo e observação real do Skyrim.

## Consequências

Complementa o ADR-0036 apenas para a nova capacidade habilitada, preservando o restante das Guildas e as portas. Os 200 textos legados não ganham dublagem automática. Contratos interrompidos antes da confirmação podem ser notificados de novo; recebimento é persistido. Integração pública, produtor do ritual e homologação com dois humanos continuam pendentes.

## Orientação posterior do dev — 04/12

Ouvinte deixa de ser o nome da liderança e passa a ser nomeação separada e única. Só líder e Ouvinte nomeado ouvem a Mãe Noite e recebem contratos. A porta passa ao diálogo nativo, com resposta correta condicionada à filiação e entrada revalidada no servidor. [Estado atual e limites](../02-sistemas/guildas/irmandade-nativa-e-ouvinte-2026-12-04.md).

## Esclarecimento final — sem missão de acesso

O dev determinou somente a condição da resposta conforme o vínculo atual no painel. Retirar a missão técnica tentada durante o teste. Não criar QUST, objetivo ou estágio; preservar a conversa vanilla e a revalidação autoritativa. A marca nativa privada de filiação serve exclusivamente à condição da porta, sem conceder função ou ingresso em facções vanilla.

No cliente privado, manter o bloqueio global de eventos Papyrus. A resposta é reconhecida pela sequência pergunta/acolhimento do diálogo nativo na mesma sessão; o pedido só sai após fechar a conversa. Não substituir isso por missão técnica nem liberar eventos da campanha. Conferência das alternativas não equivale a aceite da viagem: o crash de carregamento continua registrado no guia atual.

## Complemento — avisos, legendas e Oradores

Pedido posterior exige avisos nativos no canto superior direito e falas nativas da Mãe Noite. Usar a fila de mensagens do Skyrim na configuração Northstar instalada; usar ShowSubtitle/HideSubtitle no HUD real junto do som nativo já adotado. Retirar a faixa de aviso e a legenda sobreposta em CEF, preservando foco, funções e permissões. A limpeza da legenda deve respeitar outro falante. Orador passa a cargo principal com cinco titulares e validação autoritativa; essa nomeação não concede os poderes exclusivos de líder/Ouvinte.

O dev confirmou que quer variação das gravações, mantendo privacidade. Alternar apenas gravações adequadas ao contexto, persistir a última escolha e não repetir de imediato. Não anunciar contrato inexistente para simular variedade. Manter envio somente ao destinatário e conferir perfil/permissão também no cliente, interrompendo ao revogar. Som e legenda permanecem locais, sem voz compartilhada por ator ou animação de rede.
