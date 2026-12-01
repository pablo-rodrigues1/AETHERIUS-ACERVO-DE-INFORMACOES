---
titulo: "Guilda dos Ladrões: entrada, cofre, Contrabandistas e gazuas"
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Guilda dos Ladrões: entrada, cofre, Contrabandistas e gazuas

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Escopo e situação

Implementar a quinta guilda ativa, sem alterar os quatro cadastros existentes. Líder de apresentação: **Mestre da Guilda**; função especial exata: **Contrabandista**, com vários nomeados. Nomear/revogar por ID é exclusivo do líder, no padrão dos bibliotecários, sem dar autoridade de cargos a contrabandistas. O código atual de produção dos quatro painéis não contém ainda a guilda `thieves`, suas portas ou o cofre. A função pura de lavagem incluída é referência, não integração com crime/inventário nativo.

## Sede e portas

Local-alvo: sede dos Ladrões em Riften, com acesso ao Ragged Flagon/Cisterna e área de tesouro compatível com o cenário público. Levantar **todas as entradas utilizáveis**, incluindo atalhos, portas internas e pares XTEL, evitando transformar os esgotos inteiros em guilda. Não foi confirmado um catálogo de REFR dessa sede nesta entrega; criar `thieves-hall.json` após inspeção dos registros vencedores. Não publicar números FormID presumidos como se tivessem sido testados.

Somente membro atual entra. Verificar os dois lados/atalhos e negar pacote de Activate/teleporte de não membro. Porta não fica permanentemente liberada para qualquer um depois que um membro entra. Um personagem que saiu da filiação ou recebeu frase de outro não entra. Respostas/frases são apresentação de autorização, não uma senha capaz de substituir a filiação. Na Irmandade, preservar as perguntas/respostas reais das duas Portas Negras.

O controle geral de trancas pelo líder pode seguir o padrão da sede dos Magos. As permissões especiais do **cofre** prevalecem mesmo quando uma porta geral está destrancada: só Mestre/Contrabandista abre o cofre. Trancar saída precisa obedecer a mesma autoridade nos dois sentidos, com procedimento administrativo de destravamento auditado; não transformar expulsão em aprisionamento acidental sem canal de saída controlado.

## Marca de roubado

Todo item originado de roubo confirmado recebe estado autoritativo de roubado e **ícone de mão no inventário nativo**. Não representar com emoji no nome nem confiar apenas em tintura do cliente. O adapter de crime/roubo deve preservar a marca em drop, pickup, trade, baú, morte, equipar, desagrupar/empilhar e reinício. Duas unidades iguais, uma limpa e outra roubada, são pilhas distintas. Converter item ou usar outro baú não lava automaticamente.

Registrar identidade da instância/stack e proveniência: transação do roubo, dono anterior quando aplicável, item completo, quantidade e flag roubado. O addon/Northstar precisa projetar a informação adequada de ExtraOwnership/UI; o servidor continua dono do bit. Desmarcar no cliente não muda autorização do item. Nunca mudar o dono do **base form** de um item: isso alteraria todas as cópias do jogo.

Integrar ao roubo de jogador e ao crime de item de mundo suportados no público. A call informa que o roubo atual não marcava; portanto corrigir essa origem é tarefa explícita. O fluxo de mãos erguidas da call tem bug próprio e não é considerado corrigido por este documento. Não criar itens roubados só porque o nome contém Roubado.

## Depósito na porta fechada

1. Membro atual chega perto da porta do cofre, mesma célula/instância e alcance configurado.
2. Se tem unidades roubadas elegíveis no inventário, aparece **“Jogar itens no cofre”**. A porta permanece **fechada**; não abrir ContainerMenu nem dar acesso ao interior ao depositante.
3. Default de UX: confirmação lista o lote de itens roubados elegíveis e quantidades; confirmar deposita esse lote todo. A mensagem deixa claro o que será transferido. Itens limpos não entram. Equipados, quest/bound e insígnia vinculada não entram; orientar desequipar sem consumir outros itens.
4. Servidor revalida membro, distância, porta fechada, lote exato, inventário, disponibilidade e revisão. Débito do jogador e crédito do cofre usam a **mesma transação**. Pedidos antigos/duplicados devolvem recibo ou conflito, sem segunda transferência.
5. Estoque do cofre mantém flag roubado/proveniência até retirada autorizada. Registrar depositante ID/nome, item/variante, quantidade, antes/depois e recibo. Não criar recompensa monetária nesta versão-alvo.

