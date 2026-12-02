---
titulo: Guia completo de Reis e Lordes para continuidade
tipo: guia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-02
tags: [governos, entrega, ambiente-privado]
relacionados: [README.md]
---

# Guia completo — painéis de Reis e Lordes

Entrega de continuidade de 02/12/2026. Este guia é a referência de precedência do ZIP. A instalação privada foi EXCLUÍDA a pedido do proprietário. Código dos projetos e entregas foram preservados. Este ZIP contém implementação e documentação, não os saves, o cliente Skyrim, os mods comerciais ou os executáveis privados apagados.

## 1. O que abrir e em qual ordem

Leia este arquivo primeiro. A pasta acervo/02-sistemas/governos contém a especificação detalhada, matriz de permissões, economia, relatórios R23/R24 e limites de validação. referencias-tecnicas contém os contratos de programação. implementacao contém a suíte pública de referência R12 com o módulo de Casas atualizado ao código R24. exemplo-exclusivo-privado contém apenas o código do antigo bootstrap de laboratório, sem credenciais: ele NÃO é o backend oficial.

Os documentos históricos conservam suas datas. Onde houver texto antigo incompatível, prevalecem este guia, a especificação vigente em acervo e o código de implementacao/modules/sky-houses/src. Nenhum texto antigo que cite 40 membros autoriza esse limite: são 20.

## 2. Pré-requisitos para reconstruir o sistema

Prepare uma cópia isolada e legal do cliente/modpack e um servidor SkyMP compatível. Use Node 22 para o addon nativo da referência, ou a versão exigida pelo build oficial que seu dev homologar. O ZIP não recompila ou distribui o addon nativo.

Tenha o host Northstar e seu SDK compatível, mp.makeProperty/makeEventSource, perfis autenticados e recibos atômicos de inventário. Party/Trade fornece o InventoryJournal compartilhado. O diário não transforma os sistemas em um módulo único: Casas, comércio social, murais e tendas continuam independentes.

Antes de instalar, faça backup consistente do servidor, configurações, estado de Casas/bancos, SQL e diário. Não copie dados ou IDs do privado para produção. Feche o cliente para trocar renderizadores e pare o servidor para instalar código sem hot update suportado.

## 3. Passo a passo de instalação

1. Extraia o ZIP em uma pasta de trabalho. Confira SHA256SUMS.json antes de editar. Leia os guias já presentes em implementacao/docs e no README da suíte.
2. Integre os módulos necessários da pasta implementacao/modules ao host oficial. Preserve os demais módulos e seus dados. O módulo de Casas entra por modules/sky-houses/src/index.js; o host existente recebe a integração Northstar descrita em src/core-bridge.js.
3. Configure adminProfiles com os perfis persistentes reais dos administradores autorizados. Nunca use IDs de ator, conta ou valores enviados pelo navegador como prova de administração.
4. Configure o arquivo de estado persistente de Casas e mantenha o mesmo diário de inventário usado pelo host. Não crie um segundo diário para pagar os mesmos itens.
5. Faça o levantamento das nove agências no seu próprio modpack. Valide FormDesc, células, cofres exclusivos e âncoras. As configurações públicas desabilitadas não devem ser ativadas por cópia cega. reference-private-banks.json é fixture de testes, não mapa de produção.
6. Instale o renderizador de Casas e o serviço cliente Northstar pelos contratos em integrations/northstar do módulo e pelos guias da suíte. Preserve as rotas dos outros menus; TAB usa o Tween nativo, e Casas/Banco continuam telas CEF. O padrão visual atual usa Sovngarde, preto translúcido e filetes do Northstar.
7. Conecte a ponte de nomeação do painel ADM externo. Não adicione uma aba de administração ao painel do jogador.
8. Conecte Residências, autorização staff de Cyrodiil e fontes de negócios apenas pelos adaptadores de servidor. Esses serviços externos não surgem automaticamente ao instalar Casas.
9. Na raiz de implementacao, execute: node tools/test.cjs. Na entrega portátil, a referência é 462 aprovados e cinco testes opcionais de Tendas pulados. Casas tem 193 testes portáteis; os três testes de Bag do workspace separado não estão no pacote.
10. Suba o servidor de homologação, confira o registro de Casas no host e execute o roteiro da seção 15 com dois jogadores reais. Só depois faça implantação pública gradual.

## 4. Ponte do painel de administração

