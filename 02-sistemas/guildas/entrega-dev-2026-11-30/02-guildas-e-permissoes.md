---
titulo: Regras das guildas e permissões existentes
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Regras das guildas e permissões existentes

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Base comum

`Y` abre a gestão de Guildas. O jogador vê apenas os vínculos autorizados. Cada guilda tem identidade/cor, membros, funções, cargos e registros próprios. A tela pode ser CEF integrada ao Northstar; inventário e leitura de livro continuam nativos. Usar mouse sem bloquear a câmera/teclado depois do fechamento; não recriar DOM dos seletores a cada atualização. Preservar valores escolhidos durante snapshots e fechar a sessão ao trocar de guilda.

Staff define/revoga o líder pelo seu painel administrativo, usando a ponte de servidor; não é um botão livre do painel de Guildas. Nomeado pela Staff é o primeiro acesso, independe de classe mágica e tem as permissões da liderança; a keyword deriva da filiação real. Substituir líder mantém o anterior como membro comum. Troca de liderança nunca limpa baú ou tesouro. A configuração pública não contém admins fixos do privado.

Só o líder administra entrada/remoção, cargos personalizados, professores/instrutores e funções especiais; exceção: professores dos Magos atribuem escola, sem gerenciar cargos/membros. Membro não se remove. Revogação vale no servidor no próximo comando, inclusive com UI/baú já aberto. A interface ocultar um botão não é uma autorização.

### IDs de jogador

O campo público é **ID do jogador**, resolvido na sessão/registro de identidades confiável do servidor. O estado antigo usa `profile` como chave interna: isso é detalhe de persistência, não instrução ao jogador. O adapter precisa `playerId -> identidade persistente -> actor atual`, sem presumir que ID de conexão, formId e profile sejam iguais. Não somar 0x14, usar nome ou aceitar outro profile enviado pelo cliente para burlar essa resolução. Offline: só permitir convite se o registro real suportar ID persistente, nunca criar perfil inventado.

## Títulos e temas

| Guilda | Líder | Formação | Função especial | Membro | Cor |
|---|---|---|---|---|---|
| Magos | Arquimago | Mestre de Alteração/Conjuração/Destruição/Ilusão/Restauração | Bibliotecário do Arcanaeum | Aprendiz | Azul |
| Alquimistas | Mestre Alquimista | Preceptor de Alquimia, vários | Nenhum bibliotecário | Aprendiz de Alquimia | Verde musgo |
| Companions | Arauto | Mestre de Armas | Mestre Ferreiro, função administrativa preservada | Companheiro | Marrom escuro |
| Irmandade | Ouvinte | Orador, rótulo da função existente | Mãe Noite só ao Ouvinte | Assassino da Irmandade | Carmesim |
| Ladrões, a implementar | Mestre da Guilda | Sem inventar profissão | Contrabandista, vários | Ladrão | Tema próprio compatível com Northstar, sem alterar os três anteriores |

Não migrar IDs dos cargos fixos por causa do texto. Não renomear cargos personalizados nem inferir poderes de palavras no nome de um cargo.

## Magos

### Escolas, classes e insígnias

Cinco escolas: Alteração, Conjuração, Destruição, Ilusão e Restauração. Cada membro tem no máximo um vínculo de escola. Arquimago e professores selecionam aluno/escola por ID; **apenas Arquimago retira a vinculação**. Não trocar silenciosamente uma escola já atribuída: retirar pelo Arquimago e depois atribuir, com auditoria das duas ações.

Cada atribuição entrega automaticamente uma insígnia real de `Vision of Skyrim II.esp`/Elemental Vision II, conforme `elemental-vision.json`. É vinculada: sem drop, troca, baú, roubo, venda, transformação que a remova ou perda por morte. Reconciliar reconexão sem duplicar; expulsão/retirada autorizada remove só a instância vinculada. Itens visualmente iguais adquiridos por outros meios não são propriedade da guilda. O adaptador de morte e todos os canais de inventário devem aplicar a mesma regra. Expulsão não remove classe/feitiços existentes por iniciativa deste módulo; apenas o vínculo e insígnia de permissão.

Keyword de servidor: `AlunoColegioWinterhold`. A ponte antiga para Classes está em `src/classes.js`; verificar a API atual do GameplayCore antes de ligá-la. Não confundir keyword dinâmica com adicionar KYWD num item ou facção vanilla.

