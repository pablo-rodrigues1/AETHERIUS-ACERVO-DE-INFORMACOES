---
titulo: Tecido, rasgos e mastro R61
tipo: referencia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-13
tags: [casas, guildas, estandartes, fsmp, privado]
relacionados: [estandartes-e-tema-r40.md, ../../03-decisoes/ADR-0074-tecido-e-rasgos-dos-estandartes.md, ../guildas/README.md, ../fisica-de-cabelos-e-capas/README.md]
---

# Tecido, rasgos e mastro R61

**Revisão posterior R62:** [textura das costas e varões](costas-e-varoes-r62.md). O pedido atual aplica acabamento também nas costas e corrige a orientação das superfícies. As regras anteriores de costas sem envelhecimento abaixo registram a R61, sendo substituídas nesse ponto pelo ADR-0075.

## Escopo e estado

Revisão privada de aparência e colisão dos estandartes, retomada e autorizada pelo solicitante. Não substitui o planejamento comercial de koy nem significa implantação pública. A instalação foi autorizada com o Skyrim fechado; arquivos têm backup e verificação de hashes. O aceite visual com vento no jogo e a homologação com dois jogadores continuam pendentes.

## Apresentação e escolhas

| Elemento | Trama | Rasgos opcionais | Observação |
|---|---|---|---|
| Mastro de chão | Difusa e normal map | Sim | Cinco opções no editor |
| Bandeiras das cidades/reinos | Difusa e normal map | Não | Respeita os cinco layouts UV existentes |
| Estandarte no painel de guilda | Trama no tecido | Não | Mantém brasão, cor e animação existentes |
| Acessório das costas | Visual anterior | Não | Continua sem envelhecimento novo |

As escolhas de Rasgos são: **Inteiro (0), Barra desgastada (1), Canto rasgado (2), Fendas laterais (3), Desgaste de campanha (4)**. Todas são opcionais. O desenho antigo sem essa informação é lido como inteiro.

O campo `tears` pertence ao desenho da Casa. O mesmo desenho pode ser mostrado na cidade e nas costas, mas os renderizadores desses tipos ignoram os rasgos. A opção não cria novos direitos de edição. Líder e Mão salvam; demais permissões permanecem como estavam. O servidor rejeita valores fora da lista, tipos inválidos e campos desconhecidos. A gravação continua exigindo a revisão atual, evitando sobrescrita silenciosa por um editor desatualizado.

## Arquivos e contrato

Em Casas: `src/standards-catalog.js`, `src/standards-browser.js`, `src/standards.css`, `src/standard-texture.js`, `src/standards-client.js`. O catálogo normaliza desenhos antigos, o editor envia a escolha e a renderização limita a perfuração ao tipo `g`. O hash sincronizado inclui o desenho normalizado. A trama, o desgaste e os recortes são determinísticos; clientes não recebem mapas arbitrários enviados por jogadores.

`RENDER_VERSION` passa a 5. As chaves terminam em `gr5`, `wr5`, `xr5`, `pr5`, `yr5` ou `zr5`, com os respectivos normal maps estáticos `weave_<tipo>_n.dds`. Peças de guarda, madeira e acessório das costas continuam usando o normal map anterior. O cache da versão 4 não precisa ser apagado nem aplicado novamente. A geração normal de texturas permanece no serviço IPC existente, sem nova DLL.

Em Guildas: `src/theme.css` recebe somente a trama do tecido. `src/ui-compiled.json` e o renderizador gerado do Northstar são recompilados com o tema atualizado. Entregar a compilação correspondente evita o retorno ao payload maior quando o hash do CSS muda. Sem alterações em cargos, convites, seletor, Biblioteca ou portas.

## Modelo e física

`tools/build-ground-standard.py` gera `meshes/skyhouses/standards/ground_standard.nif` e `SKSE/Plugins/hdtSkinnedMeshConfigs/BP_FSMPAll_SkyHouse.xml`.

O colisor anterior usava triângulos `(i,i,i+1)`, sem área. A candidata utiliza um cilindro fechado, segmentado, com 518 vértices e 1.032 triângulos. É uma forma skinned presa integralmente ao osso fixo superior central; sua textura tem alfa totalmente transparente para ocultar a superfície visual sem remover os dados de colisão. O pano usa `per-vertex-shape`; o cilindro usa `per-triangle-shape`, com tags recíprocas e `shared=private` para não colidir com outras bandeiras.

Mantidos os 261 vértices do pano, os 24 ossos, a fixação superior e da coluna central, as 12 ponteiras e a distância do mastro. Folga em repouso entre pano e superfície do colisor: aproximadamente 9,3 unidades. A folga considerando as duas margens de colisão é 7,3. A colisão Havok anteriormente associada a crash continua desligada. Não há mudança no plugin ESP ou sua posição de carregamento.

Essas medições são estruturais. Não demonstram o comportamento durante vento, transição de área ou muitas bandeiras visíveis. Não declarar a interseção resolvida definitivamente antes do teste real.

## Preservação da base instalada

O filtro R60 foi trazido da versão instalada para a fonte de Casas: só renderizar mastros do mundo/célula efetivamente carregado pelo jogador. Novo teste cobre sair da área, remoção do objeto local e retorno sem criar objetos de outra área perto do personagem. Não substituir a versão instalada por fontes antigas.

`hall.js`, `client-hall.js` e a configuração de plugins são conferidos por hash e preservados. Também não se alteram personagem, inventário, progressão, saldos, recibos, mapa ou marcadores de viagem. Não criar personagens de teste nem reproduzir entregas de itens antigas.