O painel ADM chama mp.__skyHouses.adminPanel.assign(actorId, dados) somente no servidor, a partir de evento autenticado. Veja o exemplo integral em referencias-tecnicas/INTEGRACAO-PAINEL-ADMIN.md. O objeto informa name, leader (Profile_ID), kind ('major' ou 'minor'), hold e city. Ao atualizar, envie também house, o identificador persistente retornado.

Casa Maior ocupa a capital de uma hold reconhecida e recebe Rei. Casa Menor ocupa um povoado válido e recebe Lorde; sua hold precisa ter Casa Maior reconhecida. Use o catálogo src/territories.js e as extensões homologadas, não strings de cidade inventadas. Nome de Casa tem até 48 caracteres e é separado da cidade: renomear a Casa não cria novo reino, tesouro ou reserva.

Reconhecimento deve usar a API, inclusive na sucessão. Alterar leader manualmente no JSON não incrementa o mandato do Lorde e não é uma integração válida. O antigo líder perde autoridade de líder; os membros e os bens da entidade são preservados conforme as regras do cadastro.

## 5. Casa Maior e cargos

A Casa tem no máximo 20 pessoas contando Rei, Mão, Juramentado e Responsável da Moeda. Há apenas um de cada cargo especial. Mão, Juramentado e Moeda não se acumulam entre si. Cargo criado com nome livre é apenas organizacional e não concede poderes especiais.

Rei vê Membros, Cargos, Mão do Rei, Guarda, Responsável da Moeda, Cidadãos, Território, Banco do reino e Registros. Só o Rei concede/revoga o Mão e vê essa aba. O próprio Rei não recebe um seletor de cargo comum em sua linha.

Mão administra a Casa, guarda, nomeação do Moeda, banco e registros, mas não concede/revoga ou remove a função de Mão. Não recebe a aba de registrar cidadãos. Juramentado administra toda a guarda, cargos, salários e anúncios oficiais, sem banco ou coleta de IPTU.

Moeda acessa impostos e banco, altera a taxa local e deposita no tesouro por padrão. Saque exige concessão própria da gestão; revogar ou substituir o responsável invalida a concessão anterior. O Moeda não vê a aba de nomeação de si próprio.

Membro comum ou cargo criado vê membros e território; pode sair voluntariamente. Funções especiais aparecem com seu título real e não com 'Membro', nem com seletor de cargo comum enquanto designadas. Mão, Juramentado e Moeda também podem sair; isso retira a designação e suas permissões. O líder deve transferir a liderança antes de sair.

## 6. Guarda e pagamentos

Guarda possui até 60 vagas em lista separada. Membro de Casa não pode ser guarda e vice-versa, exceto o Juramentado, que ocupa vaga em ambas. O perfil só pode pertencer a uma Casa/guarda segundo essas regras.

Rei, Mão e Juramentado convidam, removem, criam/apagam cargos de guarda, atribuem cargos e definem o salário de cada guarda. O Juramentado aparece destacado no topo. Apagar um cargo não expulsa o guarda nem apaga o salário: ele passa a Sem cargo.

Guarda comum vê apenas Guarda e pode sair por conta própria. Não pode alterar cargos ou salários. Rei, Mão, Juramentado e guardas têm autoridade para anúncios oficiais pela ponte de Murais; não se transfere a eles a coleta de impostos.

A cada 30 minutos reais, o valor exato configurado por guarda é debitado do tesouro e entregue ao inventário. Sem saldo suficiente ou com guarda offline, fica pendente. Os recibos impedem duplicação ao reconectar ou recuperar uma falha. Salário não gera crédito negativo no tesouro.

## 7. Casa Menor e painel do Lorde

Casa Menor tem 20 vagas incluindo Lorde e Mão do Lorde. O painel mostra Membros, Cargos, Mão do Lorde, Povoado, Lealdade, Baú da Casa e Registros conforme a função. Não tem guarda, banco institucional ou Responsável da Moeda na governança menor atual.

Lorde administra membros e cargos e nomeia/revoga seu Mão. Mão do Lorde gerencia membros, cargos, povoado, lealdade e registros, mas não nomeia o próprio cargo nem aloca o baú. Membro comum vê membros/povoado e pode sair. O Lorde continua podendo usar bancos pessoais públicos como qualquer jogador.

## 8. Lealdade e território

