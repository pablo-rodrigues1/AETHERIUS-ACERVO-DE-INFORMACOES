---
titulo: "Irmandade: rede de portais e Sacramento Negro"
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Irmandade: rede de portais e Sacramento Negro

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Resultado esperado e situação

Dois recursos novos: deslocamento exclusivo dos atuais membros entre as sedes e nove capitais; e chamada de um assassino por ritual feito por outro jogador. A base de sedes/portas/baús/Mãe Noite já tem código; **rede de portais, ritual, VFX e escurecimento ainda precisam dos adaptadores e UI**. As regras de aceite/tempo/raio têm implementação de referência testada.

## Portais de ida e volta

Default adotado entre as duas alternativas do usuário: **um portal seletor dentro de Falkreath e outro dentro de Dawnstar**, cada um com nove destinos. Não construir dezoito objetos por obrigação se o seletor cumprir a função. O configurador pode depois permitir nove marcadores físicos sem mudar o protocolo.

| Hold, chave interna | Capital | Destino de mundo a levantar |
|---|---|---|
| whiterun | Whiterun | Exterior próximo à cidade |
| haafingar | Solitude | Exterior próximo à cidade |
| eastmarch | Windhelm | Exterior próximo à cidade |
| rift | Riften | Exterior próximo à cidade |
| reach | Markarth | Exterior próximo à cidade |
| pale | Dawnstar | Exterior próximo à cidade |
| winterhold | Winterhold | Exterior próximo à cidade |
| falkreath | Falkreath | Exterior próximo à cidade |
| hjaalmarch | Morthal | Exterior próximo à cidade |

Essas chaves seguem o cadastro de territórios encontrado em Casas/Reis; “The Rift” não vira `the-rift` por inferência. Usar o adaptador de domínio público se as chaves oficiais forem diferentes.

### Cadastro de cada rota

Persistir `portalId`, `siteId`, `destinationHoldId`, posição/rotação e `StableFormKey`/cell/world/instance de origem e chegada, ponto seguro alternativo e estado habilitado. **Coordenadas dos nove novos pontos não foram levantadas nesta entrega**: devem ser escolhidas/validadas no público, com navegação/colisão e sem surgir dentro de portas, água, rocha, acampamento ou terreno modificado. Não preencher com [0,0,0] para passar preflight. Portal sem destino verificado fica desativado e fora da lista do cliente.

O marcador externo de volta só funciona a membro atual. Guardar uma viagem de retorno por personagem: `tripId`, sede de origem, rota, retorno e validade. Voltar leva à sede de origem, mesmo que tenha saído de Dawnstar. Se não houver viagem, o seletor externo pode oferecer as duas sedes habilitadas; todas continuam exigindo filiação e tranca/acesso do destino. Definir validade da viagem no balanceamento (default proposto: até retorno ou próxima ida, sem prazo arbitrário que deixe membro preso).

### Fluxo autoritativo

1. Ativar perto do portal; servidor valida identidade, filiação atual, vida/estado, sessão e distância 3D na mesma instância. O cliente envia ID de rota, **nunca coordenadas de chegada**.
2. Resolver destino do catálogo confiável; negar em trade, roubo, edição de livro, construção, transição/morte ou outro teleporte em andamento. Default: bloquear em combate, salvo decisão explícita de balanceamento.
3. Reservar `travelId` único por personagem, gravar viagem e outbox com origem/destino. Emitir esfera de evocação na origem para jogadores que veem aquela instância.
4. Preparar célula de destino; pedir confirmação de carregamento do próprio cliente sem usá-la como prova de autorização. Revalidar membro, rota habilitada e posição segura antes de mover via autoridade SkyMP.
5. Emitir esfera na chegada; materializar o personagem **no centro**, ajustado ao chão/pivô do efeito. Uma esfera junto aos pés com ator aparecendo ao lado não atende ao pedido.
6. Confirmar posição; liberar somente o bloqueio de foco/movimento desta viagem. Expiração/cancelamento restaura controle em `finally`, sem desfazer estado de morte de outro sistema.

Usar o mesmo asset/efeito visual da esfera de evocação da instalação, descoberto nos registros/serviço real. **O FormKey do VFX não foi confirmado**, portanto é capacidade obrigatória não resolvida do adapter. Não importar o controlador de criaturas de SkySync, criar summon falso ou usar FX local que observadores não vejam. Repetir pacote não pode duplicar personagem ou viagem; stream-in só reproduz efeito se ainda dentro de sua duração.

## Ritual de chamada

Qualquer outro jogador com materiais pode abrir o modo L e montar o Sacramento. Ser membro da Irmandade não é requisito para o solicitante. Não aplicar a exigência de grupo do acampamento ao ritual por acidente. Sem alvo/assassinato/recompensa automática: a contratação posterior é RP e demanda futura.

### Receita e interpretação da imagem

| Material | Quantidade padrão proposta | Tratamento |
|---|---|---|
| Crânio humano | 1 | Consumir ao confirmar a montagem |
| Farinha de ossos | 1 | Consumir; **substituição técnica proposta** para os ossos da imagem |
| Carne humana | 1 | Consumir |
| Coração humano | 1 | Consumir |
| Beladona | 1 | Consumir; representa preparo ritual da lâmina |
| Adaga de ferro | 1 | Ferramenta exigida, **não consumir**; permitir outras adagas só por tag/catálogo confiável |
| Velas | 0 | Apenas decoração do conjunto; não exigir item de inventário |

