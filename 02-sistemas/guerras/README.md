---
titulo: Sistema de Guerras do Aetherius Roleplay
tipo: sistema
status: ativo
fase: planejado
responsaveis: ["Mercurius (Hermaeus Mora), autoria do regulamento"]
depende_de: [../governos/README.md, ../expansao-dos-paineis/README.md, ../guildas/README.md]
atualizado: 2026-12-07
tags: [roleplay, guerras, casas, territorios, companions]
relacionados: [funcionamento.md, criterios-de-implementacao.md, diario.md, ../../06-referencias/regulamento-de-guerras.md, ../../07-guia-da-staff/regras-de-roleplay/guerras.md]
---

# Sistema de Guerras do Aetherius Roleplay

## Resumo

O regulamento oficial de RP rege guerras entre Reinos e Lordes, desde a declaração até a trégua. A vitória do atacante na Batalha de Tomada deixa o ponto pendente. A Retomada ou o fim de sua janela resolve a conquista. A automação integral está em fase de especificação no Acervo.

## Documentos

| Documento | Para que serve |
|---|---|
| [Regulamento original em PDF](../../06-referencias/regulamento-de-guerras.md) | Edição Integral, de Mercurius (Hermaeus Mora), com download e identificação da fonte. |
| [Funcionamento](funcionamento.md) | Regras dos 66 itens por etapa, com referências às seções do PDF. |
| [Critérios de implementação](criterios-de-implementacao.md) | Transições, dados e integrações, cenários de aceite e decisões que o regulamento deixa em aberto. |
| [Guia da Staff](../../07-guia-da-staff/regras-de-roleplay/guerras.md) | Aplicação no RP e fiscalização em linguagem simples. |
| [Diário](diario.md) | Histórico da documentação e da revisão. |

## Onde está o código

O espelho oficial consultado contém declaração de guerra, encerramento administrativo, mapa por Hold e alteração administrativa de domínio no módulo `sky-houses`. A [base de código consultada](criterios-de-implementacao.md#base-de-código-consultada) identifica os pontos de entrada existentes e onde eles divergem do regulamento integral. A versão implantada em produção ainda precisa ser confirmada.

| Sistema relacionado | O que confirmar para a guerra |
|---|---|
| [Governos](../governos/README.md) e [Expansão dos painéis](../expansao-dos-paineis/regras-e-integracao-r41.md) | Identidade de Casas, autoridades, lealdades, Guardas e jurisdição de cada Hold. |
| [Guildas](../guildas/README.md) | Filiação dos Companions e evidência do contrato no Banco Central, conforme o regulamento da guilda. |
| [Painel administrativo](../painel-adm/README.md) | Operações de fiscalização e trilha de auditoria, se a guerra for integrada ao painel. |
| [AetheriusUI Northstar](../northstar/README.md) | Eventual exibição do território, de ações e de prazos na interface. |

O PDF é a fonte normativa desta especificação de RP. O [ADR-0003](../../03-decisoes/ADR-0003-codigo-prevalece-sobre-planilhas-de-design.md) orienta como registrar divergências entre design e código existente. A [conciliação com Casas e Guildas](criterios-de-implementacao.md#integrações-e-limites) registra os pontos que exigem verificação antes de automatizar.
