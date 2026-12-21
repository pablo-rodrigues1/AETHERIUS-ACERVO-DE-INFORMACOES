---
titulo: Poderes e transformações do Sobrenatural na v0.54.0
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-20
tags: [sobrenatural, poderes, transformacao, ritual]
relacionados: [../02-sistemas/sobrenatural/README.md, ../02-sistemas/lobisomem/README.md, ADR-0020-sobrenatural-transformacao-forcada.md]
---

# ADR-0085 — Poderes e transformações do Sobrenatural na v0.54.0

## Resumo
A direção definiu D1–D9 em 19/12. A versão implantada em 20/12 reúne as duas vias de transformação no servidor e distingue efeitos em jogadores e em NPCs. O Codex descreve o sistema implementado.

## Contexto
O botão do painel e o poder podiam divergir em duração, recarga e contagem da compulsão. A concessão de Lorde precisava sobreviver à volta ao corpo humano sem liberar vantagens aos demais vampiros.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter relógios separados | Preserva os caminhos anteriores | Trocar de via permite contornar o intervalo |
| Compartilhar o relógio de cada forma por personagem | Mantém a mesma regra no painel e no poder | Exige persistir prazos e reconciliar a reconexão |

## Decisão
| Caso | Regra no servidor |
|---|---|
| D1, D7 e D9 · Lorde | O Setor autoriza individualmente, sem estágio mínimo. Forma de até 10 min e intervalo de 2 h. Reconectar preserva o prazo restante. Vantagens e poderes próprios do Lorde, inclusive Rigor Mortis, valem também na forma humana. Reverter exige transformação ativa. |
| D2 · Fera | Até 10 min e intervalo de 2 h na transformação voluntária. A entrada confirmada zera as 72 h online de compulsão. Cada noite cheia de Masser mantém a obrigação. Só a forma voluntária permite antecipar a volta. |
| D3 · Sobrecarga | Acima de 100 de Vínculo, magia máxima a 150%. Cada bloco completo de 50 acima de 100 soma 50 pontos percentuais à regeneração e uma vaga de servo comum, até quatro blocos. A queda do limite preserva os excedentes e impede nova invocação comum enquanto houver excesso. |
| D4 · Uivos | Caçada detecta vida desde o Iniciado. Terror no Ômega causa medo apenas em NPCs. Em jogador elegível reduz armadura e resistência a dano em 20% por 10 s, sem tirar controle. Reaplicar renova o prazo. Licantropos são imunes nas duas formas. Fúria no Alfa eleva velocidade, velocidade de ataque e regeneração. |
| D5 · Enxame Devorador | Dura 40 s. Recarga de 60 s contada da ativação. |
| D6 · Sol | Das 7h até antes das 19h, interior, chuva e neve protegem. Cobertura exterior, água e céu nublado deixam o vampiro exposto. O Eclipse da Corrupção do Sangue suspende o dano. |
| D8 · Reserva | Sedução e Reanimação não gastam sangue. A transformação do Lorde solicita 5 da Reserva. A isenção não se estende a todos os poderes. |
| Ritual do Véu | A runa roxa aparece sob a bruxa durante o ritual, inclusive para quem chega depois. Some ao concluir ou interromper. Feitiços comuns não a exibem. |

## Consequências
- (+) O servidor associa concessões à origem, decide efeitos e mantém os prazos. O cliente apresenta as mudanças e confirma a aplicação de magias.
- (−) A luz da Seta Sombria depende da medição local. A navegação e as portas sincronizadas não provam visibilidade tridimensional. A equipe ainda precisa medir os efeitos em jogo.
