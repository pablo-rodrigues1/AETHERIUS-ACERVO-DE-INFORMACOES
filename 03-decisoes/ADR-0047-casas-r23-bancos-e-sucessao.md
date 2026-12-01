---
titulo: Casas R23, bancos fixos e baús por mandato
tipo: decisao
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-01
tags: [governos, bancos, sucessao, entrega]
relacionados: [../02-sistemas/governos/README.md, ../02-sistemas/governos/validacao-paineis-2026-12-01.md]
decisao: aceito
substitui: null
---

# ADR-0047 — Casas R23, bancos fixos e baús por mandato

## Resumo

Consolidar a candidata privada Casas R23, com limites, economia, lealdade e regras de sucessão definidas pelo dev. Banco é permanente por agência, mesmo ao trocar Rei; novo Lorde pode realocar uma vez o mesmo baú, preservando seu conteúdo. Publicação desta revisão no Acervo é documental.

## Contexto

O dev solicitou teste integral dos painéis e cargos antes da entrega pública, reduziu Casas para 20 membros, definiu a taxa local para Rei/Mão/Moeda e a lealdade dos Lordes com carência de 15 dias. Em 01/12 esclareceu que troca de Lorde libera a movimentação do baú, mas troca de Rei não libera o banco.

## Opções consideradas

| Opção | Benefício | Problema |
|---|---|---|
| Toda troca de titular move os locais | Gestão flexível | Contraria banco permanente |
| Banco e baú imutáveis para sempre | Implementação simples | Impede a exceção exigida ao novo Lorde |
| Banco por agência e baú por mandato | Respeita as duas regras | Exige persistência e reconhecimento autenticado de sucessão |

## Decisão

1. Manter 20 membros por Casa e 60 guardas, com Juramentado ocupando vaga em ambas as listas; cargos especiais únicos e incompatíveis.
2. Rei/Mão/Responsável da Moeda alteram a taxa local. Taxas a cada 24 horas reais, salários a cada 30 minutos reais; Cyrodiil pode negativar o tesouro e receitas amortizam a dívida.
3. Tributos fixos da candidata: 15.000/30%/14 dias, 30.000/40%/21 dias e 60.000/50%/30 dias. Apenas Rei contrata, um contrato aberto e tesouro não negativo; quitação integral ou débito no vencimento. A autorização ADM extra do planejamento de expansão continua uma divergência de integração a resolver, sem alteração silenciosa daquele projeto.
4. Cidadania independente e sete dias reais para compra residencial pelo adaptador. Lealdade de Casa Menor altera vínculo político, com 15 dias reais entre mudanças e sem mover a hold geográfica.
5. Banco: primeira alocação com confirmação; nenhuma movimentação/remoção posterior pelo Rei ou sucessor. Estado pertence à agência.
6. Baú: uma alocação por mandato do Lorde; sucessor realoca a mesma reserva uma vez, preservando variantes/quantidades. Renomear ou falhar a gravação não libera nova alocação. Nenhum Lorde remove a reserva pelo painel.
7. Manter uma reserva por Casa Menor com atendimento público/privado. Dois baús separados, mencionados em planejamento anterior, continuam fora desta candidata.
8. Publicar apenas Markdown no Acervo; ZIPs externos separados, com manifesto e evidência. Fonte privada não entra automaticamente no repositório Jarl nem no servidor oficial.

## Consequências

- A ponte administrativa precisa registrar a troca efetiva de líder e persistir a revisão do mandato. Reservas antigas usam mandato zero.
- A camada nativa e o navegador aprovaram os testes, inclusive duas sucessões reais e preservação de conteúdo; não houve observação dos painéis no Skyrim nesta revisão.
- A fase permanece em teste. Cliente privado, dois jogadores, coordenadas públicas, autorização staff e integração residencial ainda condicionam a liberação pública.
