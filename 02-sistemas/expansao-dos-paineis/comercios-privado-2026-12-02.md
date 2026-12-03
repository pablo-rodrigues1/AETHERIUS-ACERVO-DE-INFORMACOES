---
titulo: Comércios derivado do Residências de Mirak - laboratório privado
tipo: referencia
status: ativo
fase: em-teste
responsaveis: [Melekyy]
atualizado: 2026-12-03
tags: [comercio, privado, residencias, funcionarios]
relacionados: [comercio-empresas-e-profissoes.md, diario.md, ../residencias/README.md, ../governos/README.md]
---

# Comércios — implementação privada de testes

## Estado atual — privado 0.3.0, 03/12/2026

Esta seção substitui os limites das etapas históricas abaixo **somente no laboratório privado**. Não altera o planejamento oficial COMÉRCIO de koy nem comprova implantação pública.

- Comércios mantém até cinco funcionários com estoque individual, incluindo permissão para os cinco. Residências conserva cinco pessoas, até dois familiares. O repositório original de Mirak/eksmurf continua sem alterações.
- Compra inicial, revenda e retomada agora exigem sete dias reais completos de cidadania concedida pelo Rei, na hold correspondente, e imóvel na capital. Verificação autoritativa antes da reserva e no commit, inclusive nas rotas comerciais antigas. Propriedades existentes preservadas; nenhum cadastro do jogador foi retroagido.
- Comércios passa a seguir o IPTU residencial: 10% do preço base cadastrado, arredondado para cima, por 15 dias reais; sem antecipação. Primeira parcela vencida invalida anúncio; duas suspendem acesso; três disponibilizam para retomada. O valor base é cadastrado pela staff, sem editor de IPTU no painel do Rei.
- Revenda normal credita uma vez o anúncio ao vendedor, remove funcionários/chaves antigos e mantém conteúdo na propriedade. Novo comprador recebe prazo de 15 dias e IPTU pelo preço base. Venda instantânea e visita experimental permanecem desativadas no privado, como no residencial, aguardando adaptadores homologados. Folha comercial automática permanece desativada.
- Coleta pelo Responsável da Moeda continua entregando ao inventário dele; não credita o tesouro automaticamente. A parcela paga de teste já foi recolhida e não está pendente.
- Apenas a função servidor de seleção Residência/Comércio foi criada para o ADM externo: autorização da staff e encaminhamento às rotinas existentes. Não há novo painel de cadastro, posicionador ou conversão; integração externa ainda não conectada.
- Rei, Lorde, Banco, Residências e Comércios receberam apresentação Northstar com ícones, preto/branco/cinza, sem verde e com superfície preta 73% opaca (correção Norden posterior). Core e bundle preservados, funções existentes mantidas. Tributos no banco continua com rolagem.

**Provas:** 203 testes de Casas; 11 PostgreSQL comerciais; 11 verificações da UI de produção conectadas a SkyMP nativo/PostgreSQL isolados; seis verificações visuais de Rei/Lorde/Banco/Residência e oito comerciais. Compra, limiar de cidadania, IPTU, revenda, retomada, pagamento ao vendedor e duplicação testados sem jogadores humanos.

**Instalado:** servidor privado reiniciado e política/seletor confirmados. Posse de Miudezas, IPTU excepcional de 100 e vencimento em 18/12 às 07:03:52 Brasília preservados; tesouro −10 e Cyrodiil 20/24h com calendário original preservados. Próxima transferência calcula IPTU padrão 200 sobre base 2.000. O cliente privado reconectou: inventário integral idêntico ao anterior, 15.430 septins. A instalação principal foi preservada. Módulos visuais instalados; cliques no Skyrim continuam sem homologação.

**Entrega:** ZIP local 0.3.0 com 144 arquivos conferidos por SHA-256; só esta documentação é publicada no Acervo. Clique na janela do Skyrim, dois jogadores humanos, integração pública e conexão ao ADM externo continuam pendentes.

## Histórico das etapas anteriores



Derivado do **Residências 0.5.3 de Mirak / eksmurf**, commit `180c414e3ea7d5cb345a72631e416325320188c8`. O código residencial original em `references/aetherius-residencias` permanece sem alterações. O arquivo `PROVENIENCIA.json` identifica os arquivos de origem.

Documentação: [Acervo Aetherius](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/tree/main/02-sistemas/expansao-dos-paineis). Código e dados comerciais são independentes dos residenciais; esta entrega é local, sem repositório próprio publicado.

## Base confirmada para testes

