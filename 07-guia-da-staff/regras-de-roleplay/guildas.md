---
titulo: Guildas de Magos Alquimistas e Companions
tipo: guia-staff
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-17
tags: [staff, guildas]
fonte_tecnica: [../../02-sistemas/guildas/README.md]
relacionados: [../progresso.md]
---

# Guildas de Magos, Alquimistas e Companions

## 17/12 — O que mudou nas guildas (pacote para o servidor oficial)

### Em uma frase
As guildas ficaram prontas para ir ao servidor oficial: os líderes cobram tributo de cada região, os Ladrões ficam sabendo por onde passa a carroça com o dinheiro, e tudo no jogo funciona apertando E nos objetos.

### Como funciona
- **Tributos por região:** o líder dos Magos, dos Alquimistas ou dos Companions escolhe quanto cada uma das 9 regiões paga por semana (por exemplo, Whiterun 3.000 e Winterhold 1.000). Só o líder vê essa aba.
- **Em débito:** se uma região não paga na semana, ela aparece em vermelho para o líder, como "Whiterun em débito".
- **Quem paga:** quem paga é a Guarda, que leva o baú de tributos de carroça.
- **Carroça valiosa:** 3 minutos depois que a carroça sai, todos os Ladrões recebem um aviso no canto do jogo dizendo **só a região** onde ela está. O aviso se repete a cada 10 minutos, 3 vezes no total.
- **Portas das sedes:** destrancada, qualquer pessoa passa; trancada, ninguém passa, nem o líder. O covil das Bruxas é só das Bruxas.
- **Tudo por E:** livros, baús, bancadas e o cofre dos Ladrões funcionam apertando E no objeto. Não aparecem mais textos flutuando na tela.
- **Bruxas:**
  - O livro "Manuscritos de Namira", no fundo do covil, faz livros em branco e leva de volta para cima.
  - Quem cai no poço de sacrifício morre na hora e volta como fantasma no cemitério mais perto.

### Exemplo prático
> O líder dos Companions cobra 3.000 de Whiterun. A Guarda de Whiterun sai com a carroça. Três minutos depois, todos os Ladrões leem "Corre um boato: uma carroça valiosa circula pela região de Whiterun." Se a carroça entregar, Whiterun sai do débito.

### Tabela rápida
| Item | Valor | Observação |
|---|---|---|
| Regiões que pagam tributo | 9 | Uma cobrança por semana em cada |
| Guildas que recebem tributo | Magos, Alquimistas, Companions | Só o líder vê e retira |
| Primeiro aviso da carroça | 3 minutos após a partida | Depois a cada 10 minutos |
| Quantas vezes o aviso aparece | 3 | Diz só a região |
| Peso de cada baú da sede | 300 | Baú do Líder também |
| Guildas e facções no painel | 14 | Orcs e Lobisomens sem sede |

### Perguntas comuns de jogadores
- **Por que não consigo entrar na sede?** A porta está trancada pelo líder. Destrancada, qualquer um entra (menos no covil das Bruxas).
- **O aviso diz quem leva a carroça?** Não. Diz só a região.
- **Posso entrar em Stendarr e na Dawnguard ao mesmo tempo?** Não. Só uma facção de caça, e só personagem normal (não vampiro, lobisomem ou bruxa).

### O que a Staff pode e não pode fazer
- Pode nomear e trocar o líder de uma guilda pelo painel da Staff.
- Não define tributo nem tranca portas: isso é do líder da guilda.
- Não dá itens fora do sistema: qualquer entrega passa pelo registro de inventário.

### Quer o detalhe técnico?
Veja a [entrega para o servidor público](../../02-sistemas/guildas/entrega-publica-2026-12-17/README.md).

<!-- GUILDAS-R43-3-2026-12-07 -->
## 07/12 — Irmandade: execução furtiva e Manto das Sombras (privado)

Ainda só no servidor privado. Não prometa no público antes da liberação.

