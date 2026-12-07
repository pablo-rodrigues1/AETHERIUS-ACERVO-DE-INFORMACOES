---
titulo: Plugin ESL compartilhado das profissões
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-07
tags: [profissoes, estacao-artesaos]
relacionados: [../02-sistemas/estacao-artesaos/README.md, ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md]
---

# ADR-0062 — Plugin ESL compartilhado das profissões

## Resumo
Novos registros usam AETHERIUS - PROFISSOES.esp com flag ESL e faixa 000800–000FFF; 000800 identifica Água. Preservar IDs publicados, verificar IDs livres e distribuir o mesmo arquivo e masters ao cliente e servidor.

## Contexto
A evolução das bancadas em 05–07/12 exige atualizar os pontos correspondentes do ADR-0044, que permanece como registro histórico. As decisões posteriores prevalecem onde houver conflito.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter solução anterior | Menor mudança | Não atende à decisão ou limitação identificada |
| Adotar solução atual | Atende ao objetivo vigente | Requer integração e teste |

## Decisão
Novos registros usam AETHERIUS - PROFISSOES.esp com flag ESL e faixa 000800–000FFF; 000800 identifica Água. Preservar IDs publicados, verificar IDs livres e distribuir o mesmo arquivo e masters ao cliente e servidor.

## Consequências
- (+) A diretriz fica explícita para o pacote compartilhado.
- (−) A integração e a homologação conectada ainda devem ser verificadas.

## Evidência
Estação dos Artesãos: RETOMADA.md, SPEC 25, relatórios e revisões de 05 a 07/12 e READMEs dos componentes. Testes offline não equivalem ao aceite conectado.
