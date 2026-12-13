---
titulo: Contágio passivo das doenças com um vínculo por alvo e templos como única zona segura
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-12
tags: [doencas, contagio, desempenho, anti-trapaca, sobrenatural]
relacionados: [../02-sistemas/doencas/README.md, ../02-sistemas/doencas/diario.md]
---

# ADR-0072 — Contágio passivo das doenças com um vínculo por alvo e templos como única zona segura

## Resumo
O contágio por proximidade das doenças continua, mas cada jogador saudável acompanha no máximo uma fonte por vez, com um único sorteio por encontro. Templos de divindades são o único lugar onde não há contágio. Cura, status e persistência passam a ser decididos pelo servidor.

## Contexto
A auditoria de 12/12/2026 da entrega 1.0.0 (61 testes e 87 verificações passando no simulador) reprovou o sistema para o oficial. Pontos principais:
- o teto de Vida, Magia e Vigor era aplicado só no cliente;
- a cura era concedida sem confirmar o consumo da poção e funcionava em fantasma;
- um golpe recusado infectava;
- um erro de leitura no login apagava a doença;
- faltando um plugin de cura, a doença ficava sem cura;
- a varredura de proximidade comparava todas as fontes com todos os alvos a cada 2 s. Num benchmark sintético, isso deu até 110 ms com 500 jogadores numa sala.

A análise "Contaminação por proximidade no multiplayer" já apontava custo quadrático, contágio em cadeia, griefing e metagame.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter a varredura da entrega | Nenhum trabalho | Custo quadrático, griefing, até 97% de chance acumulada em multidão |
| Grade espacial exaustiva | Resolve cidade e área dispersa | Sala cheia ainda custa cerca de 63 ms e guarda 62.500 pares |
| Só contágio por evento (golpe ou mordida) | Custo zero de varredura, causa sempre visível | Contágio deixa de ser social |
| Carga ambiental por área | Custo linear | Contagia através de paredes e não prova contato |
| **Um vínculo por alvo** | Custo limitado em qualquer densidade (sala de 500: 250 vínculos, 0,17 ms) e mantém o contágio social | Encontros curtos raramente contaminam; os 15 s são verificados por amostragem |

## Decisão
Aprovado pelo dono em 12/12/2026:
- **Busca:** a cada 30 s, num horário diferente para cada jogador, o saudável examina até 3 fontes sorteadas na grade de 10 m e fica com a primeira que estiver a até 10 m.
- **Sorteio:** depois de 15 s observados (aos 5, 10 e 15 s), há um único sorteio. A chance é 50% vindo de sobrenatural ou doente crítico, 30% vindo de doente comum e 10% se qualquer um dos dois usa máscara. Não existe mais sorteio duplo.
- **Nova oportunidade:** só depois de 10 min e do fim do encontro.
- **Limites da fonte:** no máximo 3 vítimas a cada 10 min. A cadeia de contágio para na 2ª geração.
- **Zona segura:** templos de divindades são o único lugar sem contágio de nenhum tipo, passivo ou por golpe.
- **Golpe:** só conta o golpe aceito pelo servidor (`onAetheriusHit`).
- **Cura:** vale só com consumo confirmado pelo servidor, de forma idempotente e com o jogador vivo.
- **Status:** o teto de Vida, Magia e Vigor e a regeneração são aplicados pelo servidor.
- **Persistência:** leitura com três estados (não existe, sucesso, erro), gravação em lotes e memória com prazo de expiração.

## Revisão de 12/12/2026
- O limite de 2ª geração foi retirado a pedido do dono: todo doente contagioso transmite. A contenção fica com a cota por fonte, a trava por alvo, a exposição mínima e os templos.
- Vampiros, lobisomens e bruxas são imunes a novas doenças, conforme o Codex das Pragas.

## Consequências
- (+) O custo fica limitado mesmo com todos aglomerados, sem estado guardado por par.
- (+) O griefing por caminhada e o contágio em cadeia ficam contidos pela cota por fonte, pela trava por alvo e pela exposição mínima.
- (−) Menos casos que o desenho original: na simulação da sala de 500 jogadores, cerca de 75 em vez de 243 em 10 min.
- (−) Os 15 s não provam contato contínuo sem uma extensão nativa.
- (−) A lista de templos precisa ser mantida no load order.