Um professor ocupa no máximo uma cadeira de escola; não pode também ser bibliotecário, líder ou acumular cargos personalizados. Bibliotecários são múltiplos, mas igualmente exclusivos desses outros cargos. Ambos podem manter seu vínculo de escola. Um cargo personalizado chamado Bibliotecário não libera a função real.

### Biblioteca física

O blip minimalista no Arcanaeum abre a produção, sem abrir compartimento. Só membro atual abre a bancada. Gestão Y não abre automaticamente fabricação remota. A Biblioteca contém **Livros comuns** e, para bibliotecários, **Livros de magia**. Arquimago/professor/membro sem função de bibliotecário só recebe comuns; não enviar catálogo secreto para esconder no CSS.

| Operação | Acesso | Custo por unidade |
|---|---|---|
| Fabricar livro em branco | Qualquer membro atual | 5 papéis + 1 carvão |
| Fabricar tomo mágico | Bibliotecário nomeado | 5 papéis + 1 pedra da alma |
| Fazer cópia de assinado | Bibliotecário nomeado | 5 papéis + 2 septins |

O catálogo mágico abre **classe -> tomos**, com pesquisa dentro da classe, filtro de plugin, nome e descrição em pt-BR, escola/efeito/tier informativos. Só BOOK que ensina SPEL permitido pelas classes/facções do GameplayCore entra. Política local fixa a origem `efe7e4c...`; há 103 descritores SPEL e 12 classes nessa fotografia, e o catálogo privado histórico encontrou 104 tomos. Não fixar 104 como quantidade universal: reconstruir com registros vencedores do público. A busca de itens segue a ideia de descoberta/catálogo do painel-oficial; não importa poderes administrativos daquele projeto.

Prioridade das pedras: vazias menores primeiro, depois conforme lista configurada; não exigir o mod de leitura/mana retirado pelo usuário. Não alterar o aprendizado vanilla ou instalar esse mod como dependência. A fabricação usa sessão com nonce, revisão, duração configurada de 3 s, animação/progresso, validação final e transação de inventário única. Cancelar, fechar, afastar, morrer, desconectar ou perder acesso antes da entrega não cobra. Não conceder item no começo da animação.

### Livro autoral

Criar exemplar físico separado, nome curto inicial, páginas vazias. Abrir pelo inventário mostra **BookMenu nativo**, sem painel de Guildas/prévia. Primeiro leitor obtém autoria por comparação/troca atômica; somente ele edita até assinar. Enter alterna escrita/cursor; fora da escrita M1/M2 e teclas nativas mudam folhas. Não existe botão Nova página: avançar no rascunho pode acrescentar folha sob demanda, sem teto de páginas no design; paginar e persistir incrementalmente para não enviar texto ilimitado num pacote.

No rodapé do livro: Colocar nome e Assinar livro. Salvar texto confirmado antes de assinar; assinatura congela texto, autor e título. Reabrir preserva conteúdo; inventário mostra **só o nome escolhido da obra**. Autor também não edita depois. Obras diferentes não empilham; cópias da mesma edição assinada podem empilhar mantendo cada unidade transferível. Equipamento/extra data não pode colapsar identidades distintas num único BOOK base.

Posicionar livro oferece rotação/colisão de livro nativo e item físico único; colocar remove uma unidade do inventário e retirar devolve a mesma edição. Não criar cópia ao sair/reentrar da célula. Fechar, Esc, morte, perda de foco ou troca de instância libera controles e modo de digitação mesmo após falha do editor. Fonte nativa da folha preservada. `native/SkyGuildBooks.cpp` é fonte do adaptador, não binário universal pronto para todos os runtimes.

### Gestão, portas e baús

Visão geral: quantidade de membros, professores e bibliotecários; mensagem de liderança; cronograma de aulas no antigo cartão dos bibliotecários. Só Arquimago adiciona/remove aulas de escola, dia e horário; todos os membros consultam. Não mostrar legendas de exclusividade desnecessárias nas linhas de membros.

Portas do Colégio: **68 passagens / 86 referências na configuração**. Só Arquimago tranca/destranca individual ou todas. Uma passagem trancada impede nos dois sentidos, inclusive Arquimago/professor; destrancar pelo painel antes de atravessar. O manifesto tem referências originalmente indisponíveis que exigem tratamento seguro; contagem de cadastro não é contagem de REFR nativo disponível. Não ampliar para portas de toda Winterhold.

