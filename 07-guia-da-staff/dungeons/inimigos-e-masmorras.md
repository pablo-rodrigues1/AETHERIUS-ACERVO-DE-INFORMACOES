---
titulo: Inimigos e masmorras
tipo: guia-staff
status: ativo
responsaveis: [mercurius17, pablo-rodrigues1]
atualizado: 2026-12-15
tags: [staff, dungeons, inimigos, respawn, progressao]
fonte_tecnica: [../../02-sistemas/gameplay-core/README.md, ../../02-sistemas/gameplay-core/progressao-inimigos.md]
relacionados: [../progressao/nivel-xp-e-atributos.md, ../progresso.md, ../../03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md, ../../03-decisoes/ADR-0078-sacerdotes-dragao-miticos.md, ../../03-decisoes/ADR-0079-boss-na-sala-do-bau-final.md]
---

# Inimigos e masmorras

## Em uma frase
Os inimigos têm níveis fixos para cada tipo de dungeon, compartilhados por todos os jogadores; eles não ficam mais fortes ou mais fracos quando um jogador sobe de nível.

## Como funciona
1. **Nível dos inimigos:** cada inimigo recebe seu nível de combate pela categoria da dungeon. O nível de classe do jogador não muda esse valor.
2. **Categorias:** as dungeons usam cinco faixas de dificuldade, de Muito Fácil a Muito Difícil. Muito Difícil fica apenas para as dungeons com Sacerdote Dragão confirmado.
3. **Sacerdotes Dragão míticos:** o servidor define nível 100, vida máxima de 100.000, armadura 500 e resistência mágica de 75%. Contra eles, o servidor ignora o bônus de dano informado pelo cliente. O dano que o sacerdote causa aos jogadores permanece como antes.
3a. **Sacerdotes nomeados:** os 13 Sacerdotes Dragão famosos ficam nas suas masmorras e aparecem com título, como "Hevnoraak, o Senhor da Crueldade" (Valthume) e "Miraak, o Primeiro Dragonborn" (sala final do Templo de Miraak). Com o inimigo vivo, aparece o nível ao lado do nome.
4. **Boss:** só o boss da dungeon fica na sala do baú final. Os outros inimigos continuam espalhados conforme a categoria. Todo Sacerdote Dragão é boss, e algumas masmorras têm mais de um. Cada Sacerdote derrotado dá 10 itens.
5. **Força:** quanto mais difícil a categoria, mais armadura, dano e resistência os inimigos comuns têm. Cada tipo (draugr, vampiro, bandido...) tem o seu jeito. Por exemplo, vampiros são fracos contra fogo.
6. **Ouro:** o ouro do loot cresce com a categoria: 1x no Muito Fácil, 1,5x no Fácil, 2x no Médio, 3x no Difícil e 4x no Muito Difícil.
5. **Mundo aberto:** animais e bandidos voltam ao mesmo lugar depois do tempo padrão de 60 minutos. Cidades e vilas não recebem esses spawns.
6. **Geração da masmorra:** cada masmorra tem uma leva de inimigos compartilhada. O primeiro jogador que entra ativa uma masmorra adormecida. Sair, reconectar ou reiniciar o servidor não sorteia outra leva.
7. Inimigos mortos numa masmorra não voltam sozinhos. Quando ela está vazia, a geração é trocada após o tempo de reset: 12 horas se foi limpa e 3 horas se ainda restavam inimigos.

## Exemplo prático
> Um jogador de nível 5 e outro de nível 40 entram na mesma masmorra. Eles encontram os mesmos inimigos e veem os mesmos níveis. Subir de nível não altera aquela geração.

> Um grupo vence o Sacerdote Dragão na sala do baú final e sai. A masmorra foi limpa; se ninguém voltar por 12 horas, ela ganha uma nova geração.

## Tabela rápida
| Categoria | Nível de combate dos inimigos | Observação |
|---|---:|---|
| Muito Fácil | 1–10 | Categoria fixa da dungeon. |
| Fácil | 11–25 | Categoria fixa da dungeon. |
| Médio | 26–50 | Categoria fixa da dungeon. |
| Difícil | 51–60 | Categoria fixa da dungeon. |
| Muito Difícil | 61–100 | Dungeons com Sacerdote Dragão e cinco covis de vampiros. |

| Situação | Tempo padrão até voltar |
|---|---|
| Animal ou bandido do mundo aberto morto | 60 minutos, no mesmo lugar |
| Masmorra limpa e vazia | 12 horas (720 minutos) |
| Masmorra não limpa e vazia | 3 horas (180 minutos) |
| Inimigo morto dentro de masmorra | Não volta antes de uma nova geração |
| Sacerdote Dragão mítico | Nível 100; vida máxima 100.000; armadura 500; resistência mágica 75% |

