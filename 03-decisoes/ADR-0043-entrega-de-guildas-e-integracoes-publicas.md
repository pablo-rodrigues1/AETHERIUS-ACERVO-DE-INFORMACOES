---
titulo: Entrega de Guildas e integrações públicas
tipo: decisao
status: ativo
decisao: aceito
substitui: ADR-0035
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../02-sistemas/guildas/entrega-dev-2026-11-30/00-leia-primeiro.md]
---

# ADR-0043 — Entrega de Guildas e integrações públicas

## Resumo

Consolidar a base privada e a demanda de 30/11 para continuidade por kdu, preservando Guildas existentes, sem declarar homologação pública. Substitui o fluxo próprio de Skyforge do ADR-0035; suas portas/baús de Jorrvaskr permanecem no escopo.

## Contexto

O dev pediu entrega detalhada e ZIP, com portais/ritual, construção L/acampamentos, Ladrões/cofre e tributos. A call anterior tinha carroça e outras regras ainda não implementadas. A UI oficial evoluiu para Northstar e as profissões têm autoridade própria.

## Decisão

- Remover aba/receitas/fabricação própria da Forja. Gate de receitas especiais: profissão Ferreiro e filiação atual aos Companions, com revalidação pelo serviço real de profissões. Ponte sem adapter nega; cargos personalizados preservados.
- Preservar Magos/Alquimistas/Companions e base Irmandade; quartos retirados e Conjuração separada. Painéis com kdu, origem Melekyy; IDs públicos resolvidos na autoridade do servidor.
- Especificar um portal seletor em cada sede da Irmandade para nove capitais, ida/volta e esfera replicada. Sacramento aceita um assassino por CAS, com blackout 5 m/10 s e mensagem do pedido. L compartilha criação com acampamento, este mantendo grupo.
- Especificar Ladrões: marca de roubado, depósito na porta fechada, múltiplos Contrabandistas/líder retirando limpo com proveniência; gazua 5 minérios de ferro por unidade.
- Tesouro/tributos apenas nas três oficiais, guardas atuais pagando na porta a dívida exata por Hold, semanal/acumulativa, sem poderes de saque. Não criar cobrança paralela por carroça nem recompensa de depósito roubado sem decisão posterior.
- Datas de primeira fatura, quitação acumulada em uma operação, receita com farinha de ossos e demais valores não fixados pelo usuário são defaults técnicos propostos, explicitamente identificados na entrega. Sem adapters/pontos/receita resolvidos a feature permanece desativada.
- Acervo só Markdown; ZIP separado com fontes/testes sem dados privados/mods/binários. Distinguir implementação base, regras puras de referência e integração pública ainda pendente.

## Consequências

Não ativar por simples cópia do ZIP todos os recursos novos. Cada capacidade precisa de contrato real, transação/recibo/outbox e teste por cargo, concorrência, recuperação e dois humanos. O privado não é alterado por esta consolidação. A publicação documental não significa implantação pública.