- Um titular administra seu estabelecimento pelo módulo **Comércios** da interface Northstar.
- Até **cinco funcionários**, localizados por ID ou nome exato. Apenas o titular cadastra e remove.
- Cada funcionário recebe acesso ao estoque individualmente. Todos os cinco podem receber essa permissão; não existe categoria familiar ou limite familiar de dois.
- A porta pública libera a entrada de terceiros, sem liberar o estoque. A saída permanece disponível após revogação.
- Conta, personagem e sessão são conferidos no servidor. Revisão antiga é recusada. Repetir o mesmo pedido retorna o recibo anterior.
- Nenhuma profissão, receita ou graduação é concedida pela propriedade ou pelo vínculo.
- **Imposto comercial e salários automáticos desativados**, conforme confirmação do usuário. Não se aplicam parcelas residenciais de 15 dias, suspensão ou retomada residencial.
- Compra/revenda/visitas comerciais ficam indisponíveis nesta primeira configuração de gestão. A propriedade de teste foi atribuída diretamente, sem movimentar dinheiro.

## Instalação privada

O adaptador `integrations/residences-private/commerces.cjs` utiliza a identidade e a conexão PostgreSQL do laboratório. Aplica tabelas `aetherius_commerces` e `aetherius_commerce_*`, recibos separados e trava de instância própria. O módulo residencial conserva `aetherius_residences` e suas regras de IPTU.

O piloto atual é a **Bits and Pieces, Solitude**, com 31 armazenamentos e até cinco funcionários. A residência de teste é a **casa de Vittoria Vici**, com três entradas e 32 armazenamentos. O perfil privado 1 é titular dos dois; a Casa política é a de Solitude. Os vínculos anteriores de Whiterun foram liberados, mantendo os recibos fiscais. A mudança usa as construções existentes próximas do personagem e referências extraídas dos registros do Skyrim; não altera coordenadas de bancos.

## Testes

`tests/employees.test.cjs`: sete testes aprovados em PostgreSQL real, incluindo sexto funcionário recusado, estoque para cinco, revogação de chave, bloqueio de terceiros, revisão antiga, isolamento residencial e recibo idempotente. O teste usa esquema temporário e o remove ao terminar.

Para executar, defina `COMMERCES_TEST_CONFIG` com o caminho das credenciais **locais de teste** e execute `node --test comercios/tests/employees.test.cjs`. Nunca publique essas credenciais.

Testes automatizados e carga do módulo não substituem a validação visual no Skyrim nem o ensaio com dois jogadores humanos.

## Reteste integrado no privado

Corrigida uma colisão que só apareceu com os dois módulos instalados: a reserva comercial `(174623,1)` bloqueava a transação residencial do perfil 1. A instalação/catálogo comerciais passam a usar namespace `174624`, e suas transações por perfil, `174625`. O código residencial original permanece intacto. A reserva da instância aberta foi transferida na mesma sessão PostgreSQL, adquirindo a nova antes de liberar a antiga; as funções comerciais já carregadas mantêm a serialização compartilhada por perfil até a próxima carga, com os arquivos corrigidos persistidos.

O teste nativo combinado inclui perfil residencial 1, Residências e Comércios no mesmo PostgreSQL. Passaram ainda sete testes comerciais em PostgreSQL e oito verificações do renderer. Na instância aberta, foram verificados os handlers reais de portas e estoque em Solitude: entrada de funcionário, entrada pública de visitante, bloqueio de estoque sem permissão, liberação individual e revogação imediata. O ensaio dos handlers não transferiu itens dos baús.

Na residência de Solitude, uma parcela de teste de 500 septins foi paga uma vez e recolhida pelo Responsável da Moeda temporário ao próprio inventário. Repetir a interação não duplicou o crédito. O depósito presencial levou os mesmos 500 ao tesouro de Solitude. O saldo pessoal do jogador permaneceu 140, pois o ensaio concedeu e consumiu os mesmos 500; o cargo temporário foi removido. Compras, impostos comerciais e folha comercial permanecem desativados na base aprovada. Homologação pública e ensaio com dois clientes humanos continuam pendentes.

## Compra presencial privada 0.2.0

O adaptador privado commerce-purchases.cjs valida identidade, proximidade, revisão e preço do servidor. Reserva septins pelo diário nativo, efetua a compra na transação PostgreSQL e devolve valores se a operação falhar. Repetir o pedido não cobra novamente. O IPTU opt-in renova por 15 dias após pagamento; nenhum vencimento ou preço é aceito do cliente.