Lorde ou Mão do Lorde escolhe uma Casa Maior reconhecida para jurar lealdade. O primeiro juramento é imediato; o próximo só após 15 períodos completos de 24 horas reais. A contagem pertence à Casa, e não reinicia ao trocar Lorde ou reconectar. Repetir o mesmo juramento não reinicia o prazo.

O povoado aparece no Território do novo Rei e sai do anterior na mesma alteração persistente. Mostra Casa, cidade e Lorde. A hold geográfica não muda, nem são transferidos automaticamente membros, comércios ou guarda. Consulte allegiance.hold para vínculo político, preservando house.hold como localização física. Atividades e comércios usam a cidade física cadastrada, não todas as cidades de uma hold.

## 9. Baú do Lorde e sucessão

Há UMA reserva de itens por Casa Menor com um ponto flutuante. O Lorde escolhe atendimento público ou privado. Público permite depósito e retirada a jogadores próximos; privado é exclusivo do Lorde atual, inclusive frente ao Mão do Lorde. Isso não equivale a dois inventários separados.

O Lorde confirma a localização uma vez no mandato. Não remove o baú pelo painel. Trocar efetivamente de Lorde permite ao sucessor realocar UMA vez o mesmo armazenamento, conservando descritor, itens, quantidades e variantes. Renomear não libera movimentação; retornar um antigo Lorde constitui novo mandato. A revisão do mandato precisa ser persistida pela API administrativa.

## 10. Nove bancos, tesouro e taxas

Cada uma das nove holds tem uma agência pública própria. Qualquer jogador pode abrir sua conta em qualquer agência. Contas são separadas por jogador e agência: dez septims em Whiterun não aparecem em Solitude.

Use locais públicos nobres junto a escrivaninhas, com interação flutuante e afastados de portas; não é necessário um baú visível. O Rei confirma a primeira posição da agência a seus pés, com posição validada pelo servidor. Depois ela fica fixa PARA SEMPRE naquela agência, inclusive se trocar o Rei. Não há remoção ou realocação pela realeza. Agência já alocada conta como fixada.

O tesouro pertence à Casa Maior. Depósitos/saques ficam no banco presencial, com campo de quantidade próprio, separado do banco pessoal. A aba Banco do reino do painel de Casas é informativa e permite o ajuste da taxa; não transfere dinheiro à distância.

Rei e Mão depositam e sacam. Moeda deposita por padrão e só saca com concessão. Membro, guarda, Juramentado e Lorde não recebem acesso ao tesouro real por esses cargos.

A taxa do reino é um inteiro de 0 a 1.000.000 septims por conta, não uma porcentagem sobre cada depósito. Rei, Mão e Moeda podem alterá-la. A cada 24 horas reais completas, contas pessoais com saldo positivo pagam até seu saldo disponível e o tesouro recebe a receita. Alterar o valor não adianta nem reinicia o relógio; zero também avança o ciclo.

Cyrodiil é uma taxa institucional independente por hold, definida somente por staff autorizada no sistema externo. Rei/Mão apenas a consultam. É debitada do tesouro a cada 24 horas reais e pode deixá-lo negativo. Na interface, apresente taxa e dívida normalmente, sem explicar o mecanismo interno de remoção monetária.

Depósitos no tesouro e receitas de taxas amortizam a dívida. Saldo devedor é contábil: nunca crie pilhas negativas de Septims. Saques e salários exigem saldo disponível. Sem carimbo temporal antigo confiável, iniciar o ciclo seguro em vez de inventar cobranças retroativas.

## 11. Tributos do Banco de Cyrodiil

Somente o Rei contrata ou quita, presencialmente no banco do próprio reino. Há um contrato aberto por reino e o tesouro precisa estar não negativo para novo empréstimo. O principal entra no tesouro, não na conta pessoal.

- 15.000 septims: 30% fixos = 4.500 de juros; total 19.500; prazo de 14 dias reais.
- 30.000 septims: 40% fixos = 12.000; total 42.000; prazo de 21 dias reais.
- 60.000 septims: 50% fixos = 30.000; total 90.000; prazo de 30 dias reais.

Mostre principal, juros, total e vencimento antes de confirmar. Os juros não são compostos; não há multa adicional, parcelas ou renegociação implementadas. Há quitação integral antecipada. No vencimento, o total é debitado e pode negativar o tesouro. Receitas posteriores amortizam a obrigação. requestId e recibos impedem contratar/pagar duas vezes por repetição.

