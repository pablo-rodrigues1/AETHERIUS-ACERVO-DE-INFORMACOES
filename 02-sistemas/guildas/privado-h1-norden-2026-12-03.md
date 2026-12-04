---
titulo: Guildas H1 e visual Norden no privado
tipo: referencia
status: ativo
atualizado: 2026-12-03
responsaveis: [Melekyy, kdu]
tags: [guildas, northstar, privado, homologacao]
relacionados: [README.md, entrega-dev-2026-11-30/00-leia-primeiro.md, ../northstar/README.md]
---

# Guildas H1 — conferência privada e correção visual

## 03/12/2026 — correção visual Norden e Guildas H1 no privado

O usuário corrigiu a direção visual: **branco, preto e cinza; sem o verde antigo**. Consultados Northstar/ADR-0038 e o guia DESIGN, especialmente cores 2.1, tipografia e variante Classe/Casas: superfície preta 73% opaca, cantos retos, filetes cinza, Sovngarde e ícones claros. A correção afeta Rei, Lorde, Banco, Residências, Comércios e a apresentação das Guildas. Modelos, botões e ações de Guildas continuam os do H1; não foram redesenhados os fluxos.

O privado já tinha o mesmo código de lógica H1/1.4.0 do projeto indicado pelo Acervo. A base foi reaproveitada, com Magos, Alquimistas, Companions e Irmandade. Full preflight carregado sem erros/avisos; 68 passagens do Colégio, 104 tomos e ponte/baús/sedes registrados. Livros comuns reativados com adaptador local v11 e plugin próprio já instalado, sem adicionar/reordenar plugins. Inventário/assinatura/cópia testados no addon isolado; editor nativo e uso com dois humanos ainda precisam de homologação visual.

**Provas:** 164 testes de Guildas, ensaios nativos de cargos/portas e ensaio de tomos, materiais, livros físicos e transferências passaram. Corrigidos roteiros de teste históricos que não esperavam os três segundos de craft e permitiam reposicionar o baú com o mesmo Lorde. Nove verificações visuais confirmaram Sovngarde, paleta neutra e cantos retos. Comércios: 11 testes SQL após corrigir a inicialização de imóvel isento com data legada; prazo configurado incompatível continua sendo recusado. Isenção e IPTU excepcional atual preservados.

Servidor privado reiniciado com backup. Inventário e 15.430 septins preservados; Miudezas/IPTU/vencimento/tesouro sem alterações. Nomeação de Ouvinte e destino perto da Porta Negra de Falkreath realizados por pedido expresso de teste, preservando demais vínculos. Não há implantação pública. O primeiro carregamento gerou crash nativo de chamada nula em câmera/oclusão, com HDT-SMP/Skyrim Platform na pilha; logs anteriores também apresentam crashes nativos. Causa não comprovada, cliente em reteste; não declarar estabilidade ou aceite visual completos.

Ladrões, novos portais/ritual, tributos e demais contratos/backlog H1 permanecem separados da base ativa; funções puras de referência não são anunciadas como sistemas instalados. Não foram ativadas cobranças paralelas.

## Reteste posterior — 03/12, cena exterior

O usuário esclareceu que a última queda ocorreu ao caminhar no mapa após sair para Skyrim, e não ao abrir Y ou apertar E. O cliente permaneceu vários minutos no interior de Falkreath. O crash de 23:33:58 envolve NavMeshObstacleManager e FXAmbSnowBlowingSm.nif, diferente da assinatura anterior de câmera/oclusão. A assinatura anterior também reapareceu sem editor de livros e sem HDT-SMP; esses testes não demonstraram causa nesses componentes. A física original foi restaurada. Nenhuma correção de estabilidade em gameplay foi confirmada; manter o diagnóstico aberto, sem declarar homologação dos painéis no cliente.
