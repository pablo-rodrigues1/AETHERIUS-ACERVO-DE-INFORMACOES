---
titulo: Como funciona a Alquimia
tipo: guia-staff
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-20
tags: [staff, alquimia, pocoes, venenos, toxicidade]
fonte_tecnica: [../../02-sistemas/alquimia/README.md]
relacionados: [README.md, como-funcionam-as-profissoes.md]
---

# Como funciona a Alquimia

## Em uma frase
O Alquimista mistura ingredientes numa bancada (ou num kit de bolso) para fazer poções e venenos. Beber poções demais deixa o personagem intoxicado.

## Como funciona
1. Só quem tem a carreira **Alquimista** consegue usar a bancada de alquimia e o Kit Portátil.
2. O jogador escolhe 2 ou 3 ingredientes. A tela mostra uma prévia e **ainda não gasta nada**.
3. Ao confirmar, começa uma contagem de tempo. Os ingredientes só saem do inventário **quando a poção fica pronta**.
4. Dá para fazer até 5 poções de uma vez na bancada (3 com refino, 2 no kit).
5. O **Kit Portátil** funciona em qualquer lugar, mas faz poções com metade da força e demora 6 vezes mais.
6. O preparo à mão (minigame Hearthbrew) é opcional e só deixa a experiência mais bonita: **não dá poção melhor**.
7. Cada poção bebida soma **toxicidade**. Muita toxicidade traz efeitos ruins e, no limite, impede beber mais poções. Ela baixa sozinha com o tempo.
8. Um **veneno** passado na arma tem cargas. Cada golpe que acerta gasta uma.

## Exemplo prático
> Um Mestre bebe três poções fortes seguidas. A toxicidade sobe e a tela começa a mostrar efeitos de enjoo. Ele espera alguns minutos ou bebe um **Elixir de Purificação**, que zera a toxicidade.

## Tabela rápida
| Item | Valor | Observação |
|---|---|---|
| Poções por preparo | 5 (bancada), 3 (refino), 2 (kit) | Kit: metade da força, 6× o tempo |
| Toxicidade por poção | 10 a 50 | Depende da força da poção; o máximo acumulado é 100 |
| Baixa da toxicidade | 1 ponto a cada 15 segundos | Elixir de Purificação zera a toxicidade e restaura os olhos. Usos e penalidades da Lua continuam |
| Poção de Sangue | Toxicidade zero | Exige o selo da receita no inventário |
| Lua Cristalizada | Só Especialista e Mestre | Pode falhar: 4% (Especialista) ou 2% (Mestre). Quem bebe recebe bônus fortes por 6 minutos, mas sofre os mesmos custos da Lua dos Caçadores (ressaca, debilidade, olhos e chance de lobisomem) e ganha muita toxicidade |
| Pesquisa de ingrediente | 2 minutos | Revela efeitos do ingrediente |

## Perguntas comuns de jogadores
- **Fiz o minigame perfeito e a poção saiu igual. Por quê?** O minigame é só visual. A qualidade da poção não depende dele.
- **Perdi ingredientes sem ganhar a poção?** Não deveria acontecer. Se o servidor não consegue tirar todos os ingredientes, ele cancela e devolve. Anote a hora e avise a equipe técnica.
- **Por que não consigo beber mais poções?** A toxicidade chegou ao máximo. Espere baixar ou use o Elixir de Purificação.
- **Por que não consigo usar o Aparato Avançado da pesquisa?** Ele é só para o cargo de Pesquisador, que ainda não foi liberado para ninguém.

## O que a Staff pode e não pode fazer
- **Pode:** conferir no log do servidor as operações de alquimia de um personagem e pedir à equipe técnica a reconciliação de uma operação interrompida.
- **Pode:** pedir à equipe técnica que libere o cargo de Pesquisador para um personagem.
- **Não pode:** dar nota de minigame, mudar a toxicidade na mão ou criar poções fora do sistema.
- **Ainda não pode contar como pronto:** o sistema está na versão de teste e ainda não foi testado dentro do jogo.


## Lua e purificação na v0.54.0

O Elixir de Purificação devolve a cor anterior dos olhos depois que a dose é consumida. Beber outra Lua pode mudar a cor de novo. Depois de terminar o efeito bom da Lua, abra P e confira **Ressaca da Lua** em **Efeitos Ativos**. Se também houver Debilidade, vale a redução maior. O marcador desaparece quando a ressaca acaba.
