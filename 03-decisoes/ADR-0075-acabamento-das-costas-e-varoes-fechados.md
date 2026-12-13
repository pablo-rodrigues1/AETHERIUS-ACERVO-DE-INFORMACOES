---
titulo: Acabamento das costas e varões fechados R62
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-13
tags: [casas, estandartes, textura, modelos, privado]
relacionados: [ADR-0074-tecido-e-rasgos-dos-estandartes.md, ../02-sistemas/expansao-dos-paineis/costas-e-varoes-r62.md]
---

# ADR-0075 — Acabamento das costas e varões fechados R62

## Resumo

Aplicar ao tecido dos estandartes das costas a trama, o desgaste e o relevo dos mastros. Corrigir orientação de faces e tampas dos varões, preservando dimensões, fixação e física.

## Contexto

O solicitante pediu replicar os estilos e a textura do mastro no acessório das costas e relatou que o varão continuava oco/estranho. A inspeção dos NIF instalados encontrou 32 faces laterais invertidas no mastro e 48 faces invertidas na travessa. Os dois cilindros do acessório tinham 20 faces invertidas e 20 bordas abertas cada.

O pedido atual substitui a exceção anterior de costas sem envelhecimento, registrada no item 3 do ADR-0074. Não altera a limitação dos rasgos ao mastro no chão.

## Opções consideradas

| Opção | Benefício | Limite |
|---|---|---|
| Ativar dupla face para esconder o problema | Mostra o lado antes descartado | Não corrige orientação, iluminação ou pontas abertas |
| Corrigir faces/tampas no gerador e conferir NIF gravado | Modelo fechado com normais coerentes | Exige troca dos NIF com o jogo fechado |
| Trocar física, esqueleto ou DLL de vento | Nenhum benefício para este defeito de superfície | Acrescenta risco e altera comportamento já testado |

## Decisão

1. Corrigir a ordem dos índices dos triângulos laterais e das tampas dos cilindros. A orientação das tampas segue o sinal do eixo, sem inversão especial para a travessa horizontal.
2. Acrescentar tampas aos varões das costas. Conferir fechamento com vértices coincidentes soldados apenas no teste, área positiva, volume orientado positivo e alinhamento entre faces e normais.
3. Usar o mesmo processamento de trama e desgaste no tecido dos dois tipos, com normal map próprio das costas (`weave_b_n.dds`). Cores, brasão e formato continuam vindo do desenho da Casa. Textura das costas mantém 128 × 512.
4. Passar o renderizador à versão 6 e selecionar normal maps pelo tipo de tecido sem fixar o número da revisão no cliente. Manter normal anterior para materiais que não são esses tecidos.
5. Não modificar pesos, ossos, posição ou triângulos do pano das costas. Não modificar XML de física, slot do acessório, ESP, ordem de plugins, portas ou a DLL de vento R61.1.
6. Instalação privada fria de cinco arquivos, com backup, hashes e reinício autorizado do servidor. Aceite visual depois de reabrir é separado das provas estruturais.

## Consequências

O varão passa a ser desenhado pela superfície externa correta e tem as pontas fechadas. As costas recebem o acabamento solicitado sem trocar seu contrato de equipamento ou física. Os testes antigos que exigiam costas sem envelhecimento são atualizados conforme a nova orientação. Não há implantação pública nem prova com dois clientes nesta entrega.
