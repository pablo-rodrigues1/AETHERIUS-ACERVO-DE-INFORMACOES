---
titulo: Catálogo do Artífice, Atadura de Linho, carvão e picareta nórdica
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-11-29
tags: [profissoes, artifice, alfaiate, ferreiro, minerador, catalogo, ferramentas]
relacionados: [ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md, ADR-0031-pools-do-fazendeiro-por-posse.md, ../02-sistemas/profissoes/catalogo-e-progressao.md, ../02-sistemas/profissoes/artesanato.md, ../02-sistemas/northstar/decisoes-de-gameplay.md]
---

# ADR-0040 — Catálogo do Artífice, Atadura de Linho, carvão e picareta nórdica

## Resumo
O Artífice Novato passa a fabricar picaretas (junto com o Ferreiro), forcados, a bolsa de alquimista e tochas. A Atadura de Linho vira receita do Alfaiate Novato (1 couro → 2), com exceção de preparo. O carvão do Artífice vem do bônus do Minerador. A picareta nórdica fica só no Ferreiro Mestre, custa 3 lingotes de ébano a mais e vale como ferramenta de mineração.

## Contexto
No reteste de 29/11 o catálogo do Artífice estava pequeno: faltavam as ferramentas que as profissões de coleta exigem (picareta, forcado, bolsa) e tochas. A Atadura de Linho (`RuinsLinenPile01`) é preparo do Alfaiate e insumo do Artífice, mas não era saída de nenhuma receita: a única origem era loot. Sem ataduras, o Alfaiate não conseguia começar nenhuma oficina.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Ferramentas só no Ferreiro | Exclusividade mantida | Artífice sem itens básicos; Fazendeiro e Herbalista dependem de uma profissão só |
| Picaretas em Ferreiro e Artífice | Mais oferta da ferramenta mais usada | Quebra a regra de item em uma profissão só (exceção explícita) |
| Atadura só por loot | Nada a mudar | Alfaiate travado na primeira oficina |
| Atadura como receita do Alfaiate, com exceção de preparo | Destrava o Alfaiate | Exige regra especial no motor da oficina |

## Decisão
1. **Picaretas:** exceção à exclusividade. Ferreiro **e** Artífice Novato fabricam, com os mesmos materiais (2 lingotes de ferro + 1 lenha) e IDs de receita próprios.
2. **Forcados** `Pitchfork001/002` (`Skyrim.esm|0F5D07/0F5D08`): Artífice Novato, 2 lingotes de ferro + 1 lenha cada. É a ferramenta do Fazendeiro.
3. **Bolsa** `ARMOAlchSatchelLight` (`Alchemist Outfit Variations.esp|000861`): Artífice Novato, 1 couro + 4 tiras, na forja. É a ferramenta do Herbalista.
4. **Tochas:** as duas existentes, Artífice Novato, 1 lenha + 1 tira.
5. **Atadura de Linho:** Alfaiate Novato, 1 `Leather01` (`Skyrim.esm|0DB5D2`) → 2 `RuinsLinenPile01` (`Skyrim.esm|034CD6`), no curtume.
6. **Exceção de preparo:** quando a saída da receita é o próprio item de preparo da profissão, a posse inicial do preparo é dispensada. Custo e minijogos continuam obrigatórios; as outras receitas seguem exigindo o preparo.
7. **Carvão** `Charcoal` (`Skyrim.esm|033760`), preparo do Artífice: a fonte governada é o **bônus do Minerador** Novato (um por ciclo de ferro). Nenhuma fonte nova é criada; a receita de reciclagem do GlassMaking segue fora das profissões.
8. **Picareta nórdica** (`Dragonborn.esm|0398E6` e `Dragonborn.esm|0206F2`): só **Ferreiro Mestre**; sai do Ferreiro Novato e do Artífice. Custa 2 lingotes de ferro + 1 lenha + 3 `IngotEbony` (`Skyrim.esm|05AD9D`). Entra na lista de ferramentas do Minerador.

## Consequências
- (+) Coletores conseguem suas ferramentas por mais de uma via; o Alfaiate deixa de travar.
- (+) A picareta nórdica fica como item de prestígio do Mestre, com espaço para algo especial depois.
- (−) A picareta nórdica só aparece quando o dev liberar o Mestre do Ferreiro (bloqueado globalmente).
- (−) O carvão depende de transferência entre personagens quando o Artífice não minera; comércio dessa troca não foi verificado.
- (−) Instalado só no servidor local; aguarda reteste em jogo.