Miudezas / Bits and Pieces, Solitude: 2.000 septins, IPTU de 100/15 dias, primeiro vencimento excepcional em 03/12/2026 às 07:03:52 de Brasília. Crédito de teste de 2.000, com recibo único. O personagem ficou em frente à porta e a oferta foi confirmada visível no cliente, sem realizar a compra em seu nome.

Validação: oito testes PostgreSQL e seis verificações do renderer de compra; teste nativo integrado descontou exatamente 2.000 uma vez e 100 de IPTU com renovação por 15 dias. A compra manual do usuário e homologação pública continuam pendentes. O adaptador do laboratório não substitui a integração econômica e o protocolo do servidor público.


## Reteste no servidor aberto — 03/12/2026, 07:25 Brasília

Após autorização do usuário ausente, o serviço autenticado do privado comprou Miudezas para o perfil 1: 17.530 → 15.530 septins, preço 2.000. O pagamento do IPTU de 100 levou o inventário a 15.430; o vencimento passou de 03/12 às 07:03:52 para 18/12 às 07:03:52, exatamente 15 dias. Repetir ambos os pedidos com o mesmo identificador não duplicou débitos. Foram usados inventário nativo e PostgreSQL da instância em execução, com backup anterior.

A oferta foi vista no Skyrim. A tentativa automatizada de clicar não concluiu a compra pela tela: mouse/teclado no CEF ainda precisam de homologação. Corrigido no adaptador o redesenho repetido a cada quadro; 120 quadros com a mesma sequência produzem apenas um desenho, e uma resposta nova volta a atualizar. Não declarar a interação completa da interface aprovada. O ZIP 0.2.0 anterior não contém essa correção posterior do adaptador.

## Cobrança manual de Cyrodiil — 03/12/2026, 07:14:32 Brasília

Teste extra solicitado no servidor privado de Solitude: tesouro 10 − taxa 20 = **−10 septins**, dívida 10 e saldo disponível zero. Reconciliação não repetiu a cobrança; o saldo negativo persistiu após reinício do servidor. A taxa continua 20 a cada 24 horas reais, e o calendário original foi preservado: próxima cobrança regular em 04/12/2026 às 00:31:54 de Brasília. O débito extra de teste permaneceu aplicado; não houve compensação nem alteração dos inventários dos jogadores.

Provas locais: runtime/rebuild/cyrodiil-negative-live-test.json, cyrodiil-after-server-restart.json, commerce-purchase-running-test.json e commerce-owner-render-test.json. Credenciais, backups, código e saves permanecem locais; esta atualização do Acervo contém apenas documentação.


## Coleta comercial 0.2.1 e reteste integrado

Conectado o IPTU comercial ao Responsável da Moeda atual da cidade, com cidade canônica em cityBindings no config privado. O adaptador commerce-cities.cjs traduz o contrato comercial para a autoridade de Casas e reutiliza a fila durável de entrega ao inventário, com idempotência commerce-collection e recibos comerciais independentes. Residências original não foi alterado. Sem parcelas pendentes, o gancho preserva a interação normal da porta.

Teste dos botões de produção em Chromium automatizado, conectado a SkyMP nativo e PostgreSQL reais isolados: voltar/cancelar sem cobrança, compra 2000, IPTU 100, renovação exata de 15 dias, reenvios sem débito duplicado e coleta exclusiva pelo Moeda. Os 100 foram ao inventário; tesouro e cofres não mudaram. Isso não equivale a clique homologado na janela do Skyrim. O teclado/mouse dessa janela permaneceu sem validação pela automação, mesmo após reiniciar o cliente privado.

Confirmado também na instância principal do privado: perfil fictício 995897 nomeado temporariamente como Moeda recolheu a parcela comercial de 100 já paga. Inventário 140 → 240; tesouro −10 → −10; cofres e inventário do jogador preservados; segunda coleta não creditou novamente. Nomeação e vínculo temporários removidos; ator de QA desativado. O dinheiro coletado ficou no inventário desse ator de QA, com recibo. A parcela de teste foi recolhida e não continua pendente.

Provas locais: runtime/rebuild/commerce-ui-native-test.json, runtime/iptu-native-postgres.json, runtime/rebuild/commerce-collection-running-test.json e runtime/rebuild/commerce-collection-final-state.json. Estado atual do jogador: titular de Miudezas, 15.430 septins após compra/IPTU; próxima parcela 18/12/2026 às 07:03:52 Brasília. Cyrodiil continua 20/24h, próxima cobrança 04/12 às 00:31:54; tesouro −10.
