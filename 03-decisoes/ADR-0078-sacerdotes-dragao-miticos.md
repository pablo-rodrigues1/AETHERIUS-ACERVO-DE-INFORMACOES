---
titulo: Sacerdotes Dragão míticos e autoridade de dano
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-13
tags: [gameplay, inimigos, seguranca, anti-trapaca]
relacionados: [../02-sistemas/gameplay-core/progressao-inimigos.md, ../02-sistemas/combate-sync-ng/README.md]
---

# ADR-0078 — Sacerdotes Dragão míticos e autoridade de dano

## Resumo
O servidor define os Sacerdotes Dragão míticos como inimigos de nível 100, com HP máximo de 100.000, armadura 500 e resistência mágica de 75%. Contra esses alvos, o servidor ignora o bônus de dano informado pelo cliente; o dano causado pelo sacerdote permanece inalterado.

## Contexto
A revisão encontrou que a vida máxima podia ser influenciada por estado replicado e que o cálculo de dano ainda aceitava multiplicadores de arma ou magia reportados pelo cliente contra o sacerdote. Um cliente adulterado poderia aumentar o dano recebido pelo boss e acelerar sua morte, mesmo sem poder gravar diretamente seu HP. A decisão deve se limitar aos alvos míticos para preservar a fórmula dos demais combates.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Aceitar bônus de dano do cliente para todos os alvos | Mantém a fórmula existente | Deixa o dano contra o boss sujeito a valores adulterados pelo cliente. |
| Ignorar o bônus informado pelo cliente somente contra o alvo mítico | Fecha essa entrada de dano para o alvo protegido e limita o alcance da mudança | Bônus legítimos também não podem influenciar o alvo até que exista uma projeção confiável de perícias e perks pelo servidor. |
| Alterar o dano causado pelo sacerdote | Poderia reduzir a letalidade do encontro | Não foi solicitado e muda o balanceamento ofensivo do inimigo. |

## Decisão
- Impor no servidor nível 100, HP máximo 100.000, armadura 500 e resistência mágica 75% aos Sacerdotes Dragão míticos.
- Contra esses alvos, não usar o bônus de dano de arma ou magia informado pelo cliente. O servidor é responsável pelo cálculo.
- Manter inalterado o dano que o Sacerdote Dragão causa aos jogadores.
- Restringir esta exceção ao alvo mítico; a fórmula dos demais alvos não muda por este ADR.

## Consequências
- (+) O cliente não pode acelerar o abate do inimigo protegido adulterando o multiplicador de dano reportado.
- (+) HP máximo e atributos defensivos são definidos pelo servidor.
- (−) Bônus legítimos de perícia e perks do atacante não se aplicam ao mítico até uma projeção autoritativa no servidor ser definida.
- (−) Testar em jogo os hits físicos e mágicos, HUD, cura, regeneração, troca de host e morte ainda é necessário; a sonda automatizada não substitui essa validação.