- **Execução furtiva:** só membro da Irmandade, agachado, pelas costas e com adaga. Mata na hora, com a animação vanilla vista por todos por perto. Uma por hora por assassino; fora disso, o golpe é normal.
- **Manto das Sombras:** membro da Irmandade que agacha fica invisível para todos por até 5 minutos. Qualquer ação além de andar agachado o revela; atravessar porta de carregamento não. Recarga de 1 hora, sem aviso de tempo.
- **Como perceber um assassino invisível:** mãos negras pequenas no chão, uma por passo, que somem em cerca de 5 segundos. Elas são a pista legítima: não trate quem as segue como metagaming.
- **Só o assassino** vê a tela turva e ouve sussurros. Outros jogadores não ouvem nada.
- **Sacramento Negro:** custa uma adaga de ferro (não é gasta) e 50 septims, que vão para os Tributos da Irmandade. Só líder e Ouvinte veem e retiram. O ritual no chão some em 10 minutos.
- **Baú do Ouvinte:** só o líder e o Ouvinte atuais abrem.

[Detalhes](../../02-sistemas/guildas/irmandade-r43-3-2026-12-07.md).

<!-- R40-2026-12-05 -->
## R40 — Brasões e estandartes

Os painéis privados receberam brasões limpos e cores discretas nos tecidos. O funcionamento de guildas, portas, baús e Mãe Noite continua o mesmo. [Estandartes das Casas](../estandartes-das-casas.md): líder/Mão editam, enquanto bandeiras físicas no cenário e nas costas ainda não estão liberadas. Não anunciar essa parte como concluída.

<!-- R39-2026-12-05 -->
## 05/12 — Ritual e avisos R39 no laboratório

Qualquer jogador com os materiais pode montar o Sacramento Negro pela Construção e assinar um pedido. Somente líder e Ouvinte ouvem o chamado e leem o bilhete. A cada login, se ainda houver pedido pendente, são avisados novamente. No caixão: E recebe; R oferece recusa definitiva com confirmação. Apenas abrir ou folhear não retira o pedido. Oradores não ouvem a Mãe Noite.

Avisos comuns como Livro criado ficam no canto superior direito. Voz e legenda da Mãe Noite continuam separadas. Painéis mantêm funções, com emblemas Northstar detalhados e estandarte animado. [Guia completo](../../02-sistemas/guildas/ritual-bilhetes-e-estandartes-r39.md). Instalado e testado por automação/ensaio nativo no privado; conferência visual humana e servidor público ainda pendentes. Não prometer teleporte, assassinato ou recompensa automáticos.

**Falas privadas da Mãe Noite:** as gravações agora variam nas interações, sem repetir a anterior nem cortar a que está tocando. Só o líder e o Ouvinte nomeado ouvem e leem a legenda. Oradores, outros membros e jogadores próximos não recebem a fala. Revogar a autorização interrompe áudio e legenda. O aviso de contrato só anuncia um contrato existente; as respostas das portas não mudam.

**Oradores — cinco vagas:** o líder da Irmandade nomeia e revoga Oradores em **Cargos principais**. A tela mostra quantas vagas estão ocupadas; não aceita um sexto titular. Revogar ou remover o membro libera a vaga. Oradores continuam sem acesso à Mãe Noite, salvo se tiverem também uma função que já autorize ouvi-la.

**Avisos e falas:** os avisos das Guildas passam a aparecer como mensagens do próprio jogo no canto superior direito. A Mãe Noite usa voz e legenda do jogo, sem uma legenda sobreposta do painel. Essa apresentação já está instalada no privado; a conferência visual nova aguarda o jogo aberto. A regra da porta continua sem missão adicional.

**Porta da Irmandade:** somente o vínculo atual definido no painel deve liberar a resposta correta no diálogo normal. Não há missão adicional, objetivo ou estágio para isso. A entrada continua revalidada no servidor. [Revisão sem missão e aceite atual](../../02-sistemas/guildas/irmandade-nativa-e-ouvinte-2026-12-04.md).

**Regra atual de 04/12:** o líder nomeia ou revoga um Ouvinte separado. Apenas os dois ouvem a Mãe Noite; o Ouvinte não ganha gestão de membros, cargos, baú do líder ou trancas. A resposta certa deve aparecer no diálogo normal da Porta Negra somente para membros. [Estado e testes privados](../../02-sistemas/guildas/irmandade-nativa-e-ouvinte-2026-12-04.md).

**04/12 — teste privado da Mãe Noite:** o líder e o Ouvinte nomeado recebem o chamado dublado e legendado quando há contrato na fila; os detalhes ficam na aba Mãe Noite e o recebimento exige estar perto de um dos dois caixões. Outros membros não ouvem nem recebem os detalhes. O som agora é nativo; usa gravações existentes e não diz nomes novos. O contrato demonstrativo não paga recompensa. No privado H1 há quatro painéis: Magos, Alquimistas, Companions e Irmandade. As respostas corretas foram vistas e escolhidas nas duas portas. Houve queda ao carregar Dawnstar; a travessia continua em reteste. Ritual e liberação pública dependem de integração/aceite. [Guia](../../02-sistemas/guildas/mae-noite-voz-contratos-2026-12-04.md).