Membro sem roubados: não mostra a ação; pacote forjado retorna “Nenhum item roubado elegível”. Não membro com roubados: não pode depositar. Em trade/roubo/morte/journal pendente: negar para evitar disputa do mesmo stack. A operação não permite depositar septins limpos como atalho para tesouro; política de moeda roubada depende da representação real do crime e deve ficar explícita no catálogo.

## Abertura e retirada

Só **líder atual ou Contrabandista atual** podem abrir a porta e, perto do ponto central entre os tesouros, usar **“Abrir cofre”**. Validar cargo na porta e em cada take/put, não só quando abrir o menu. Verificar proximidade do ponto central: estar atrás de uma parede não permite acesso remoto. Fechar/remover acesso imediatamente quando a função/filiação for revogada.

Escolher entre um cofre compartilhado de inventário virtual com recibos e um CONT físico governado; o comportamento deve ser equivalente e não pode haver dois estoques. Se usar CONT nativo com marcação, **lavagem precisa ser interceptada antes da retirada nativa**. Caso o build não suporte mudança segura de ownership por instância, bloquear retirada vanilla e usar transação explícita com journal, mantendo interface nativa/bridge compatível.

Ao retirar N unidades, a transação faz: cofre perde N unidades ainda roubadas; inventário do autorizado ganha N unidades **limpas**, com tempero, encantamento, carga, nome customizado, saúde, identidade de livro e demais extra data intactos. O rastro histórico de roubo continua no ledger mesmo sem a mão visível. Não limpar todo inventário do contrabandista nem itens que continuam no cofre. Copiar pilha inteira e reduzir só uma quantidade causa duplicação e é proibido.

Cargo não autoriza acesso ao baú pessoal de outro líder/guilda. Vários contrabandistas disputando o mesmo item recebem serialização por cofre/stack; só há uma retirada possível para cada unidade. Líder sucessor acessa estoque existente; não zerar cofre ao nomear/revogar. Um ex-contrabandista membro ainda pode depositar na porta, mas não abrir/retirar.

## Fabricação de gazuas

Receita exata: **5 minérios de ferro (`71cf3:Skyrim.esm`) -> 1 gazua (`a:Skyrim.esm`)**. Não usar lingote, converter cinco em lote gratuito, ou aplicar desconto de outra profissão sem decisão. Ambos foram encontrados como MISC na instalação consultada.

Local proposto: bancada discreta de ferramentas dentro da Cisterna, perto da área de treino/oficina e fora do cofre, para todos os membros atuais. Selecionar REFR/posição plausível depois de levantar o cenário público; **nenhuma posição foi instalada ou homologada**. Não reaproveitar um baú de comerciante como máquina. Blip minimalista segue o padrão da Biblioteca/Bancos.

Na bancada, mostrar materiais e quantidade; validar lote (default 1–100), presença, filiação, distância, morte, nonce/revisão e journal. O servidor calcula `5 * quantidade` e entrega `quantidade` gazuas em commit único. Sem material não cobra nada. Expulsão no meio cancela. Não conceder automaticamente profissão Ferreiro: é uma receita especial da guilda, adaptável ao serviço central de crafting como gate de filiação.

## Registros do líder

Nomeação/revogação de Contrabandista com autor/alvo/IDs; tranca/abertura de sede/cofre; depósito de roubados e retirada com lavagem, quantidade e variante; fabricação de gazuas e materiais; erro/recuperação com recibo sem fingir sucesso. Não expor inventários/donos anteriores a jogadores comuns além do necessário para confirmar seu depósito. Recompensa por qualidade 10/5/2 e crime com mãos erguidas ficam na lista de trabalho separada da call.

## Aceite específico

Membro comum deposita com porta fechada e não entra. Pessoa fora da guilda não deposita/entra. Contrabandista e líder entram e retiram item limpo; item roubado restante continua marcado; extra data intacta. Ex-contrabandista com menu aberto não retira. Dois retiram a última unidade: um sucesso. Reiniciar entre débito/crédito recupera sem perda/dupla entrega. Item roubado transferido a outro jogador continua com mão antes da lavagem. Uma gazua custa exatamente cinco minérios e exige bancada atual.
