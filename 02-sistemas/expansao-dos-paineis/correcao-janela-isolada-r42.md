---
titulo: R42 - editor e personalização na janela isolada do Northstar
tipo: sistema
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [northstar, casas, ui, correcao, homologacao]
relacionados: [regras-e-integracao-r41.md, replicacao-publica-r41.md]
---

# Correção do caminho real do painel

A reclamação do solicitante revelou uma lacuna da verificação R40/R41: o teste real abriu o painel direto, enquanto a entrada pelo Northstar usa uma janela `iframe` isolada. Os recursos aplicados no documento pai não atravessam essa separação. A janela interna conservava um renderizador anterior, sem nome cosmético, e o catálogo/editor de estandartes não carregava.

Isso corrige o alcance da evidência anterior: os testes de domínio e o painel direto passaram, mas não demonstravam o editor no caminho Northstar efetivamente usado pelo jogador.

## Correção aplicada no privado

- Carregar `modules/house/standards.js` antes de `house-render.js` e `house-module.js` no manifesto instalado; incluir `standards.css`.
- Carregar CSS compartilhado e ornamentos no próprio documento isolado, sem tentar acessar seu DOM a partir do pai.
- O catálogo publica sua referência explicitamente em `window`, inclusive quando o ambiente expõe `globalThis` separado ou um objeto `module`.
- Atualizar o renderizador de Casas e gerar o de Guildas da versão atual, evitando o renderizador antigo da distribuição base.
- Atualização em execução usa a ponte autenticada do host para o ID numérico da view. O transporte de operador é somente do laboratório e não integra o protocolo público.

Persistência: `northstar-panel-manifest.js` fornece as transformações idempotentes do manifesto/documento. A instalação privada guarda backup, altera somente recursos próprios da UI e não sobrescreve o bundle ou DLL em uso.

## Evidência e limites

No cliente Skyrim aberto, a janela isolada confirmou estandarte habilitado para o Rei, botão de alteração de nome, 83 escolhas de brasão, sete categorias do editor e ornamentos. O editor foi aberto e os brasões apareceram em captura real do jogo. Nenhum nome/desenho foi salvo durante a conferência; não se consumiu a renomeação única.

Casas passou em 234 testes automatizados, incluindo regressão de contexto CEF e ordem de carregamento. Essa verificação não afirma homologação de cliques de dois jogadores nem física 3D.

## Escopo reafirmado pelo solicitante

O escopo inclui todas as solicitações desde 11h26 de 05/12, e não apenas a correção visual: tema/bordas de todos os painéis, brasões/cores, editor, nomes, Thalmor, guildas, integração com residências, estandartes físicos e zonas locais. A coleção atual segue as últimas imagens; as criações retiradas não devem reaparecer.

O reparo da janela isolada não conclui os acessórios 3D. Mastro no chão, costas com FSMP e desenho/hover da área local no mapa permanecem em desenvolvimento e não devem ser marcados como prontos ou habilitados por um sinalizador falso. A entrega pública deve incorporar esta correção e aguardar a evidência das etapas restantes.
