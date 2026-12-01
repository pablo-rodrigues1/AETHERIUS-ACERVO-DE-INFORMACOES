---
titulo: Correção global dos cabeçalhos do Acervo
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-01
tags: [documentacao, acervo, validacao]
relacionados: [../REGRAS.md, ../02-sistemas/sobrenatural/diario.md, ../02-sistemas/guildas/diario.md]
---

# Correção global dos cabeçalhos — 01/12/2026

## Resumo

A auditoria confirmou os 91 documentos sem frontmatter que faziam o CI falhar. A correção também regularizou 15 índices README e três títulos YAML inválidos. São 109 documentos corrigidos; regras de gameplay, decisões aceitas e fases de implantação não foram alteradas.

## Problemas confirmados

| Problema | Quantidade | Correção |
|---|---:|---|
| Documentos do Sobrenatural sem cabeçalho, reprovados no CI | 91 | Acrescentados os sete campos obrigatórios |
| Índices README sem cabeçalho, dispensados pelo CI mas exigidos pelas regras editoriais | 15 | Metadados de índice, processo ou guia conforme a seção |
| Títulos com dois-pontos sem aspas nos guias de Guildas | 3 | Valor colocado entre aspas, preservando título e demais campos |
| Total de documentos corrigidos | 109 | 106 cabeçalhos novos e três ajustes de título |

## Preservação do histórico

Os responsáveis pelos documentos do Sobrenatural foram herdados do README do próprio sistema: pablo-rodrigues1 e kdu. O sistema continua em teste; a manutenção editorial não atribui desenvolvimento a outro responsável nem certifica funcionamento em jogo.
Nos cabeçalhos novos, atualizado conserva a data da última alteração anterior do arquivo obtida no histórico completo do Git. O campo metadados_atualizados registra 01/12/2026. Propostas continuam identificadas como rascunho. Títulos e datas já existentes nos três guias de Guildas foram mantidos.
A comparação de hash do corpo confirmou os 109 textos intactos na aplicação da correção. Depois foram acrescentados registros editoriais nos diários, índices, changelog e painel de progresso. Nenhum ADR aceito, código, configuração de servidor ou inventário foi alterado.

## Validação

- Leitura de todos os Markdown aplicáveis com parser YAML real, incluindo detecção de chaves duplicadas.
- Presença dos sete campos: titulo, tipo, status, responsaveis, atualizado, tags e relacionados.
- Verificação de tipos dos campos, datas, caminhos de relacionamento adicionados e formatação UTF-8/LF.
- Execução local dos mesmos dois scripts do workflow Validar acervo: formatos permitidos e frontmatter obrigatório.
- Nenhuma alteração no workflow ou ampliação de suas exceções. Templates e configurações de issue mantêm seus formatos próprios.
- Publicação na main, conforme o ADR de integração contínua; o resultado remoto é consultado no commit da correção.

Os relatórios e ferramentas locais de auditoria ficam fora do Acervo, que recebe apenas Markdown. Esta manutenção corrige a estrutura documental e não substitui as validações públicas ou em jogo descritas em cada sistema.
