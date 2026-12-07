---
titulo: Replay autoritativo e registro de profissões
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-07
tags: [profissoes, estacao-artesaos]
relacionados: [../02-sistemas/estacao-artesaos/README.md, ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md]
---

# ADR-0061 — Replay autoritativo e registro de profissões

## Resumo
DLL e sim únicos atendem quatro profissões. O servidor valida receita e insumos, reproduz ações em WASM e decide resultado e XP. PRF1 identifica drivers; Cozinheiro, Alfaiate e Curtidor reservam 1000–1099, 1100–1199 e 1200–1299. Artífice preserva ART1.

## Contexto
A evolução das bancadas em 05–07/12 exige atualizar os pontos correspondentes do ADR-0044, que permanece como registro histórico. As decisões posteriores prevalecem onde houver conflito.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter solução anterior | Menor mudança | Não atende à decisão ou limitação identificada |
| Adotar solução atual | Atende ao objetivo vigente | Requer integração e teste |

## Decisão
DLL e sim únicos atendem quatro profissões. O servidor valida receita e insumos, reproduz ações em WASM e decide resultado e XP. PRF1 identifica drivers; Cozinheiro, Alfaiate e Curtidor reservam 1000–1099, 1100–1199 e 1200–1299. Artífice preserva ART1.

## Consequências
- (+) A diretriz fica explícita para o pacote compartilhado.
- (−) A integração e a homologação conectada ainda devem ser verificadas.

## Evidência
Estação dos Artesãos: RETOMADA.md, SPEC 25, relatórios e revisões de 05 a 07/12 e READMEs dos componentes. Testes offline não equivalem ao aceite conectado.