Os tempos podem variar conforme as opções do servidor. Dos 239 perfis técnicos revistos, há âncora para 227; 12 continuam em conferência. A posição e o caminho do boss ainda precisam de validação em jogo.

## Mundo aberto e lugares protegidos (desde 14/12/2026)
- A dificuldade da masmorra depende do tipo de inimigo que mais aparece nela. Exemplo: masmorra de bandidos nunca passa do Médio; de vampiros, só Difícil ou Muito Difícil.
- Sedes de guildas e facções (Companheiros, Colégio, Silver Hand, Dawnguard, Castelo Volkihar, Vigilantes, Irmandade Sombria, Guilda dos Ladrões, Thalmor, Orphan Rock, Santuário Interior do Vale Esquecido) não recebem inimigos.
- Portos, cidades e vilas são zonas sem inimigos. Bandidos e animais ficam longe das estradas.
- No mundo aberto aparecem animais e bandidos até o nível 50. Esqueletos, Renegados, draugr, spriggans, lobisomens e gigantes são raríssimos; trolls, raros.
- Dragões e Thalmor não aparecem como inimigos.
- Invocações de jogadores e de NPCs não somem mais ao aparecer.
- Se um inimigo sumir em combate, registre horário aproximado, local e tipo de criatura, sem nomes ou dados de contas.

## Classes, invocadores, máscaras e o Miraak (desde 15/12/2026)
- **Classes:** cada inimigo tem um papel, como num MMORPG: Baluarte (tanque de escudo), Algoz (dano corpo a corpo), Batedor (arco), Sombra (assassino), Arauto (cura e apoio), Arcano (mago), Lâmina Arcana (espada e magia), Necromante e Invocador. O servidor decide a classe pelo equipamento do inimigo.
- **Ajudantes:** o Necromante chama mortos-vivos e o Invocador chama elementais e Dremoras, a cada 6 segundos. Há um limite por masmorra, e esses ajudantes não dão XP nem saque.
- **Quantidade:** masmorras grandes têm mais inimigos, de 10–20 no Muito Fácil até 55–70 no Muito Difícil. As pequenas têm no máximo 8. Quanto mais fundo, mais difícil, e os inimigos andam em grupos.
- **Máscaras:** cada Sacerdote Dragão aparece usando a própria máscara. Ela não sai do corpo, mas há 5% de chance de cair uma máscara Mítica extra. Vahlok não tem máscara.
- **Miraak (Divino):** o tier Divino fica acima do Mítico, e o Miraak é o único por enquanto. Ele tem 1 milhão de vida, é maior que o normal e a luta é feita para demorar. Deixa 30 itens e tem 5% de chance de máscara e 5% de espada.
- **Volta dos inimigos:** masmorra limpa volta em 12 horas; abandonada no meio, em 3 horas; mundo aberto, em 1 hora.

## Perguntas comuns de jogadores
- **Se eu subir de nível, os inimigos da masmorra sobem comigo?** Não. O nível deles depende do tipo de encontro, não do nível do jogador.
- **Todos os inimigos ficam no baú final?** Não. Só o boss fica na sala do baú; os demais continuam distribuídos pela masmorra.
- **Por que não encontrei inimigos?** Outro jogador pode ter limpado a geração e iniciado o período de espera para ela voltar.
- **Saí e voltei; os inimigos são os mesmos?** Sim, enquanto a geração não tiver sido trocada pelo período de reset.
- **E as masmorras sem baú final?** São 12. Nelas, o boss fica no ponto normal da masmorra, e isso é esperado.

## O que a Staff pode e não pode fazer
- **Pode:** explicar que os níveis dos inimigos não acompanham o jogador; registrar relatos sobre a localização do boss, acesso ao baú ou uma masmorra sem âncora confirmada.
- **Não pode:** alterar a categoria ou forçar o reset pelo painel. Não crie Sacerdotes Dragão para completar a distribuição prevista.

## Quer o detalhe técnico?
Veja [Progressão de inimigos e dungeons no GameplayCore](../../02-sistemas/gameplay-core/progressao-inimigos.md), o [diário do GameplayCore](../../02-sistemas/gameplay-core/diario.md) e as decisões [ADR-0077](../../03-decisoes/ADR-0077-faixas-unleveled-de-inimigos.md), [ADR-0078](../../03-decisoes/ADR-0078-sacerdotes-dragao-miticos.md) e [ADR-0079](../../03-decisoes/ADR-0079-boss-na-sala-do-bau-final.md).
