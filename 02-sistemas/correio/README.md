---
titulo: Cartas e Serviço de Mensageiro
tipo: sistema
status: rascunho
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1]
repositorio: "monorepo:aetherius-server e aetherius-client (camada local correio até a integração)"
depende_de: [../profissoes/README.md, ../governos/README.md, ../loja/README.md, ../painel-adm/README.md, ../northstar/README.md, ../estacao-artesaos/README.md]
atualizado: 2026-12-21
tags: [correio, cartas, mensageiro, profissoes, servicos, moderacao]
relacionados: [diario.md, ../../12-gameplay-engineering/mail.pt-BR.md, ../../packages/skymp-mail/README.pt-BR.md]
---

# Cartas e Serviço de Mensageiro

## Resumo
Correspondência física entre personagens: uma caixa de correio em cada uma das 9 capitais, cartas abertas, seladas ou com Selo Real, transporte por jogadores da profissão Mensageiro (categoria Serviços Públicos) e arquivo integral de todas as cartas para a moderação prevenir assédio. O servidor decide tudo; a interface só pede ações.

## Onde está o código
- Em desenvolvimento como camada local do Servidor Local (`camadas/correio`), sobre o servidor `4948b44` (v0.54.1) e o cliente `ce444cf`.
- Especificação de negócio: prompt de implementação em `arquivos_referencias/` do workspace do projeto.

## Escopo
- Inclui: 9 caixas (Solitude, Morthal, Dawnstar, Winterhold, Markarth, Whiterun, Windhelm, Falkreath, Riften), editor visual da carta, assinatura do autor, anonimato entre jogadores, Selo Real do Rei em mandato, entrega na caixa ou em mãos, profissão Mensageiro com bolsa de 3 cartas e assinatura de retirada, roubo e violação de lacre com gazua, receita do Artífice (2 lingotes de ferro → 5 gazuas, Adepto), cotas de apoiador por ciclo, arquivo integral e painel Moderação → Correspondências.
- Não inclui: caixas em vilas, Solstheim ou propriedades; scripts, quests ou contêineres do mod Skald's Mail (só o modelo e as texturas da caixa).

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| Tarifa na caixa | 3 septims | Cobrada do autor ao postar |
| Tarifa em mãos | 5 septims | Cobrada do autor ao postar |
| Recompensa: depósito comum | 3 | Carta aberta ou lacre intacto |
| Recompensa: em mãos comum | 5 | Após aceite do destinatário |
| Recompensa: Selo Real intacto | 10 | Qualquer modalidade |
| Recompensa: violada | 1 | Inclusive real |
| Bolsa do mensageiro | 3 cartas | Limite rígido, todas as cidades |
| Corpo da carta | 2.000 caracteres | Grafemas, sem contar estilos e assinatura |
| Gratuidades por ciclo | I 2, II 3, III 4, IV 5 | Ciclo da assinatura de apoio |

## Decisões relacionadas
- Nenhum ADR ainda.

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Mapa de integração e contrato técnico em andamento.
- Posições das caixas nas 9 capitais em levantamento, com compatibilidade dos mods de cidade.
- Política de retenção do arquivo de cartas a definir pelo diretor.
