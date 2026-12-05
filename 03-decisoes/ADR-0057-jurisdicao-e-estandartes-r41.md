---
titulo: ADR-0057 - Jurisdição física e estandartes R41
tipo: decisao
status: aceito
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [casas, territorio, sincronizacao, iptu]
relacionados: [ADR-0056-estandartes-e-identidade-r40.md, ../02-sistemas/expansao-dos-paineis/regras-e-integracao-r41.md]
---

# ADR-0057 - Jurisdição física e estandartes R41

## Contexto

O solicitante reafirmou nove escolhas de lealdade com 15 dias, comércios comprados sem bancadas, coleta fiscal restrita à cidade, nome cosmético alterável uma vez e regras diferentes de permanência para mastro e costas.

## Decisão

Lealdade não muda geografia nem autoridade fiscal. Líder, Mão e Responsável da Moeda de Casa Maior ou Menor atuam somente na própria cidade. Isso atualiza a regra anterior que reservava a coleta apenas ao Responsável da Moeda nas Casas não legadas. Residências não é modificado: Casas fornece a autorização transacional.

Nome de painel é metadado cosmético, com alteração única pelo líder e sem reinício por sucessão. Comércios usa snapshot autoritativo somente de leitura, filtrado por compra/cidade/hold, sem consulta SQL por jogador a cada tick.

Costas expira em 30 minutos reais; chão permanece até remoção por qualquer aliado/inimigo próximo segurando E por dez segundos contínuos. O servidor mede o tempo e valida sessão/alvo/mundo/distância/pulsos.

Zona do mastro é circular e local; parâmetro inicial de 4.096 unidades, consulta exata, 64 segmentos visuais e cor principal do tecido. Mais recente prevalece em sobreposição. Não modifica o domínio político de holds. Essa escala e precedência são escolhas técnicas iniciais documentadas, configuráveis para homologação.

## Consequências e estado

Servidor, persistência, protocolos e UI foram testados/aplicados no privado. Parte gráfica 3D e desenho/hover de mapa continuam pendentes. Não declarar `fsmpVerified`, `groundVerified` ou `backVerified` verdadeiros por testes com mocks. Não habilitar a capacidade para ocultar a ausência do renderer. O Acervo recebe documentação; implantação pública exige integração e aceite próprios.