O planejamento de outro projeto prevê autorização ADM adicional para crédito. Essa trava não existe no código candidato atual e precisa ser conciliada antes do público; não anunciá-la como implementada.

## 12. Cidadania e compra de residências

Só o Rei registra/remove cidadãos por Profile_ID. A lista é ilimitada e independente de Casa, guarda ou cargo; o cidadão pode ser apenas um jogador regional. Cidadania não concede o painel ou função administrativa.

Comprar residência exige sete dias reais completos como cidadão da hold. O adaptador revalida isso antes do débito e na confirmação da compra, protegendo contra mudança de cidadania durante a transação. Não modificar o repositório de Residências: conectar o wrapStore/beforeInstall pelo lado de Casas.

As compras do antigo piloto privado ficaram DESATIVADAS. A posse de Breezehome foi uma fixture montada para testar IPTU, não uma compra real. Homologar cadastro, preços, banco SQL, chaves e armazenamento antes de habilitar compras para moradores reais.

## 13. IPTU e Responsável da Moeda

O morador paga em Propriedades. Residências 0.5.3 mantém período de 15 dias reais e parcela de 10% do preço base em septims, arredondada para cima. O Moeda nomeado recolhe SOMENTE pagamentos já quitados, com E na entrada cadastrada da residência da sua cidade. Rei, Mão, Juramentado, guardas e jogadores comuns não coletam na configuração atual.

Os septims vão para o inventário do Moeda. Não há segundo débito do morador nem depósito automático no tesouro. O coletor deve depositar depois, presencialmente no banco. Coleta não concede entrada, posse ou acesso a baús da residência.

Instalação pública: aplicar as migrações originais de Residências e migrations/001_residence_inventory_payouts.sql de Casas na base correta; fornecer db.getConnection, conexões transacionais, identidade oficial exata de personagem e bloqueio real de cargo/jurisdição. Montar o slot official-cities.cjs pelo contrato, preservar o upstream e ligar configureAetheriusInventory. O worker só entrega obrigações confirmadas no COMMIT e marca o recibo após a entrega nativa.

Pagamento, baixa e fila precisam ser idempotentes. Falha SQL após crédito nativo deve reconciliar pelo diário, sem duplicar. Offline ou personagem diferente mantém a entrega pendente. Todos os escritores de cargo devem respeitar a trava de autoridade até COMMIT. O antigo bootstrap privado de um processo não substitui esse contrato distribuído.

## 14. Registros, segurança e organização do código

Na Casa Maior, apenas Rei e Mão veem Registros; na Menor, Lorde e Mão do Lorde. Registrar autor, função quando disponível, ação, alvo, valores, data e hora para convites, entradas, saídas, remoções, nomes/cargos, nomeações, guarda, salários, taxas, tesouro, cidadania, lealdade, bancos, baús e arrecadação. A auditoria precisa sobreviver à saída ou renomeação de jogadores.

O navegador envia intenção, não autorização. Toda ação revalida sessão, Profile_ID, cargo vigente, território, morte/estado, proximidade e token de atendimento. Trocar de função com menu aberto retira os poderes imediatamente. Evitar tratar actorId como identidade persistente. Ações inválidas não alteram estado, inventário ou prazos.

Mapa de fontes: system.js trata Casa e permissões; runtime.js expõe ações/modelos; ui.js e client.js tratam interface/controles; core-bridge.js liga SDK; bank.js/finance.js/payroll.js/loans.js tratam economia; bank-points.js fixa agências; lord-chest.js preserva reservas/mandatos; allegiance.js trata lealdade; citizenship.js/residence-citizenship.js tratam os sete dias; aetherius-residences.js/residence-inventory.js tratam IPTU; records.js registra alterações. Consulte os arquivos efetivos e testes incluídos.

## 15. Roteiro obrigatório de homologação