## Instalação e recuperação

1. Gerar artefatos com `tools/build-woven-standard-textures.cjs` e `tools/build-ground-standard.py` em uma pasta separada.
2. Conferir o NIF com `tools/verify-ground-standard-r61.py`, os testes de serviço/cliente e as prévias de navegador.
3. Executar o build de UI de Guildas. Preparar a instalação com `tools/prepare-fabric-r61.cjs`, que registra hashes anteriores e novos, sem escrever na instalação.
4. Fechar Skyrim e obter autorização para reiniciar o servidor privado. Registrar no diário compartilhado antes da ação. Parar apenas a instância privada, preservar logs anteriores e executar `tools/deploy-fabric-r61.cjs --install`.
5. O instalador recusa jogo/servidor ativo, caminhos fora das raízes privadas, arquivo modificado desde a preparação e payload com hash diferente. Faz backup dos arquivos existentes; se uma cópia falhar, desfaz a aplicação parcial.
6. Reiniciar completamente o servidor privado e conferir inicialização, módulos e hashes. Não aplicar hot reload nem alterar o cliente público.
7. Para desfazer posteriormente, parar jogo e servidor, conferir que os destinos ainda correspondem aos hashes instalados e restaurar somente os arquivos registrados em `installed.json` a partir do backup. Arquivos novos devem ser removidos apenas se ainda forem os mesmos. Não restaurar snapshots de jogadores ou inventários. Reiniciar e conferir os módulos.

O pacote privado contém 20 destinos: cinco arquivos do servidor, seis recursos do Northstar e nove artefatos do mod de estandartes. Caminhos e hashes privados permanecem nos relatórios locais; o Acervo recebe só esta documentação.

## Verificação

- **47 testes de Casas:** catálogo/validação, permissões, persistência, revisão, todos os 24 formatos, separação cidade/costas, normal maps, aplicação pelo cliente, mundo/célula, ciclo de vida e transporte.
- **20 testes de UI de Guildas:** abertura/animação, troca de facção, layout, seletores, controles, contexto da Biblioteca e permissões das funções.
- **NIF real reaberto:** todas as faces do colisor têm área positiva; superfície fechada; pesos normalizados; ponteiras, textura invisível, referências de normal map e XML conferidos.
- **Navegador sem jogo:** cinco escolhas, seleção, payload de gravação, duas larguras e nenhum erro de página. Prévias identificadas como técnicas.
- **Pendente:** vento e iluminação no Skyrim, posicionar/remover/recarregar, atravessar portas, reconectar, custo com várias bandeiras e confirmação com dois clientes reais. Nenhum teste acima equivale a esses aceites.

## Achado do reteste real

**13/12 — reteste real R61:** Skyrim abriu e conectou o personagem principal. O cliente aplicou as texturas R5 ao mastro e às bandeiras urbanas. A leitura dos ossos em movimento identificou que a DLL procedural `AetheriusStandardWind` desloca também a coluna central, embora o XML a marque como fixa. O código nativo confirma escrita direta das posições, fora da resolução de colisão FSMP. A R61 não fica homologada para interseção: preparar correção na DLL para fixar a costura central e limitar o pano ao semiplano dianteiro do mastro. Instalação da DLL exige jogo fechado; não substituir arquivo em uso. Teste da aba Rasgos no CEF real ainda em andamento.

A candidata R61.1 manterá os pontos fixos superiores e centrais e limitará o deslocamento local do pano a y ≤ 7 unidades. A face dianteira da madeira começa em y ≈ 9,6. Pesos de skin não negativos e normalizados conservam o limite por interpolação. Isso é um limite geométrico do movimento procedural, não uma alegação de simulação física entre máquinas. Requer testes nativos, novo build, instalação fria e novo reteste.

## Entrega R61.1 e prova no Skyrim

**13/12 — R61.1 instalada e retestada:** corrigida a DLL de vento, com backup e troca após fechamento do Skyrim autorizado pelo solicitante. Servidor permaneceu ativo. Build nativo aprovado em 25 verificações e 5.702.400 posições calculadas. No cliente real reconectado, 10 amostras/240 posições de ossos confirmaram costura central fixa, limite dianteiro e movimento das laterais. Texturas R5 foram aplicadas ao mastro e às bandeiras próximas. Sem crash observado no intervalo. Cliques da aba Rasgos no Skyrim continuam pendentes: ferramenta de Windows interrompida por entrada física/janela minimizada; não confundir com aprovação dos testes de navegador. Dois clientes e desempenho prolongado também pendentes.

A costura central não se deslocou no plano do pano (desvio medido 0). A posição máxima medida no eixo local dianteiro foi 7,0024, compatível com limite de 7 e arredondamento em coordenadas de mundo; madeira inicia em aproximadamente 9,6. Um ponto livre da lateral percorreu cerca de 33,3 unidades entre amostras. Controles de movimento estavam habilitados em todas as amostras. Não é uma análise de todos os vértices ao longo de uma sessão nem homologação multiplayer. A malha tem pesos normalizados não negativos, portanto seu movimento por interpolação conserva o limite do semiplano.

Arquivos adicionais de código: `native/standards/StandardWindMath.h`, `StandardWindTest.cpp` e versão 1.0.1 de `StandardWind.cpp`. Build apenas do alvo `AetheriusStandardWind`; nenhuma DLL global do FSMP foi trocada. O registro privado da instalação contém hashes e o backup da DLL anterior. Reverter com o jogo fechado, restaurando apenas essa DLL a partir do backup conferido.
