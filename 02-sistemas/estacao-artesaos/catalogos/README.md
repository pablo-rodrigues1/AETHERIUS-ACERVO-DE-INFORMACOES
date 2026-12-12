---
titulo: Catálogos detalhados das profissões artesanais
tipo: referencia
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-12
tags: [profissoes, artesanato, catalogo]
relacionados: [../README.md, ../../../03-decisoes/ADR-0069-regras-de-design-bancadas-v3.md, ../../../03-decisoes/ADR-0070-hud-passo-a-passo-e-sala-fixa.md]
---

# Catálogos detalhados das profissões artesanais

## Resumo

Índice dos catálogos V3 de cinco profissões e cinco graus, com 4278 receitas: 3874 habilitadas e 404 bloqueadas. As tabelas detalham produto, insumos, alternativas, rendimento, fluxo e motivo curto de bloqueio.

<!-- Gerado por docs/catalogo/acervo/gerar_acervo.py; não editar manualmente. -->

## Catálogos por profissão e grau

| Profissão | Grau | Receitas | Habilitadas | Bloqueadas | Catálogo |
|---|---|---:|---:|---:|---|
| Artífice | Novato | 35 | 34 | 1 | [artifice-novato.md](artifice-novato.md) |
| Artífice | Aprendiz | 54 | 25 | 29 | [artifice-aprendiz.md](artifice-aprendiz.md) |
| Artífice | Adepto | 131 | 113 | 18 | [artifice-adepto.md](artifice-adepto.md) |
| Artífice | Especialista | 77 | 61 | 16 | [artifice-especialista.md](artifice-especialista.md) |
| Artífice | Mestre | 36 | 33 | 3 | [artifice-mestre.md](artifice-mestre.md) |
| Cozinheiro | Novato | 64 | 62 | 2 | [cozinheiro-novato.md](cozinheiro-novato.md) |
| Cozinheiro | Aprendiz | 25 | 18 | 7 | [cozinheiro-aprendiz.md](cozinheiro-aprendiz.md) |
| Cozinheiro | Adepto | 27 | 18 | 9 | [cozinheiro-adepto.md](cozinheiro-adepto.md) |
| Cozinheiro | Especialista | 21 | 21 | 0 | [cozinheiro-especialista.md](cozinheiro-especialista.md) |
| Cozinheiro | Mestre | 12 | 11 | 1 | [cozinheiro-mestre.md](cozinheiro-mestre.md) |
| Alfaiate | Novato | 539 | 539 | 0 | [alfaiate-novato-1.md](alfaiate-novato-1.md) · [alfaiate-novato-2.md](alfaiate-novato-2.md) |
| Alfaiate | Aprendiz | 468 | 414 | 54 | [alfaiate-aprendiz-1.md](alfaiate-aprendiz-1.md) · [alfaiate-aprendiz-2.md](alfaiate-aprendiz-2.md) |
| Alfaiate | Adepto | 176 | 176 | 0 | [alfaiate-adepto.md](alfaiate-adepto.md) |
| Alfaiate | Especialista | 274 | 274 | 0 | [alfaiate-especialista.md](alfaiate-especialista.md) |
| Alfaiate | Mestre | 46 | 46 | 0 | [alfaiate-mestre.md](alfaiate-mestre.md) |
| Curtidor | Novato | 182 | 169 | 13 | [curtidor-novato.md](curtidor-novato.md) |
| Curtidor | Aprendiz | 97 | 26 | 71 | [curtidor-aprendiz.md](curtidor-aprendiz.md) |
| Curtidor | Adepto | 389 | 381 | 8 | [curtidor-adepto-1.md](curtidor-adepto-1.md) · [curtidor-adepto-2.md](curtidor-adepto-2.md) |
| Curtidor | Especialista | 400 | 390 | 10 | [curtidor-especialista-1.md](curtidor-especialista-1.md) · [curtidor-especialista-2.md](curtidor-especialista-2.md) |
| Curtidor | Mestre | 27 | 27 | 0 | [curtidor-mestre.md](curtidor-mestre.md) |
| Ferreiro | Novato | 119 | 113 | 6 | [ferreiro-novato.md](ferreiro-novato.md) |
| Ferreiro | Aprendiz | 125 | 11 | 114 | [ferreiro-aprendiz.md](ferreiro-aprendiz.md) |
| Ferreiro | Adepto | 496 | 480 | 16 | [ferreiro-adepto-1.md](ferreiro-adepto-1.md) · [ferreiro-adepto-2.md](ferreiro-adepto-2.md) |
| Ferreiro | Especialista | 273 | 270 | 3 | [ferreiro-especialista.md](ferreiro-especialista.md) |
| Ferreiro | Mestre | 185 | 162 | 23 | [ferreiro-mestre.md](ferreiro-mestre.md) |

## Destaques e decisões aplicadas

- **Tecido de Algodão da Tundra:** três Algodões da Tundra (`Skyrim.esm|03F7F8`) produzem uma unidade de tecido (`AETHERIUS - PROFISSOES.esp|000801`) no Alfaiate.
- **Nirn Necessities:** 34 produtos (20 do Artífice e 14 do Alfaiate) constam fundidos em `AETHERIUS - PROFISSOES.esp`; os créditos incluem Everglaid. As permissões para redistribuição externa ainda precisam ser confirmadas.
- **Animarium:** as receitas de Pedras da Alma estão no Artífice, com fluxo de Animarium e alternativas de garrafa por grau.
- **Skooma:** 8 variantes no Cozinheiro Mestre, feitas no alambique; por decisão do usuário, ilegalidade é regra de RP e não gera trava de legalidade no código.
- **Bebidas:** o catálogo do Cozinheiro contém 45 receitas de bebida, incluindo Água, Leite, vinhos, hidroméis, fermentados, destilados e as variantes de skooma.
- **Ferreiro:** os cinco graus também estão listados. As 10 receitas sem insumos/custo são mostradas bloqueadas por B1 até receberem custos definidos.

## Autoridade do servidor

O cliente envia a intenção de fabricar uma receita. O servidor valida receita, estação, grau e inventário, e decide o resultado, consumo, qualidade e XP. Este catálogo descreve os dados da proposta; não concede itens nem substitui as validações do servidor.

## Insumos

A lista consolidada de materiais, FormIDs e profissões produtoras está em [insumos](insumos.md).

## Fonte e leitura

Os detalhes vêm dos 20 JSONs V3 das quatro bancadas e dos cinco JSONs V3 do Ferreiro, cruzados com `decisoes-por-receita.csv`. A lista se limita às receitas presentes nesses arquivos. O gerador usa o campo `Name` do registro vencedor na load order; nomes não traduzidos pelo plugin permanecem no idioma fornecido pelo jogo/mod.
