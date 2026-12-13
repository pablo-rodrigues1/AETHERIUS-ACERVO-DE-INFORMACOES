---
titulo: Tecido e rasgos dos estandartes privados R61
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-13
tags: [casas, guildas, estandartes, fisica, privado]
relacionados: [ADR-0056-estandartes-e-identidade-r40.md, ADR-0057-jurisdicao-e-estandartes-r41.md, ../02-sistemas/expansao-dos-paineis/tecido-e-mastro-r61.md]
---

# ADR-0074 — Tecido e rasgos dos estandartes privados R61

## Resumo

Adicionar trama e relevo aos tecidos e rasgos opcionais apenas no mastro de chão, com escolhas validadas pelo servidor. Substituir o colisor degenerado por uma superfície fechada no FSMP, preservando o visual inteiro das guildas e das costas e exigindo aceite real da física.

## Contexto

O solicitante autorizou continuar o último trabalho privado de Casas/Guildas: reproduzir a aparência tramada da referência em vídeo, impedir a passagem do pano pelo mastro, manter as bandeiras das guildas inteiras e oferecer diferentes rasgos somente nos mastros de chão. As correções instaladas das portas e da filtragem por mundo eram posteriores às fontes do projeto.

## Opções consideradas

| Opção | Benefício | Limite |
|---|---|---|
| Copiar textura de terceiro | Aparência pronta | Não atende à orientação de gerar arte própria |
| Reativar a colisão Havok antiga | Reaproveita o modelo anterior | Histórico de crash ao posicionar o mastro |
| Superfície fechada no FSMP | Colisão contínua com os pontos de fixação atuais | Ainda exige teste de vento no jogo |

## Decisão

1. Campo `tears` inteiro de 0 a 4, validado pelo servidor e persistido no desenho da Casa. Desenhos antigos sem o campo recebem 0 ao serem lidos; não se regravam jogadores ou inventários.
2. Rasgos aplicados apenas ao tipo de textura `g`, do mastro no chão. Bandeiras urbanas, guildas e acessório das costas não recebem esses rasgos. Somente líder/Mão continuam podendo salvar o desenho.
3. Trama visível e mapas de relevo para o mastro e os cinco layouts de bandeiras urbanas; tecido do painel das guildas recebe trama sem perfurações. O acessório das costas mantém o visual anterior, sem envelhecimento novo.
4. Colisor FSMP fechado com triângulos de área positiva, preso ao osso fixo já existente, em substituição à malha degenerada. Tecido por vértice contra mastro por triângulo, com tags privadas ao mesmo sistema. Não reativar a colisão Havok antiga.
5. Desenho e posicionamento continuam autoritativos; física local por cliente. Não sincronizar vértices ou vento pela rede.
6. Instalação somente com Skyrim fechado e reinício completo do servidor privado, com confirmação do solicitante, backup e conferência de hashes. Publicação no Acervo contém apenas Markdown.
7. O reteste identificou uma segunda via de movimento: `AetheriusStandardWind` escreve diretamente nos ossos, fora da resolução de colisões do FSMP. A R61.1 mantém os ossos da coluna central imóveis e limita os demais a y ≤ 7 unidades no espaço do mastro, à frente da madeira. Saturação suave evita parada brusca ao vento empurrar o pano para trás. A alteração só da DLL do cliente exige reiniciar Skyrim, sem reiniciar o servidor.

## Consequências

A opção de rasgos é uma exceção explícita à orientação visual anterior de não perfurar o alfa; ela se limita ao mastro de chão. Não altera impostos, sucessão, portas, inventário, receitas, vínculos de guildas ou profissões. A revisão de textura passa de 4 para 5 para separar o cache antigo. A malha mantém 24 ossos; a colisão passa a ter 1.032 triângulos. O impacto de várias instâncias e a correção durante vento ainda precisam de aceite real no Skyrim e com dois clientes; testes estruturais não comprovam esses resultados.