Quartos de estudantes foram retirados completamente. Nenhuma aba, proprietário, professor abrindo quarto alheio ou atribuição deve retornar. Preservar estoques antigos sem resgatar as regras. Dois compartimentos físicos ativos: **Baú do Arquimago**, líder atual apenas; **Baú Coletivo do Colégio**, qualquer membro atual. Sucessão usa o mesmo estoque. Log do coletivo somente no registro do Arquimago, depósitos/retiradas confirmados com quantidade antes/depois. O cofre monetário novo é independente desses compartimentos.

## Alquimistas

Ghostshelf Keep: 13 passagens/16 referências, baú coletivo e baú do Mestre, ponte elevadiça. Membros consultam informações e usam coletivo; só Mestre gerencia membros, preceptores, portas e ponte. Controle individual de portão precisa continuar possível sem trancar todo o mapa. Erguer/baixar ponte é uma operação separada da tranca; replicar geometria e colisão para todos e para quem chega depois. Não usar duas pontes visíveis simultâneas.

Vários Preceptores de Alquimia, sem bibliotecário nem professor por escola de magia. Craft de alquimia pertence às profissões; não criar catálogo de livros dos Magos nesta guilda. Keyword `AlunoGuildaAlquimistas`. Mod Ghostshelf e patch são dependências externas do mapa, não redistribuídos.

## Companions

Jorrvaskr e alojamentos existentes em Whiterun, sem estender à cidade inteira. 13 passagens/18 referências, coletivo na sede e baú do Arauto. Só Arauto administra portas e funções; compartilhado para todos os membros atuais, baú privado para líder atual. Sucessão mantém estoque. Não incluir vitrines/Underforge fora do catálogo.

Keyword `MembroGuildaCompanions`. **Sem aba Forja.** As receitas especiais da Skyforge são mostradas e finalizadas pelo sistema real de profissões, exigindo profissão **Ferreiro e filiação atual**; grau, estação, ingredientes e passos próprios continuam obrigatórios. O título Mestre Ferreiro não concede profissão automaticamente e não impede outro Ferreiro membro de usar receitas permitidas. Revalidar no catálogo, início e commit, inclusive se expulso durante o resfriamento. Não migrar as 12 receitas do protótipo como balanceamento oficial.

## Irmandade existente

Falkreath e Dawnstar: 18 passagens/21 referências combinadas; duas entradas ocultas precisam manifestação/interação do cliente e autoridade do servidor. Só membro atual recebe a resposta da Porta Negra. Tranca geral prevalece sobre conhecer a frase; controlar entrada e saída. Não conceder quests/facções vanilla indiscriminadamente. Um jogador que ouviu a frase e foi expulso não entra.

Cada sede tem coletivo e baú do Ouvinte, com estoques distintos. Mãe Noite: apenas Ouvinte próximo recebe uma das **200 frases originais**, sorteio sem repetição até esgotar o ciclo, ciclo persistente e intervalo mínimo de 1 s. Não vazar todas as falas ao cliente comum. São textos ambientais, sem áudio, contratos, vítima ou recompensa automática. Os novos portais/ritual não alteram essa exclusividade.

## Auditoria e sincronização comuns

Registros visíveis só ao líder da própria guilda, retendo nomes/IDs confiáveis no momento: “Ana (ID 42) nomeou Rui (ID 71) Bibliotecário do Arcanaeum”, escola anterior/nova, revogação, expulsão, porta individual/grupo, ponte, material e quantidade de fabricação, movimentação do coletivo e tesouro. Não registrar pedido recusado como alteração concluída. Retenção atual: 100 mais recentes no modelo e até 5.000 globais no JSON; produção deve arquivar/paginar sem tornar recibos econômicos descartáveis junto com o histórico visual.

Estados de permissões e modelos privados apenas ao dono; estado físico de porta/ponte/objeto aos observadores relevantes. Reconexão/stream-in reaplica estado atual sem repetir transação, efeito expirado ou fabricação. Não reter handles nativos entre mudanças de célula; executar UI/actor em atualização segura e respeitar o gerenciador de foco do Northstar.