## Resumo

**Entrega atual 30/11:** painéis com kdu, origem Melekyy. [Guia completo](../../02-sistemas/guildas/entrega-dev-2026-11-30/00-leia-primeiro.md). Pedidos novos ainda não liberados ao público: a Staff não deve prometer portais, ritual, lavagem ou tributos funcionando antes do aceite. As notas históricas abaixo não substituem o guia vigente.

Melekyy desenvolve os três grupos. A R31 privada acrescenta a sede dos Alquimistas e os livros comuns dos Magos; tomos/classes ficam só com bibliotecários. Quartos continuam retirados. A inicialização e a conexão foram aprovadas nos testes em uma cópia isolada; testes no Skyrim ficam com o dev e a liberação oficial continua pendente.

**R30 privada em 17/11:** gestão de quartos retirada. O Arquimago mantém trancar/destrancar portas do Colégio, conforme esclarecimento do dev. Baú físico do cargo reposicionado e coletivo preservado, sem perder conteúdos. Os testes no Skyrim são feitos pelo próprio dev; não há novo aceite visual.

## Quem pode fazer o quê

| Função | Permissões |
|---|---|
| Staff autorizada | Nomeia ou retira os líderes pelo sistema administrativo conectado |
| Líder de cada guilda | Convida/remove membros, organiza cargos e nomeia/revoga funções |
| Arquimago | Também controla todas as portas do Colégio, retira escola e altera o cronograma |
| Mestre Alquimista | Também controla portas e ponte de Ghostshelf e usa o baú particular da liderança |
| Professores dos Magos | Definem escola de membros sem vínculo; não gerenciam quartos |
| Bibliotecários dos Magos | Abrem a Biblioteca e fabricam tomos na bancada |
| Aluno/membro comum | Consulta seu painel, cronograma e informações permitidas; usa o baú coletivo |

Na sede dos Alquimistas, membros e professores passam pelas portas destrancadas e usam o baú coletivo. Só o Mestre tranca/destranca uma passagem ou todas e ergue/baixa a ponte, pela aba **Portas e ponte** ou pelo controle próximo. Porta trancada bloqueia inclusive o Mestre até ele destrancar pelo painel. O baú particular acompanha o cargo, com os itens permanecendo nele. O histórico do coletivo fica nos registros dos Alquimistas, acessíveis ao Mestre. [Detalhes da sede](../../02-sistemas/guildas/alquimistas-ghostshelf.md).

O Arquimago convida pelo **ID do jogador** no campo de Membros. A entrada exige aceitar o convite. O membro não sai sozinho; o líder precisa removê-lo. Cargo com nome especial não dá poderes de gestão. Professor e bibliotecário dos Magos não acumulam um ao outro, liderança ou cargos extras. Cada professor ocupa uma escola; o vínculo pessoal de escola é separado.

## Os três grupos

- **Magos:** azul, liderados pelo Arquimago. Cinco professores, um por Alteração, Conjuração, Destruição, Ilusão e Restauração. Podem existir vários bibliotecários.
- **Alquimistas:** verde musgo, liderados pelo Mestre Alquimista. Podem existir vários professores alquímicos; não há bibliotecário.
- **Companions:** marrom escuro, liderados pelo Chefe Mercenário. Podem existir vários instrutores e um Forjador Mestre. A forja configurada é exclusiva do Forjador Mestre.

## Escolas e insígnias

Em **Y → Professores**, professor ou Arquimago seleciona um membro sem escola e define seu vínculo. Só é permitida uma escola por pessoa. Só Arquimago retira o vínculo; para mudar de escola, retire antes.

O membro recebe a insígnia correspondente do Elemental Vision II quando seu inventário estiver disponível. Não pode descartar, guardar, dar, trocar ou deixar roubar. A insígnia permanece na morte. Retirada da escola ou expulsão encerra o vínculo e remove o item pelo sistema de inventário. Essas proteções precisam estar integradas ao sistema de morte do servidor oficial.

## Biblioteca

