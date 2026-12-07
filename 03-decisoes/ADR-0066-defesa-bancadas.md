---
titulo: Defesa em profundidade contra fabricação sem bancada
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-07
tags: [profissoes, seguranca, artesanato, servidor]
relacionados: [../02-sistemas/estacao-artesaos/README.md, ADR-0061-replay-sim-registro-profissoes.md]
---

# ADR-0066 — Defesa em profundidade contra fabricação sem bancada

## Resumo
As saídas protegidas das quatro bancadas dependem de validação e replay autoritativos, reserva e liquidação única; vetos independentes bloqueiam rotas nativas cobertas. A cobertura é limitada aos mutadores integrados e ao catálogo efetivamente resolvido.

## Contexto
Uma seleção de menu não prova que o personagem está na bancada, e fabricação nativa ou comandos podem tentar contornar o fluxo V3. A revisão encontrou também risco de divergência do plano de insumos, posição inválida e trava sem proprietário.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Confiar somente no cliente | Integração simples | Cliente pode emitir ações ou resultados falsos |
| Defesa em camadas no servidor | Validação de contexto, replay e veto | Requer integrar e testar cada mutador de inventário |

## Decisão
O servidor valida identidade, estação, mundo e distância, mantém trava e plano de custos reservado e avalia o replay. A liquidação requer dono da trava, reserva íntegra e operação de sessão com journal e recibo para impedir concessão repetida. O veto por saída protegida atua em CraftItem e no evento COBJ, com ressincronização; os caminhos nativos AddItem e PlaceAtMe são verificados, incluindo console autorizado. Tentativas recebidas pelo servidor são auditadas com limite de frequência; a administração por rota própria não se confunde com o console.

O patch integra as rotas citadas, não todos os serviços: mercado, alquimia, quests, comércio e demais mutadores requerem verificação própria. As garantias dependem de catálogo habilitado correto, addon atualizado e autoridade única de inventário por personagem. Transferência legítima de item existente não é criação indevida.

## Consequências
- (+) Reduz contornos pelo craft nativo, seleção remota, repetição de conclusão e alteração concorrente de custos.
- (−) Veto por saída também afeta receitas alternativas com a mesma saída. Testes em dois clientes, concorrência com mutadores externos e recuperação após queda com PostgreSQL continuam pendentes.

## Evidência
Revisão de código local de 07/12 corrigiu readback de geometria, plano de custos, posições, posse de trava e validação nativa. A revisão independente GPT-6.1 Terra aprovou os caminhos examinados sem exploit confirmado: 94 testes Node, 17 replays com 4.924 pontos equivalentes e CTest 2/2 e 1/1. A entrega posterior incluiu addon recompilado e validou boot em cópia limpa; o TESTE foi reiniciado com o addon novo segundo RETOMADA.md. Isso não é aceite em jogo.
