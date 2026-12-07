---
titulo: Política de falha das bancadas
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-07
tags: [profissoes, estacao-artesaos]
relacionados: [../02-sistemas/estacao-artesaos/README.md, ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md]
---

# ADR-0060 — Política de falha das bancadas

## Resumo
Falha terminal de processo ocorre por mão queimada ou produto errado, inclusive incompleto. Outros desvios geram avisos, correção ou redução de qualidade. Cancelamento após compromisso segue política própria de cobrança.

## Contexto
A evolução das bancadas em 05–07/12 exige atualizar os pontos correspondentes do ADR-0044, que permanece como registro histórico. As decisões posteriores prevalecem onde houver conflito.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter solução anterior | Menor mudança | Não atende à decisão ou limitação identificada |
| Adotar solução atual | Atende ao objetivo vigente | Requer integração e teste |

## Decisão
Falha terminal de processo ocorre por mão queimada ou produto errado, inclusive incompleto. Outros desvios geram avisos, correção ou redução de qualidade. Cancelamento após compromisso segue política própria de cobrança.

## Consequências
- (+) A diretriz fica explícita para o pacote compartilhado.
- (−) A integração e a homologação conectada ainda devem ser verificadas.

## Evidência
Estação dos Artesãos: RETOMADA.md, SPEC 25, relatórios e revisões de 05 a 07/12 e READMEs dos componentes. Testes offline não equivalem ao aceite conectado.