Todos os membros dos Magos podem abrir a bancada do Arcanaeum e fabricar livros em branco na Biblioteca por **5 papéis e 1 carvão**. Só bibliotecários veem as classes e os livros de magia. O Arquimago sem função de bibliotecário também fica apenas com os livros comuns. Fora da bancada não aparece a fabricação.

O livro comum abre pelo inventário: primeiro leitor pode escrever, dar título e assinar. Depois da assinatura, ninguém altera o texto. Não há prévia no painel nem botão Nova página. Só bibliotecário pode fazer cópia de obra assinada, por **5 papéis e 2 septins**. A conferência de câmera/cursor/páginas no Skyrim continua com o dev.

Primeiro escolha a classe; dentro dela aparecem os tomos autorizados. A base privada atual tem 104 tomos em 12 classes. Há busca, filtro de plugin e indicação de classe, categoria e efeito. Nomes/descrições estão em português no painel; o nome do item no inventário continua dependendo do plugin.

Cada tomo custa **5 papéis e 1 pedra da alma**, vazia ou preenchida. Pedras menores são usadas primeiro. O lote leva **3 segundos**, com progresso e animação. Cancelar, fechar, afastar-se ou perder a função interrompe; os materiais só são cobrados ao concluir com entrega validada. Os tomos seguem a leitura normal do jogo.

## Portas do Colégio

Somente o **Arquimago** mantém a aba de trancar/destrancar portas, uma por vez ou todas. A tranca vale dos dois lados, inclusive para ele. São 68 passagens; professores, bibliotecários e alunos não controlam as trancas gerais.

**O sistema de quartos foi retirado.** Não há aba Quartos, atribuição de aluno, professor administrando quartos nem baú particular por quarto. Não existe mais a restrição de septins dos quartos. Os móveis e seus conteúdos foram preservados e voltam às regras normais do jogo, respeitando as trancas gerais do Arquimago.


## Baú do Arquimago e baú coletivo

Na lateral dos aposentos, o **Baú do Arquimago**, um baú físico reposicionado com seus pertences preservados, só permite abrir/depositar/retirar a quem ocupa o cargo. Ao trocar o líder, o sucessor acessa o mesmo conteúdo. Professores e bibliotecários não ganham acesso a esse baú.

No Arcanaeum, a estante indicada é o **Baú Coletivo do Colégio**. Todos os membros atuais dos Magos usam o mesmo estoque: aluno, professor, bibliotecário e Arquimago. Externos e expulsos não acessam. É preciso estar perto e na mesma área.

Em **Registros**, somente o Arquimago vê quem depositou ou retirou, com nome e ID, item, quantidade, horário e quantidade anterior/final no baú. O log confirma a movimentação pelo servidor; pedidos recusados ou sem transferência não viram depósito/retirada. Começa na ativação do log, sem recuperar movimentos antigos. Faz parte do limite de 100 registros recentes exibidos por guilda e 5.000 guardados no sistema.

## Cronograma e registros de gestão

O cronograma fica na **Visão geral**, no lugar do antigo cartão com nomes de bibliotecários. Só Arquimago adiciona/remove aula, escolhendo escola, dia da semana ou data e horário de Brasília. Membros consultam. Não há avisos automáticos. O contador mostra o total de bibliotecários; a aba Cargos permanece.

Os registros de gestão são exclusivos do líder: nome e ID de quem agiu e de quem foi afetado, função/cargo/escola/quarto, substituições e antes/depois quando aplicável. A remoção de um membro é registrada. Os nomes históricos não desaparecem quando a pessoa é renomeada ou removida.

## Perguntas comuns

- **Livros em branco estão disponíveis?** Foram reativados na R31 privada, com a receita e as permissões acima. Inicialização e conexão passaram numa cópia isolada; o teste visual no Skyrim ainda será feito pelo dev.
- **Conjuração faz parte de Guildas?** Não. Tem projeto/runtime próprios e não é instalada pelo pacote de Guildas.
- **Já foi homologado no oficial?** Não. Testes automatizados, bots nativos e um cliente privado dão evidências diferentes de dois jogadores reais no servidor de destino.
- **Pode instalar em qualquer SkyMP sem conferir nada?** Não. O dev precisa conectar inventário, morte, Staff e Classes e conferir mods/ordem. O instalador recusa a versão completa quando faltam recursos.

## Referências técnicas

