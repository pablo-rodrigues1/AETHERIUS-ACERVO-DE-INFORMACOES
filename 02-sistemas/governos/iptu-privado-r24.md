---
titulo: IPTU privado R24, integração e validação
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-01
tags: [governos, iptu, residencias, testes]
relacionados: [README.md, ../residencias/README.md, ../../03-decisoes/ADR-0048-iptu-privado-postgresql-e-moeda.md]
---

# IPTU privado R24

## Resumo

A ponte de Casas foi conectada a Residências 0.5.3 e PostgreSQL real no servidor privado. O pagamento e a coleta na porta foram exercitados com personagens fictícios no servidor principal. Fontes originais de Residências preservadas; nenhuma instalação pública ou aceitação visual com jogador humano.

## Comportamento confirmado

| Etapa | Regra e resultado |
|---|---|
| Morador paga | Propriedades debita o inventário nativo, confirma a operação SQL e gera uma pendência única de IPTU já pago |
| Quem recolhe | Somente Responsável da Moeda vigente da cidade; Rei/Mão consultam, vinculam e nomeiam, sem coleta na configuração atual |
| Onde recolhe | E na entrada cadastrada, com sessão e distância válidas; não há cobrança remota pelo painel |
| Quem recebe | Inventário do Responsável da Moeda, depois de COMMIT da baixa e da fila |
| Tesouro | Não recebe automaticamente; o Moeda deposita depois no banco presencial |
| Saque | Continua dependendo de autorização própria da gestão |
| Periodicidade | Residências mantém 15 dias reais, 10% do preço base em septims, arredondado para cima |
| Permissão alterada | Antigo responsável perde autoridade; a transação em andamento mantém uma trava até terminar |
| Falhas | Rollback não gera crédito; entrega nativa seguida de falha SQL é reconhecida pelo recibo sem nova entrega |

## Instalação e limites da arquitetura

A R24 privada acrescenta um host em Casas, um cluster PostgreSQL privado com autenticação SCRAM e cópias verificadas das fontes originais. A adaptação de nomes de plugins concilia a normalização em minúsculas do upstream com a grafia exata exigida pelo addon nativo. Nenhum arquivo versionado do repositório Residências foi modificado.
A reserva de septims e a devolução usam diário nativo durável. O financiamento da carteira SQL é idempotente; a operação residencial original continua decidindo o débito e a quitação. O pagamento recusado devolve a reserva, com recuperação de falha de confirmação SQL. O cofre que testemunha os recibos conserva seu saldo.
O bootstrap de identidade, economia e trava de cargos atende ao privado em um processo. Não é substituto dos serviços oficiais de contas/personagens e autoridade transacional do público. Não distribuir credenciais, opções locais, banco, saves ou identidades privadas.
A atualização também limpa o estado de erro do worker de entrega após uma recuperação bem-sucedida, para não continuar anunciando uma falha já resolvida.

## Testes executados

| Camada | Evidência |
|---|---|
| Casas | 196 testes aprovados, sem falhas |
| PostgreSQL upstream | 31 testes SQL do módulo original aprovados, em base exclusiva |
| SkyMP nativo e PostgreSQL isolados | 13 cenários, sem salvar no mundo ativo |
| Servidor privado principal | Pagamento de 500 e ativação da porta com crédito de 500 ao Moeda fictício |
| Repetição | Nova ativação não duplica o pagamento |
| Nomes e cargos | Membros, nomeações, concessões, territórios e nomes conferidos com o backup após remover o cargo temporário |
| Inicialização | Casas/Northstar/HTTP e ponte SQL ativos; consulta final saudável, sem trava ou erro de entrega |
| Fontes | 39 arquivos de fonte instalados conferidos, incluindo host privado; upstream preservado |
| Cliente humano e público | Não verificados nesta rodada |

Os 13 cenários incluem negativos por cargo/distância, pagamento repetido, depósito separado no tesouro, revogação, rollback SQL real após enfileirar, desconexão, recuperação após crédito nativo e devolução após pagamento inválido. Os limites temporais foram exercitados com vencimentos controlados na base de teste, sem alterar o relógio ou dívidas de moradores reais.

## Piloto e incidente do ensaio

Breezehome em Whiterun é somente um piloto com proprietário fictício, preço base de teste de 5.000 e parcela de 500. A posse foi montada para o teste; compras permanecem desativadas. A parcela já foi paga e recolhida, sem saldo pendente para outra coleta imediata. Não anunciar venda ou compra residencial como homologada.
O primeiro ensaio encontrou 139 transações antigas pendentes e reutilizou um slot de save já inválido. O pagamento dessa tentativa foi recusado antes de movimentar dinheiro. O cadastro fictício foi retirado e foi reposta uma cópia já inválida, sem restaurar inventário válido antigo. O ensaio seguinte usou IDs reservados sem histórico e verificou os saves antigos antes/depois.
As 139 pendências anteriores continuam protegidas; concentram-se em um save inválido e um participante auxiliar sem recibo suficiente. A R24 não recupera esse personagem, não apaga o diário e não libera inventários divergentes. Não confundir a aprovação do fluxo com recuperação do mundo antigo.

## Operação e continuidade

Relatórios locais: iptu-r24-final, iptu-live-collect-fixture, iptu-live-inspect, iptu-native-postgres e iptu-upstream-postgres. Não publicados integralmente porque incluem referências operacionais privadas.
O instalador criou backup e conferiu 943 arquivos protegidos sem alteração durante a instalação. Operações posteriores de teste possuem registros e personagens fictícios próprios. Antes de reversão, preservar SQL, changeforms e diário de inventários de forma consistente; não voltar só o código depois de transações.
O pacote público R12 e o privado R23 anteriores permanecem históricos e não foram reconstruídos nesta rodada. Foi enviado apenas Markdown ao Acervo. Próximos aceites: cliente Skyrim humano, dois jogadores, recuperação separada dos dados antigos e integração dos serviços oficiais antes do público.
