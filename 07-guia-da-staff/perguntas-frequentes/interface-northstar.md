---
titulo: A interface nova (Northstar)
tipo: guia-staff
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-11-29
tags: [staff, interface, northstar, inventario, mapa, tab]
fonte_tecnica: [../../02-sistemas/northstar/README.md, ../../02-sistemas/northstar/decisoes-de-gameplay.md]
relacionados: [README.md, ../profissoes/artesaos-e-refino.md, ../profissoes/coletores.md]
---

# A interface nova (Northstar)

## Em uma frase
A Northstar é a interface nova do Aetherius: quase tudo usa as telas do próprio Skyrim, com um visual único, mais rápida e toda em português. Por enquanto só existe no servidor de teste do dev.

## Como funciona
1. O TAB abre um menu em leque com os botões em português (Personagem, Classe, Grupo, Casas, Profissões, Loja, Sobrenatural, Itens, Magia, Mapa, Missões).
2. Inventário, magia, favoritos, baús e mapa são as telas normais do Skyrim, com o visual novo. Elas abrem na hora.
3. Classe, Grupo, Casas, Loja e Sobrenatural continuam nas telas do Aetherius, com o mesmo visual.
4. A ficha do personagem mostra a classe do Aetherius, o nível da classe e a condição sobrenatural.
5. Nas bancadas, a lista de receitas é o menu normal de criação, só com o que a profissão do jogador pode fazer. Escolhida a receita, abre o minijogo.
6. Tudo o que importa (itens, nível, profissão) continua decidido pelo servidor.

## Exemplo prático
> Um Ferreiro Novato usa a forja. Aparece o menu de criação do Skyrim só com as receitas de Ferreiro Novato. Ele escolhe uma espada de ferro, o minijogo da forja abre e, no fim, o servidor entrega a espada.

## Tabela rápida
| Tela | Como fica | Observação |
|---|---|---|
| Inventário e magia | Tela do Skyrim | Abrem na hora (confirmado em 28/11) |
| Mapa | Tela do Skyrim | Abas Domínio, Guerra e Corrupção; troca entre Skyrim e Solstheim |
| Ficha do personagem | Tela do Skyrim | Classe e nível da classe do Aetherius |
| Bancadas | Menu do Skyrim + minijogo | Só as receitas da sua profissão e grau |
| Grupo, Casas, Loja | Telas do Aetherius | Grupo continua o mesmo de hoje |
| Roda de atalhos (Wheeler) | Salva no PC | Cada personagem tem a sua |

## Perguntas comuns de jogadores
- **O mapa mostra quem manda em cada região?** Sim, na aba Domínio. Só a Staff anexa ou desanexa regiões. A aba Guerra pinta de vermelho as regiões em guerra; só o Rei declara e só a Staff encerra.
- **Troquei de personagem e minha roda de atalhos mudou. É bug?** Não. Cada personagem tem a sua roda, salva no próprio PC. Os locais marcados no mapa vão seguir a mesma regra.
- **Troquei de PC e perdi a roda.** É esperado: ela fica só no PC onde foi montada.
- **Por que não aparece a pré-visualização 3D de antes no inventário?** Ficou só a do próprio Skyrim.

## O que a Staff pode e não pode fazer
- **Pode:** anexar e desanexar regiões e encerrar guerras pelo painel de administração (no servidor de teste).
- **Não pode:** recuperar a roda de atalhos ou os locais do mapa de um jogador: esses dados ficam no PC dele.

## Quer o detalhe técnico?
Veja [AetheriusUI Northstar](../../02-sistemas/northstar/README.md) e [Decisões de gameplay](../../02-sistemas/northstar/decisoes-de-gameplay.md).