- [Escopo completo](../../02-sistemas/guildas/escopo.md)
- [Instalação e checklist multiplayer](../../02-sistemas/guildas/integracao-skymp.md)
- [Validação e pendências](../../02-sistemas/guildas/validacao-skymp.md)

## Companions e Irmandade — R32 em preparação

No painel dos Companions, o Arauto cuida das portas de Jorrvaskr e dos cargos. Qualquer Companheiro atual fabrica os itens especiais junto da Skyforge com os ingredientes indicados; só o Arauto abre o baú particular. O coletivo é de todos os membros. Não há livros nessa guilda.

Na Irmandade, o Ouvinte controla Falkreath e Dawnstar. Membros recebem a resposta certa quando interagem perto da Porta Negra, mas a passagem precisa estar destrancada. Cada sede tem um coletivo e um baú exclusivo do Ouvinte. Somente ele ouve a Mãe Noite; são 200 textos ambientais, sem contratos/recompensas nesta fase.

A revisão de nomes usa Arquimago, Mestre Alquimista, Arauto e Ouvinte, além dos nomes próprios das funções. Cargos criados continuam exatamente com seus nomes; nomes novos não dão permissões novas. Instalação/carga completa em preparação; os testes no Skyrim ficam com o dev.

## Regras atuais para atendimento

- Líderes: Arquimago, Mestre Alquimista, Arauto, Ouvinte; Ladrões terá Mestre da Guilda e vários Contrabandistas. Nomear pelo ID do jogador; não pedir profile. Só líder gerencia cargos e remove membros.
- Magos: qualquer membro fabrica livro comum na bancada; só bibliotecário vê/fabrica magia e faz cópias. Bibliotecário não pode ser professor/líder; professores também não acumulam outros cargos, além da escola. Só Arquimago retira escola e controla todas as portas. Quartos não voltam.
- Companions: não tem aba Forja; itens especiais são da profissão Ferreiro e exigem filiação atual. Ser Companion ou Mestre Ferreiro por título não concede profissão.
- Planejado para Irmandade: portais às nove capitais e Sacramento que chama um único assassino; quem está a 5 m vê tela escura por 10 s e “Você não se sente muito bem”. Mãe Noite continua só para Ouvinte.
- Planejado para Ladrões: membro joga roubados no cofre pela porta fechada; só líder/Contrabandista abre e retira sem marca. Gazua custa 5 minérios de ferro. Não há recompensa monetária de depósito ativada.
- Planejado para Magos/Companions/Alquimistas: guarda paga tributo exato na entrada, por reino, a cada sete dias com atraso acumulado; só líder movimenta tesouro. Pagamento não dá entrada na sede nem saque ao guarda. Carroça/greve continuam decisões separadas.
- Nova construção no L servirá ao ritual e acampamentos; acampamento continua exigindo grupo. Não cobrar materiais em prévia cancelada.

## 04/12 — Facções no privado R35

Sete painéis de gestão novos no privado: Stendarr, Dawnguard, Mão de Prata, Ladrões, Vampiros, Bruxas e Lobisomens. Somam onze com as quatro guildas anteriores. Filiação/cargo não dá maldição, poder ou pelagem. O líder gerencia membros/cargos; os Contrabandistas nomeados pelo Mestre dos Ladrões só recebem a atribuição do cofre. Membros entregam itens roubados na porta fechada; somente Mestre/Contrabandistas retiram na tesouraria. Retirada limpa apenas a quantidade confirmada, não rende dinheiro extra. Trocas/baús preservam a marca; largar itens marcados está bloqueado por faltar rastreador de referência neste host. Não anunciar ícone de roubado nativo ou funcionamento universal de itens de missão sem os adaptadores correspondentes. Testes com três bots passaram; conferência no Skyrim e público não concluídos. [Detalhes](../../02-sistemas/guildas/faccoes-privado-r35-2026-12-04.md).

## 05/12 — Sedes e E nativo privados

Dawnguard no Forte, Vampiros no Castelo Volkihar, Stendarr no Salão dos Vigilantes e Mão de Prata na Rocha da Forca. Coletivo exige membro atual; privado exige líder atual. Ladrões só entra quem está no painel. Portas Negras e caixões usam E do jogo, sem dica ou painel sobreposto; respostas e voz/legenda para líder/Ouvinte foram preservadas. O atalho inativo vanilla não foi forçado. Não prometer teste humano ou liberação oficial; [estado R36](../../02-sistemas/guildas/sedes-e-visual-r36.md).
