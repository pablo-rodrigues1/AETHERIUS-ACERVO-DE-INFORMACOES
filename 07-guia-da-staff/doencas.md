---
titulo: Como funcionam as doenças
tipo: guia-staff
status: ativo
responsaveis: [Melekyy, pablo-rodrigues1]
atualizado: 2026-12-12
tags: [staff, doencas, sobrenatural, pocoes]
fonte_tecnica: [../02-sistemas/doencas/README.md]
relacionados: [sobrenatural/maldicoes.md]
---

# Como funcionam as doenças

> **Mudança a caminho (12/12/2026):** as doenças ainda não estão no servidor oficial e as regras vão mudar. O contágio continua, mas cada pessoa só terá uma chance por encontro (depois de 15 segundos perto). Cada doente vai poder passar a doença para no máximo 3 pessoas a cada 10 minutos. **Dentro dos templos dos Divinos (Kynareth em Whiterun, Mara em Riften, Dibella e o Santuário de Talos em Markarth, Talos em Windhelm e os Divinos em Solitude) ninguém pega doença.** Vampiros, lobisomens e bruxas não pegam doença, mas passam a da sua maldição. Qualquer doente pode passar a doença adiante, sem limite de cadeia. Este guia será atualizado quando a nova versão estiver pronta.

## Em uma frase
Jogadores vampiros, lobisomens e bruxas passam doenças para quem chega perto; o doente fica mais fraco com o tempo, mostra um sintoma de vez em quando e pode passar a doença adiante, até tomar a cura certa da sua doença.

## As três doenças
| Doença | Quem passa | Sintoma | O que piora | Única cura |
|---|---|---|---|---|
| Peste do Sangue | Vampiro | Tosse | A Vida volta pela metade da velocidade | Poção de Curar Doença |
| Agonia Pestilenta | Lobisomem | Cruza os braços tremendo, com uma nuvem de insetos em volta, e som de coceira | O Vigor volta pela metade da velocidade | Goodberry |
| Praga Louca | Bruxa | Gargalhada de louco que todos ouvem; o doente ouve risos sinistros na cabeça | A Magia volta pela metade da velocidade | Medicina de Sathare |

## Como funciona
1. **Pegar a doença:** quando alguém chega a 10 metros de um jogador sobrenatural, tem 50% de chance de pegar a doença dele, uma vez por encontro. Chegar perto de um doente tem 30% (50% se ele estiver no estágio Crítico). Golpes também contam. **Usando qualquer máscara** (quem está saudável ou quem está doente), a chance cai para **10%**.
2. **Incubação:** nos primeiros 10 minutos não acontece nada visível e a pessoa ainda não passa a doença.
3. **Fraqueza em degraus:** Vida, Magia e Vigor máximos caem para 80% aos 10 minutos, 60% aos 25 minutos e 40% aos 40 minutos.
4. **Crítico:** com 1 hora de doença, os três caem para 20% e a pessoa passa a doença com 50% de chance.
5. **Poções comuns:** recuperam Vida, Magia e Vigor normalmente, mas só até o máximo reduzido. O máximo só volta com a cura.
6. **Sintoma:** a cada 3 minutos (tosse, coceira ou risada). Quem está perto vê e ouve, vindo da direção certa.
7. **Aviso:** a cada 5 minutos aparece no canto da tela que você está doente.
8. **Cura:** cada doença tem a sua: **Poção de Curar Doença** (Peste do Sangue), **Goodberry** (Agonia Pestilenta) ou **Medicina de Sathare** (Praga Louca). A cura errada não faz nada. Com a cura certa, a pessoa volta ao normal e fica **2 dias imune**. Depois disso, se chegar perto de um doente, pode pegar de novo com a chance normal.

O tempo da doença só corre com o personagem online e vivo. Sair do jogo ou morrer **não cura**, e o sistema de mortes **não devolve** a Vida, Magia e Vigor perdidos.

## Exemplo prático
> Um jogador passa perto de um jogador lobisomem e pega a Agonia Pestilenta. Dez minutos depois aparece o aviso no canto da tela, ele começa a se coçar e o fôlego demora a voltar. Um amigo que chega perto também pega. Os dois comem Goodberry e ficam curados; Poção de Curar Doença não serviria.

## Tabela rápida
| Situação | Valor | Observação |
|---|---|---|
| Perto de jogador sobrenatural | 50% | Uma chance por encontro, até 10 m |
| Perto de um doente | 30% | 50% se ele estiver Crítico |
| Usando máscara | 10% | Vale máscara no saudável ou no doente |
| Incubação | 10 min | Não transmite nem mostra sintoma |
| Perda de status | 80% → 60% → 40% → 20% | Aos 10 min, 25 min, 40 min e 1 h |
| Regeneração | −50% | Do atributo da doença |
| Sintoma | a cada 3 min | Todos por perto ouvem |
| Imunidade após cura | 2 dias | Depois pode pegar de novo |

## Perguntas comuns de jogadores
- **Morrer cura?** Não. O tempo da doença para enquanto você está caído ou fantasma, e a perda de status continua depois de renascer.
- **Máscara ajuda?** Sim. Qualquer máscara baixa a chance de pegar (ou de passar) para 10%.
- **Depois de curado posso pegar de novo?** Sim, depois de 2 dias de imunidade.
- **Deslogar cura?** Não. A doença volta de onde parou.
- **Qualquer poção serve?** Não. Cada doença tem uma única cura (veja a tabela). Poções de Vida, Magia e Vigor enchem a barra, mas não devolvem o máximo perdido.
- **Posso pegar duas doenças?** Não, uma de cada vez.

## O que a Staff pode e não pode fazer
- Pode infectar ou curar um personagem pela ferramenta de administração do servidor, para eventos ou correções.
- Não deve dar maldições pelo sistema de doenças: vampirismo, licantropia e bruxaria continuam no Sobrenatural.

## Quer o detalhe técnico?
Veja [Sistema de Doenças](../02-sistemas/doencas/README.md).
