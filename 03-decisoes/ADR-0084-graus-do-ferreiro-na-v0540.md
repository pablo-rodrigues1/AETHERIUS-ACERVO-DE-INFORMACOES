---
titulo: Graus do Ferreiro na v0.54.0
tipo: decisao
status: ativo
decisao: aceito
substitui: ADR-0046 em parte (receitas de facção do Ferreiro na v0.54.0)
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-20
tags: [profissoes, ferreiro, catalogo]
relacionados: [../02-sistemas/estacao-artesaos/README.md, ADR-0066-defesa-bancadas.md]
---

# ADR-0084 — Graus do Ferreiro na v0.54.0

## Resumo

O diretor confirmou o catálogo publicado como fonte dos graus do Ferreiro.

## Contexto

O painel anunciava aço no Aprendiz e ligas élficas no Adepto. O catálogo delegava esses materiais ao Adepto e ao Especialista. Algumas receitas de aço apontavam para registros de facções, ébano, anão ou escamado.

## Decisão

| Grau | Desbloqueio |
|---|---|
| Novato | Ferro, munições, kits, ferragens e picaretas do catálogo. |
| Aprendiz | Ferro reforçado. Armaduras de facção dependem de vínculo aprovado e seguem bloqueadas enquanto esse vínculo estiver indisponível. |
| Adepto | Aço e prata. |
| Especialista | Aço em placas e famílias culturais intermediárias, entre elas Élfico e Falmer. |
| Mestre | As famílias avançadas continuam reservadas. O grau permanece bloqueado. |

Na v0.54.0, peças de uniforme de guardas, Legião, Stormcloaks e Blades que apareciam indevidamente como aço ficam suspensas no Ferreiro. Isso restringe a liberação antiga por material registrada no ADR-0046. A mudança não transforma essas facções em guildas.

O servidor cruza a classificação da receita com o registro vencedor e usa o grau efetivo tanto para montar o catálogo quanto para liquidar a produção. O painel informa esses mesmos graus.

## Consequências

A Staff ainda precisa conferir a forja no jogo. O catálogo mantém os insumos, o custo, os vínculos e os resultados sob autoridade do servidor.
