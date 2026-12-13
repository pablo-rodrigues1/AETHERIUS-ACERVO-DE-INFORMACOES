---
titulo: Textura das costas e correção dos varões R62
tipo: referencia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-13
tags: [casas, estandartes, textura, nif, privado]
relacionados: [tecido-e-mastro-r61.md, ../../03-decisoes/ADR-0075-acabamento-das-costas-e-varoes-fechados.md]
---

# Textura das costas e correção dos varões R62

## Solicitação e resultado

O solicitante pediu o estilo/textura dos estandartes de chão nos acessórios das costas e reportou varões ocos ou estranhos. A R62 aplica o mesmo acabamento tramado, desgastado e com relevo ao tecido das costas. Corrige a orientação das faces e fecha os varões, tanto no mastro de chão quanto no acessório.

A revisão foi preparada em pasta separada e instalada no privado após o solicitante fechar o Skyrim e autorizar o reinício do servidor. São cinco arquivos, com backup e hashes. Aceite visual no Skyrim e dois clientes permanecem pendentes. A comprovação real de vento da R61.1 é anterior a esta troca de superfícies; a DLL correspondente foi preservada, sem ser apresentada como novo teste visual da R62.

## Defeito comprovado no NIF instalado

O problema era a ordem dos vértices nos triângulos. A malha lateral estava voltada para dentro, apesar das normais apontarem para fora. A travessa também invertia suas tampas horizontais. Com descarte de faces, isso causa aparência de interior exposto ou partes ausentes.

| Superfície instalada antes | Faces invertidas | Bordas abertas |
|---|---:|---:|
| Varão do mastro de chão | 32 de 64 | 0 |
| Travessa do mastro de chão | 48 de 48 | 0 |
| Varão das costas | 20 de 20 | 20 |
| Travessa das costas | 20 de 20 | 20 |

Os modelos novos foram gravados e reabertos com o leitor NIF. As quatro superfícies têm **zero faces invertidas, zero triângulos degenerados, zero bordas abertas e volume orientado positivo**. Os cilindros das costas passam a ter 40 faces cada. O teste une apenas as posições coincidentes para contar bordas; não remove as separações de normais e UV necessárias no modelo do jogo.

## Textura e comportamento

`src/standard-texture.js` aplica ao tipo `b` o acabamento já usado no chão: desgaste nas bordas, variação do tecido e trama. `clothNormal('b')` gera um mapa de relevo 128 × 512. O cliente usa `weave_b_n.dds` no conjunto de textura aplicado ao acessório, e o NIF também referencia esse normal map.

O mesmo desenho da Casa fornece formato, campo, cores, borda, tamanho e brasão. A R62 não acrescenta ponteiras 3D do mastro ao acessório nem altera seu tamanho ou fixação; trata de tecido, materiais e fechamento dos varões. Rasgos continuam sendo uma escolha do mastro de chão, e bandeiras de guildas/cidades continuam inteiras.

`RENDER_VERSION=6` separa as novas texturas do cache da revisão anterior. O seletor de normal map reconhece o tipo antes do sufixo da revisão, incluindo `b`; não fica preso a `r5`. Não apagar caches antigos nem restaurar estado de jogadores para ativar a revisão.

## Arquivos

Fontes alteradas em Casas:

- `tools/build-ground-standard.py`: orientação das laterais e tampas.
- `tools/build-back-standard.py`: orientação das laterais, tampas e referência de normal map do tecido.
- `src/standard-texture.js`: acabamento comum e revisão 6.
- `src/standards-client.js`: escolha do normal map do tecido das costas.
- `tools/build-woven-standard-textures.cjs`: inclui o normal map das costas.

Os cinco destinos instalados são os dois scripts do servidor (`standard-texture.js`, `standards-client.js`), `ground_standard.nif`, `back_standard.nif` e `weave_b_n.dds`. Não há substituição do bundle principal do Skyrim, de DLL, ESP ou recursos de outras interfaces.

## Preservação e verificação

- **36 testes de Casas aprovados**, cobrindo renderização, normal maps, opções, permissões, aplicação pelo cliente, equipamento, contexto de área e ciclo de vida.
- Os NIF reais corrigidos passam em `tools/verify-standard-surfaces-r62.py`; o teste reproduz o defeito dos arquivos instalados antes da correção.
- `tools/verify-back-style-r62.py` compara o pano antigo e novo: vértices, triângulos, ossos e pesos iguais; 29 ossos preservados.
- XML das costas e XML do chão permanecem byte a byte iguais aos instalados anteriormente.
- Seis arquivos protegidos são conferidos por hash: os dois XML, DLL de vento R61.1, dois controladores de portas e configuração de plugins.
- Pendente: observar a superfície externa, iluminação, tecido e equipamento no Skyrim após reabrir; cliques do editor, sessão prolongada e dois jogadores humanos não foram homologados por esses testes.

## Instalação e rollback

Preparar com os geradores em `runtime/r62/client` e validar os dois NIF. O manifesto privado registra destinos exatos e hashes anteriores/novos. O instalador recusa cliente ou servidor ativo, arquivo modificado desde a preparação e destinos fora das raízes privadas. Ao instalar, guarda os arquivos anteriores e desfaz cópias parciais se houver falha.

Após fechar Skyrim e autorizar a parada, registrar a ação no diário compartilhado, parar apenas o servidor privado, preservar logs, instalar e reiniciar completamente. Não usar hot reload.

Para rollback posterior, fechar jogo e servidor, conferir se os destinos continuam com os hashes da R62 e restaurar somente os cinco arquivos do registro de backup. Remover o novo normal map apenas se ainda for o mesmo arquivo criado na instalação. Nunca restaurar inventário, personagem, saldos ou mundos antigos para desfazer esta revisão.
