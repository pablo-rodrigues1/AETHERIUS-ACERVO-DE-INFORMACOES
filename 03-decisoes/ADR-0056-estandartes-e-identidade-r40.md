---
titulo: Estandartes personalizados e identidade visual R40
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [casas, estandartes, ui, sincronizacao]
relacionados: [../02-sistemas/expansao-dos-paineis/estandartes-e-tema-r40.md]
---

# ADR-0056 — Estandartes personalizados e identidade visual R40

## Resumo

Casas Maiores começam com a identidade da capital; Menores com tecido preto e símbolo de povoado uniforme. Rei/Lorde e Mão editam o estandarte dentro do próprio painel. A integração 3D depende de capacidade nativa comprovada e não fica habilitada pela mera presença do FSMP.

## Contexto

O solicitante pediu cantos arredondados, preto translúcido, bordas discretas, brasões fiéis à referência e o catálogo das três imagens enviadas, substituindo a coleção autoral, com 20 cores e borda nórdica comum. Também pediu mastro no terreno e estandarte menor nas costas, com física semelhante aos cabelos/capas, sem tornar o servidor pesado. O laboratório tem um cliente ativo e histórico de crashes; não cabe substituir componentes físicos abertos ou declarar validação multiplayer por uma prévia HTML.

## Opções consideradas

| Opção | Benefício | Limite |
|---|---|---|
| Transmitir cada quadro do tecido | Aproxima o tecido entre máquinas | Custo contínuo desnecessário de rede/servidor |
| Desenho/posição autoritativos e tecido local | Estado coerente e tráfego por alteração | Exige recursos e renderizador nativos homologados |
| Habilitar botões apenas com FSMP instalado | Simples detecção de DLL | Não comprova suporte a mastros de cenário nem desenho personalizado |

## Decisão

Usar a segunda opção. 24 escolhas nos fatores geométricos, 20 cores, 73 símbolos fornecidos e nove identidades de Hold vetoriais e versões de alta definição para revisão. Servidor valida identidade, permissões, revisão e posicionamento. Transporte por diferença; nenhuma simulação de ossos no servidor. Um mastro por Casa e um acessório de costas por integrante; apenas líder posiciona mastro. Saída remove vínculo.

Tema compartilhado: preto com 70% de opacidade, cantos de 16 pixels e borda branca muito discreta. Cores institucionais concentradas no tecido. Menus nativos preservados. Montar acampamento reutiliza Construção e protege o rascunho já aberto.

O tema/editor foram aplicados e confirmados no privado. O provedor físico 3D permanece pendente/desabilitado, com contrato documentado; essa limitação não é removida por testes unitários aprovados. Publicação no Acervo é somente Markdown, sem implantação no público.

## Consequências

- Permissões de edição e revisão são verificadas no servidor.
- A coleção de alta definição não aumenta o tráfego por quadro.
- O desenvolvimento gráfico nativo e o teste com dois clientes humanos continuam necessários antes de liberar mastros/mochilas.
- [Guia público](../02-sistemas/expansao-dos-paineis/replicacao-publica-r40.md) distingue o que foi instalado, o que é conceito e o que precisa ser implementado.
