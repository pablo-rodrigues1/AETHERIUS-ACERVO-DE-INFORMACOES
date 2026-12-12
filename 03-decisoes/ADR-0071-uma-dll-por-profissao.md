---
titulo: Uma DLL por profissão nas bancadas V3
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-12
tags: [profissoes, artesanato, bancadas, skse, empacotamento]
relacionados: [ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md, ADR-0070-hud-passo-a-passo-e-sala-fixa.md, ../02-sistemas/estacao-artesaos/README.md]
---

# ADR-0071 — Uma DLL por profissão nas bancadas V3

## Resumo
As bancadas V3 deixam de ficar numa única DLL. Artífice, Cozinheiro, Alfaiate e Curtidor passam a
ter uma DLL SKSE própria, cada uma num mod próprio, com uma biblioteca comum linkada de forma
estática.

## Contexto
Até 12/12 uma só DLL (AetheriusArtificer) carregava as quatro cenas. Um erro ou uma atualização
em uma profissão exigia trocar a DLL de todas.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Uma DLL para todas | Um só hook e um só pacote | Atualizar ou desligar uma profissão afeta todas |
| Uma DLL por profissão, com biblioteca estática comum | Independência para atualizar, testar e desligar | Coordenar hooks e input entre DLLs no mesmo processo |
| DLL núcleo e DLLs de profissão | Hook único | Continua com um ponto comum obrigatório |

## Decisão
Uma DLL por profissão, com biblioteca estática comum, decidida pelo dev em 12/12/2026. As DLLs
coordenam entre si o hook de vídeo e o input, para que só a bancada aberta desenhe. Cada uma
responde só às mensagens da sua estação, e o servidor continua validando a estação de cada sessão.

## Consequências
- (+) Cada profissão pode ser atualizada, testada e desligada sem tocar nas outras.
- (−) É preciso coordenar o encadeamento de hooks e testar as quatro DLLs juntas.
- (−) O pacote passa a ter quatro mods de bancada.
