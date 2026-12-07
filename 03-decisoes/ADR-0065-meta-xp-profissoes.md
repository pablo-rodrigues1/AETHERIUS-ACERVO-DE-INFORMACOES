---
titulo: Meta de progressão profissional até Mestre
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-07
tags: [profissoes, experiencia, progressao, vigor]
relacionados: [../02-sistemas/estacao-artesaos/README.md, ../02-sistemas/profissoes/README.md]
---

# ADR-0065 — Meta de progressão profissional até Mestre

## Resumo
A calibração de TESTE visa aproximadamente 60 dias corridos de Novato a Mestre em ritmo máximo sustentável nas dez profissões ativas. A projeção de 59,28–62,58 dias pressupõe atividade e abastecimento contínuos, sucesso e rotas disponíveis; não é previsão para o jogador típico.

## Contexto
O modelo anterior projetava 1,72–6,54 dias até 6.000 XP, com promoção de três profissões bloqueada. A meta precisa acomodar diferentes durações de coleta e bancadas sem alterar o XP persistido.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter baseline | Sem implantação | Progressão muito mais rápida que a meta |
| Perfil calibrado por atividade e grau | Aproxima as profissões da meta | Depende do governador, abastecimento e validação em jogo |

## Decisão
Os limiares acumulados continuam 0 / 500 / 1.500 / 3.500 / 6.000 XP. Para Novato a Mestre, o perfil TESTE usa XP de coleta por grau 0,458 / 0,366 / 0,407 / 0,327 / 0,455 e artesanal 0,459 / 0,366 / 0,408 / 0,327 / 0,445. O fator de XP para atividade um grau abaixo passa a 0,8; o atraso da regeneração de Vigor passa de 60 para 30 segundos. Capacidade 100, custo base 5 e regeneração de 1 por minuto permanecem. O perfil calibrado abre os gates de Mestre, sem alterar o baseline oficial.

O oficial requer primeiro correções de catálogo, coleta e fundição, incluindo a pool de gemas perfeitas, antes de abrir o gate. Publicar o perfil no caminho ativo ou selecionar a configuração na implantação; rebuild pode restaurar o baseline. Perfeito não concede XP extra nem reduz Vigor; quando aplicável há 20% de chance de preservação dos custos.

## Consequências
- (+) A progressão estimada é crescente por grau e a política preserva XP e graus persistidos.
- (−) Estimativa depende de tempos, abastecimento e comportamento modelados; validar economia, coleta e ritmo real em jogo. A aplicação do patch foi checada, não implantada no oficial. Reverter o gate pode restringir personagens já promovidos.

## Evidência
A fonte local é ESTACAO_DE_TRABALHO_ARTESAOS/docs/estudos/CALIBRACAO_XP_07-12.md, perfil profession-defaults-3-aetherius-xp-60d-07-12, com instruções em docs/patches_oficial_profissoes/07-12-calibracao-xp.md. A revisão independente GPT-6.1 Terra aprovou com ressalva documental e validação de integração pendente; o teste com resolver confirmou o intervalo de 59,28–62,58 dias.