O usuário definiu os tipos e a exclusão de velas; não fixou quantidades nem consumo da adaga. Esses são defaults explícitos, editáveis por configuração. Crânio e ingredientes reais foram encontrados; braços/pernas/costelas do cenário base consultado são STAT e não equivalem a um item de inventário. Se quiser ossos físicos em vez de farinha, criar/selecionar um MISC governado e atualizar a receita; não debitar STAT nem fingir que farinha é o mesmo objeto.

A efígie, círculo, velas e adaga visual são um conjunto com um único `ritualId`, usando referências auditadas do host ou asset próprio permitido. Não redistribuir modelo do jogo no ZIP. Custos só são consumidos na criação persistida do objeto; cancelar a prévia não consome. Ritual montado continua após reinício até expirar conforme política configurada; não duplicar ingredientes se recolhido. Default de recuperação: desmontar remove o ritual sem devolver ingredientes consumidos; falha anterior ao commit não cobra.

### Estados e notificação

`PREVIEW -> PLACED -> OPEN -> CLAIMED -> MATERIALIZING -> COMPLETED`, com saídas `CANCELLED` e `EXPIRED`. Default de chamado aberto: **5 minutos reais**. Expiração evita painel com chamados abandonados; não inventar taxa ou devolução após o objeto ter sido consumido. Permitir uma solicitação ativa por solicitante e um chamado aceito por assassino; limites são configuráveis e verificados no servidor.

Ao concluir o ritual, o servidor envia aos membros atuais conectados da Irmandade: “Alguém está requisitando um assassino”, local público aproximado, tempo restante e Aceitar. Não revelar nome/posição privada de outros membros. Só abrir notificação ao jogador vivo e disponível; reconectado recebe apenas chamados abertos válidos. Quem perdeu filiação deixa de receber e não pode aceitar pelo pacote antigo.

### Aceite exclusivo, sem corrida

Na transação, executar CAS/lock: `WHERE id=? AND state='OPEN' AND revision=? AND expiresAt>serverNow`. Atualizar assassino, revisão e estado; criar viagem e outbox no mesmo commit. Exatamente um vencedor. Enviar atualização/remover aviso para todos; perdedores recebem “Este chamado já foi atendido”. Desabilitar botão visualmente não basta. Em múltiplos processos, lock de JavaScript/JSON local não substitui índice/lock no banco compartilhado.

`claim()` da referência calcula o próximo estado, mas **a persistência com CAS e a exclusão concorrente pertencem ao adapter**. Duas chamadas sobre a mesma cópia antiga ainda produzirão dois candidatos; o banco só pode salvar um. Tratar requestId repetido como a mesma resposta, sem segundo teleporte. Membro indisponível, morto ou fora da Irmandade no commit não vence.

### Escuridão e materialização

Sequência alvo adotada para tornar o pedido inequívoco:

1. No aceite confirmado (`t0`), capturar os jogadores em **raio 3D de 5 metros do centro**, na mesma célula e instância. Inclui o solicitante se estiver perto; não todos os jogadores do servidor. Para o executor que ainda está longe, a regra do raio vale só quando houver materialização; não escurecer por ser membro.
2. Mostrar a cada afetado a mensagem exata **“Você não se sente muito bem”** e tela preta por **10 segundos reais**, com envelope absoluto `startsAt/endsAt` e efeito/callId.
3. A esfera pode iniciar durante esse intervalo. Assassino fica em transição segura; **o corpo só aparece no centro ao fim de t0+10 s**, após confirmação de destino carregado e nova validação de filiação/vida/local. Se o cliente demorou a carregar, completar depois, sem encurtar o intervalo de quem já foi afetado nem repetir blackout.
4. Somente então marcar chegada confirmada e `COMPLETED`. Observadores fora de 5 m veem a esfera/personagem, sem escurecimento.

Snapshot do público é feito em t0; sair do raio não prolonga nem remove arbitrariamente os 10 s. Entrar depois não aplica retrospectivamente 10 s novos. O efeito de tela é cosmético: não matar, envenenar, alterar saúde ou forçar crime. Não bloquear movimento/câmera indefinidamente; o gerenciador de foco compõe este efeito com morte, menu e outro blackout. Ao desconectar/reentrar, aplicar só o tempo restante, nunca reiniciar os 10 s.

Converter metros para unidades com calibração do host; não tratar 5 unidades Skyrim como 5 m. Default de referência para testes usa parâmetro **70 unidades/m**, não valor validado no público. Guardar instância/world para não afetar interiores sobrepostos nas mesmas coordenadas.

### Falhas e recuperação

Antes do aceite: expirar/cancelar e retirar avisos. Depois do aceite: se perder filiação, morrer, sair do servidor ou o destino ficar inválido antes da chegada, marcar cancelado e não transportar; limpar efeitos pelo prazo e informar solicitante. Default: não reabrir automaticamente para outro assassino, evitando materializações duplas; solicitante pode refazer chamado conforme política de reutilização a definir.

Reinício entre claim e teleporte: recuperar pelo journal/outbox durável. Se posição já foi confirmada, apenas reenviar estado, sem nova esfera/blackout de 10 s. Se não, revalidar a sessão e prazo; cancelar caso impossível. Token velho, rota inexistente, pedido de outro callId ou mudança de origem recusados.

### Aceite específico

Dois membros aceitam no mesmo tick: um chega, um perde. Expulsar vencedor durante preparação: não chega. Jogadores a 4,99 m/5 m são afetados, a 5,01 m não; outra instância não. Esfera e personagem no mesmo centro vistos por dois humanos. Reinício não repete custos/aceite/blackout. Saída do menu/erro nunca deixa personagem travado.
