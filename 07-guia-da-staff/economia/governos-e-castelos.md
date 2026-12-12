---
titulo: Casas, reinos e bancos
tipo: guia-staff
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-11
tags: [staff, economia, governos]
relacionados: [../../02-sistemas/governos/README.md]
fonte_tecnica: [../../02-sistemas/governos/README.md]
---

# Casas, reinos e bancos

## Resumo

Esta é a candidata de testes de Melekyy. A R24 ligou o IPTU ao banco de dados no privado: pagamento e porta funcionaram com personagens fictícios. Ainda falta observar com jogador humano e homologar o público. Não anunciar como liberado.

## Em uma frase

O Rei administra o reino, o Lorde administra seu povoado e cada agência mantém contas separadas e um tesouro do reino.

## Como funciona

Casa tem 20 vagas; guarda tem 60. Cidadania é independente e permite solicitar compra de residência após sete dias completos, quando a ligação com Residências estiver homologada. Lorde/Mão do Lorde escolhem a lealdade; só podem mudar de novo após 15 dias reais.

Banco fica fixo depois que o Rei confirma o local, inclusive quando muda o Rei. Baú do Lorde fica fixo durante o mandato; um novo Lorde pode mudar o mesmo baú uma vez, sem perder itens. Atualmente é um baú com atendimento público ou privado.

## IPTU no privado

O morador paga a parcela em Propriedades. O Responsável da Moeda nomeado vai até a entrada cadastrada e aperta E. Ele recebe no próprio inventário; para levar ao tesouro, precisa depositar depois no banco. Rei e Mão podem consultar, vincular e nomear, mas não recolhem na configuração atual. Repetir a interação não paga duas vezes. A parcela continua vencendo a cada 15 dias reais.

Breezehome foi usada apenas como piloto fictício, e a parcela de teste já foi recolhida. Não está liberada para compra. [Teste e limites](../../02-sistemas/governos/iptu-privado-r24.md).

## Exemplo prático

Se o tesouro deve 100 septims e recebe um depósito de 40, passa a dever 60. Se um guarda tem salário de 25, recebe exatamente 25 por período de 30 minutos reais, debitados do tesouro. Sem fundos ou desconectado, o pagamento fica pendente; não há criação de dinheiro para cobrir a folha.

## Tabela rápida

| Ação | Quem pode |
|---|---|
| Nomear Mão do Rei | Rei |
| Alterar taxa local | Rei, Mão do Rei ou Responsável da Moeda |
| Gerir guarda e seus cargos | Rei, Mão ou Juramentado |
| Recolher IPTU na ponte atual | Responsável da Moeda |
| Depositar no tesouro | Rei, Mão ou Responsável da Moeda |
| Sacar tesouro | Rei/Mão; Moeda só com autorização vigente |
| Registrar cidadão | Rei |
| Ver registros completos | Líder e Mão da respectiva Casa |
| Contratar tributo | Rei, no banco do reino |

## Perguntas comuns de jogadores

**Posso usar o saldo de outro banco?** Não. Cada agência guarda a conta pessoal separadamente.

**O tesouro pode ficar negativo?** Sim. A taxa de Cyrodiil continua vencendo a cada 24 horas reais e o tributo é debitado no vencimento; novos depósitos e taxas amortizam a dívida.

**Como são os tributos?** 15.000 com 30% em 14 dias (total 19.500); 30.000 com 40% em 21 dias (42.000); 60.000 com 50% em 30 dias (90.000). São juros fixos; um contrato aberto por reino. A política de autorização ADM do projeto planejado precisa ser conciliada antes do público.

**Posso sair da função?** Membros, guardas e auxiliares podem sair no painel. O líder precisa transferir a liderança primeiro. A autoridade termina ao sair.

## O que a Staff pode e não pode fazer

A Staff reconhece Casas/titulares pela ponte administrativa oficial e confere o histórico. A taxa de Cyrodiil de cada hold requer uma permissão própria no sistema staff a conectar. Ser Rei não concede essa edição. Não mover banco já confirmado nem editar inventários/diários para simular pagamentos.

## Quer o detalhe técnico?

[Regras](../../02-sistemas/governos/README.md), [testes e pendências](../../02-sistemas/governos/validacao-paineis-2026-12-01.md), [entrega](../../02-sistemas/governos/entrega-casas-r23.md). Castelos/portas continuam com [levantamento próprio](../../02-sistemas/governos/levantamento-dos-castelos.md), sem nova homologação nesta revisão.

## Digitar valores no Banco — correção privada de 11/12

Os campos de depósito da conta e do tesouro agora conservam o valor digitado e o foco durante as atualizações da tela. A consulta automática deixa o formulário editável; a confirmação de uma operação continua bloqueada enquanto aguarda resposta para evitar envio duplo. A correção foi instalada com o jogo fechado e passou nos testes em navegador; o dev confere a digitação no Skyrim ao reabrir. As permissões do tesouro e os saldos não foram alterados. [Detalhes](../../02-sistemas/governos/correcao-digitacao-banco-2026-12-11.md).
