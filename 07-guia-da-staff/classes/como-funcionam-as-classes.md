---
titulo: Como funcionam as classes
tipo: guia-staff
status: ativo
responsaveis: [mercurius17]
atualizado: 2026-12-14
tags: [staff, classes, perks, skills]
fonte_tecnica: [../../02-sistemas/gameplay-core/README.md]
relacionados: [../progressao/nivel-xp-e-atributos.md, ../progresso.md, ficha-conjuradores.md, ficha-guerreiros.md, ficha-especialistas.md, ../../06-referencias/planilha-classes-efeitos-encantamentos.md]
---

# Como funcionam as classes

## Em uma frase
A classe é a "profissão de combate" do personagem: ela define quais habilidades (skills) ele domina e quais talentos (perks) ganha conforme sobe de nível.

## Como funciona
1. O jogador escolhe **uma** das 18 classes e consulta sua ficha na nova aba **Classes** do menu (TAB). Elas são divididas em Conjuradores, Guerreiros e Especialistas. Ele só escolhe sozinho **uma vez**, quando ainda não tem classe; depois disso, qualquer troca é feita pela Staff.
2. Seis classes de magia (Elementalista, Criomante, Eletromante, Piromante, Invocador e Curandeiro) são **classes do Colégio de Winterhold**. O jogador **não consegue escolhê-las sozinho** na tela de classes: aparece "Esta classe exige autorização do Colégio de Winterhold. Fale com a staff." Só a Staff define essas classes, pelo painel.
3. Cada classe tem **9 marcos**: níveis 1, 5, 10, 15, 20, 25, 30, 35 e 40. Ao chegar num marco, o servidor entrega os perks daquele marco e ajusta as perícias. Nos níveis 1 a 4, as perícias próprias da classe ficam em 10 e as demais em 0; no nível 5, todas ficam em 20.
4. As skills da classe são **definidas pelo servidor**: a skill fica no valor que o marco atual manda. Quem sobe de nível vê as skills subirem; quem desce de nível (por ação da Staff) vê elas voltarem ao valor do marco.
5. **Feitiços e poderes vêm do Colégio, por roleplay.** A classe mostra o que pode ser aprendido, mas não entrega feitiços nem poderes. O personagem aprende com professores e livros no Colégio de Winterhold.
6. **Trocar de classe recomeça do zero** (e só a Staff faz a troca, em qualquer nível): nível volta a 1, XP zera e os pontos de atributo distribuídos são devolvidos. Os perks e skills da classe antiga saem. Escolher de novo a **mesma** classe não muda nada.
7. A fadiga do dia (limite diário de XP) **não** é zerada na troca de classe.

## Exemplo prático
> Um jogador Guardião nível 12 decide virar Paladino. Ele volta ao nível 1 de Paladino, com XP zerado e todos os pontos de atributo livres para distribuir de novo. Os perks de Guardião somem e ele recebe os perks do nível 1 de Paladino.

## Tabela rápida

| Grupo | Classes |
|---|---|
| Conjuradores | Elementalista, Criomante, Eletromante, Piromante, Invocador, Curandeiro |
| Guerreiros | Guardião, Berserker, Cavaleiro Negro, Paladino, Mestre Espadachim, Druida |
| Especialistas | Arqueiro, Ranger, Viper, Assassino, Anti-Mago, Trapaceiro |

| Regra | Valor |
|---|---|
| Classes por personagem | 1 |
| Marcos (níveis com recompensa) | 1, 5, 10, 15, 20, 25, 30, 35, 40 |
| Nível máximo | 40 |
| Perícias no marco 1 | Perícias próprias em 10; as demais em 0 |
| Perícias no marco 5 | Todas em 20 |
| Limite de invocações ao mesmo tempo | 1, +1 com o perk Twin Souls, +1 com a Pedra do Ritual (máximo 3) |

**Mudança de 14/11/2026:** o Anti-Mago passou a receber a Maestria em Conjuração já no nível 1. Ela é pré-requisito do Mystic Binding, que ele ganha no nível 10.

## Perguntas comuns de jogadores
- **Posso ter duas classes?** Não. Uma por personagem.
- **Não consigo escolher Piromante (ou outra classe de magia). Por quê?** As seis classes do Colégio de Winterhold só são liberadas pela Staff, depois do roleplay no Colégio.
- **Como troco de classe?** Falando com a Staff. A tela não deixa o jogador trocar sozinho depois da primeira escolha.
- **Se eu trocar de classe, perco tudo?** Perde nível, XP, perks e pontos distribuídos da classe atual. A fadiga do dia continua contando.
- **Por que não ganhei um feitiço ou poder da minha classe?** Feitiços e poderes são aprendidos por roleplay no Colégio de Winterhold; a classe só indica o que pode ser aprendido.
- **Minha skill caiu sozinha. É bug?** A skill segue o marco da classe. Se o nível foi alterado pela Staff, ela volta ao valor daquele marco.
- **Quantos atronachs posso ter ao mesmo tempo?** Um. Com o perk Twin Souls ou a Pedra do Ritual ativa, mais um para cada (até três).

## O que a Staff pode e não pode fazer
- **Pode** (painel da Staff, F7, com a permissão de personagens e o GameplayCore ligado no servidor):
  - **Definir classe** de um personagem, inclusive as seis classes do Colégio de Winterhold (só a Staff libera essas). Atenção: se a classe for diferente, zera nível, XP e pontos.
  - **Definir nível de classe** (1 a 40), mantendo a classe. O XP vai para o começo do nível escolhido. Se o novo nível der menos pontos de atributo do que o jogador já gastou, a distribuição é zerada e ele redistribui.
- **Não pode:** entregar feitiços ou poderes fora do roleplay no Colégio, dar perks soltos pelo sistema de classes, nem dar pontos de atributo extras (os pontos sempre vêm do nível).
- Antes de usar essas ações, combine com o jogador: elas não têm "desfazer" automático.

## Fichas por classe
Perícias e perks em cada marco, e a relação documental de feitiços e poderes do Colégio por tier. Desde 14/11/2026, a lista de feitiços inclui os 164 registros de Classes, espelhados em Classes - Progressão. **Tiers não são níveis de classe.** As [diferenças entre a lista e o código](../../02-sistemas/gameplay-core/feiticos-por-classe.md) continuam registradas: esta revisão não muda a autorização no servidor nem concede feitiços automaticamente.

Fichas:
- [Conjuradores](ficha-conjuradores.md)
- [Guerreiros](ficha-guerreiros.md)
- [Especialistas](ficha-especialistas.md)

## Quer o detalhe técnico?
Veja [GameplayCore](../../02-sistemas/gameplay-core/README.md). A planilha de design antiga e as diferenças dela para o código estão na [referência da planilha](../../06-referencias/planilha-classes-efeitos-encantamentos.md); onde divergem, vale o que está aqui.
