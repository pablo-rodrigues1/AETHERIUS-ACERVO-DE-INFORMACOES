---
titulo: Rebase sobre o Ferreiro e GPL-3.0
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-07
tags: [profissoes, estacao-artesaos]
relacionados: [../02-sistemas/estacao-artesaos/README.md, ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md]
---

# ADR-0059 — Rebase sobre o Ferreiro e GPL-3.0

## Resumo
AetheriusForja, derivado do Hearthbrew, fornece cena, render, interface, câmera, entrada e áudio. A DLL derivada deve acompanhar GPL-3.0, fonte correspondente e créditos; manter replay autoritativo. Sons autorizados localmente não implicam autorização pública.

## Contexto
A evolução das bancadas em 05–07/12 exige atualizar os pontos correspondentes do ADR-0044, que permanece como registro histórico. As decisões posteriores prevalecem onde houver conflito.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter solução anterior | Menor mudança | Não atende à decisão ou limitação identificada |
| Adotar solução atual | Atende ao objetivo vigente | Requer integração e teste |

## Decisão
AetheriusForja, derivado do Hearthbrew, fornece cena, render, interface, câmera, entrada e áudio. A DLL derivada deve acompanhar GPL-3.0, fonte correspondente e créditos; manter replay autoritativo. Sons autorizados localmente não implicam autorização pública.

## Consequências
- (+) A diretriz fica explícita para o pacote compartilhado.
- (−) A integração e a homologação conectada ainda devem ser verificadas.

## Evidência
Estação dos Artesãos: RETOMADA.md, SPEC 25, relatórios e revisões de 05 a 07/12 e READMEs dos componentes. Testes offline não equivalem ao aceite conectado.