1. Criar Casa Maior e Menor pela ponte ADM autenticada. Conferir nome, hold, cidade, sucessão e perda imediata da autoridade antiga. Testar limite 20 incluindo funções especiais.
2. Para Rei, Mão, Juramentado, Moeda, membro, cargo comum, guarda, Lorde, Mão do Lorde e membro menor, conferir abas e também enviar ações proibidas diretamente ao servidor. Botão escondido não prova autorização.
3. Criar/apagar/atribuir cargos, convidar/aceitar/recusar, remover e sair. Trocar os três cargos especiais, tentar acumular funções e confirmar retirada das concessões antigas.
4. Conferir guarda 60, exclusão Casa/guarda com exceção do Juramentado, salário exato em 30 minutos, offline, tesouro insuficiente e reconexão sem pagamento duplo.
5. Em duas agências, depositar dez em uma e provar que a outra continua com zero. Testar valores inválidos, sessão expirada, afastamento, troca de personagem e duas operações simultâneas.
6. Depositar/sacar tesouro por Rei/Mão/Moeda, conceder/revogar saque do Moeda e verificar efeito imediato. Exercitar 24 horas, zero, troca de taxa sem reinício, dívida negativa e amortização.
7. Contratar cada plano de tributo, conferir total/prazo, recusar segundo contrato, repetir requestId, quitar e simular vencimento em base de teste. Nunca adiantar o relógio do servidor público para testar.
8. Alocar agência uma vez; tentar mover/remover e trocar Rei. Ela deve ficar fixa. Alocar baú, guardar item com variante, trocar Lorde, mover uma vez e conferir conteúdo idêntico. Renomear não libera outro movimento.
9. Jurar lealdade, recusar troca antes de 15 dias, aceitar depois e conferir os territórios dos dois Reis. A geografia e os negócios não mudam de cidade.
10. Registrar cidadão, recusar compra antes de sete dias, aceitar depois e testar revogação durante a transação. Homologar as duas moedas somente com backends reais disponíveis.
11. Pagar IPTU, recusar coleta por cargos indevidos e fora de distância, coletar pelo Moeda e conferir dinheiro no inventário. Repetir E, desligar o worker, perder confirmação SQL, reconectar e comprovar conservação. Depositar no tesouro em ação separada.
12. Conferir Registros completos, rolagem do banco/tributos, H/TAB/ESC, cursor, câmera, personagem parado com painel aberto e retorno dos controles ao fechar. Repetir com Bag, Morte, Party/Trade e Murais carregados.
13. Reiniciar e reabrir ambos os clientes. Conferir persistência e recuperação. Usar IDs de fixture explicitamente reservados e sem histórico: um save inválido pode fazer a alocação automática reutilizar um ID antigo.

## 16. Evidência anterior e estado atual

Antes da exclusão, Casas passou em 196 testes no workspace; a suíte portátil tinha 462 aprovações e cinco pulos opcionais. Houve 12 perfis/123 vistas de interface em navegador com autoridade nativa. IPTU passou em 31 testes PostgreSQL upstream e 13 cenários nativos/SQL; no servidor principal, o gancho de porta entregou 500 ao Moeda fictício sem duplicação. As nomeações originais foram conferidas após remover a função temporária.

Isso não certificou cliente humano ou servidor público. Havia 139 transações antigas pendentes e saves inválidos, que não foram restaurados. O ensaio inicial que reutilizou um slot inválido foi retirado; os seguintes usaram IDs reservados. Esses dados privados foram apagados com a instalação, a pedido do proprietário. Não recriar um mundo novo fingindo que os inventários antigos foram recuperados.

Os cabeçalhos do Acervo também foram regularizados: 91 ausentes, 15 README e três títulos YAML; CI aprovado no commit 4272af8. A documentação atualizada continua no Acervo Aetherius, apenas em Markdown. Código, ZIPs, credenciais e saves não são publicados ali.

## 17. Recuperação, rollback e próximos passos

Este ZIP reconstrói o código e a especificação, não o ambiente apagado. Para novo laboratório, preparar cliente/modpack e build SkyMP compatíveis, configurar banco SQL e contas oficiais, instalar os módulos e executar a homologação acima. Não restaurar automaticamente os antigos caminhos privados.

Para rollback após movimentação econômica, parar servidor e restaurar um conjunto coerente de código, SQL, estado e diário de inventário. Guardar os recibos novos; voltar apenas o código ou refazer depósitos manualmente pode duplicar ou perder valores. Validar a recuperação primeiro em cópia isolada.

Os demais sistemas criados continuam em seus projetos próprios: Morte, Party/Trade e apresentação, Roubo, Bag/Inventário, Murais/Livros, Tendas, Guildas, Sync/Conjuração e Transformações. Sua instalação privada compartilhada foi removida; cada entrega tem seu próprio contrato e limites de validação. Não interpretar o sucesso de Casas como homologação pública de todos eles.
