---
titulo: HUD com passo a passo e sala fixa conforme os desenhos
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-12
tags: [profissoes, artesanato, bancadas, ux]
relacionados: [ADR-0069-regras-de-design-bancadas-v3.md, ADR-0060-politica-falha-artesaos.md, ../02-sistemas/estacao-artesaos/README.md, ../02-sistemas/estacao-artesaos/bancada-artifice.md]
---

# ADR-0070 — HUD com passo a passo e sala fixa conforme os desenhos

## Resumo
As bancadas passam a mostrar a receita e o passo a passo no canto superior esquerdo. Uma falha não
encerra o processo. Cada sala segue o desenho do dev, com todos os objetos sempre presentes. Esta
decisão revisa as regras 2 e 3 do [ADR-0069](ADR-0069-regras-de-design-bancadas-v3.md) e substitui
a regra "sem hand holding" de 30/11 da [bancada do Artífice](../02-sistemas/estacao-artesaos/bancada-artifice.md).

## Contexto
O ADR-0069 previa uma cena por receita e um realce da próxima ferramenta. O documento de 30/11
pedia o contrário: nenhuma indicação da sequência e falha no fim. Ao avaliar as vistas gerais de
12/12, o dev lembrou que as salas devem seguir os desenhos dele.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Sem orientação, com falha no fim (30/11) | Curva de aprendizado | Frustra e pune o jogador com perda de material |
| Só realce 3D (ADR-0069) | Indica o próximo passo | Não mostra a receita inteira |
| Receita e passo a passo no HUD, sem falha que encerre | Fluxo claro e reconhecível | Menos descoberta |
| Cena por receita | Menos objetos na tela | Sala diferente do desenho e irreconhecível |
| Sala fixa conforme o desenho | Fiel ao design e reconhecível | Mais objetos sempre visíveis |

## Decisão
1. O canto superior esquerdo mostra a receita escolhida e o passo a passo.
2. Falhas não encerram o processo.
3. Cada sala segue o desenho do dev, com todos os objetos sempre presentes. A receita muda só o
   que fica sobre a mesa e o que é usado. Os desenhos existem para Artífice, Cozinheiro, Curtidor e
   Ferreiro. O Alfaiate será completado a partir das imagens da profissão.
4. As estantes dos desenhos (moldes, utensílios e garrafas) são prateleiras de parede em tamanho
   real, não móveis grandes de chão.

Os detalhes ainda em aberto (custo de um erro, falhas terminais do ADR-0060, cancelamento e tempos
mínimos) estão no [diário](../02-sistemas/estacao-artesaos/diario.md) e aguardam o dev.

## Consequências
- (+) O fluxo fica reconhecível, e as salas ficam iguais ao design do dev.
- (−) Artífice, Cozinheiro, Alfaiate e Curtidor precisam ter a sala refeita.
- (−) O ADR-0060 precisa ser revisto quanto ao que ainda conta como falha terminal.
