---
titulo: Idiomas (inglês e espanhol)
tipo: sistema
status: rascunho
fase: em-teste
responsaveis: [kdu]
repositorio: "pacote separado: três mods sem plugin, ainda não integrados ao oficial"
depende_de: []
atualizado: 2026-12-26
tags: [traducao, idiomas, legendas, dublagem]
relacionados: [diario.md, ../northstar/README.md, ../launcher/README.md]
---

# Idiomas (inglês e espanhol)

## Resumo
Versões em inglês e em espanhol do que hoje está em português: locais e regiões descobertas, itens, magias, missões, legendas, livros e menus do Skyrim. Cada idioma é um mod opcional sobre a tradução PT-BR. O espanhol tem também um mod de voz para os inimigos. Nada foi visto em jogo ainda.

## Onde está o código
- Repositório: ainda não publicado. O gerador e os dois pacotes estão com o responsável.
- Entrada: `gerar_idioma.py`, seguido de `menus_idiomas.py`, `extras_idiomas.py` e `validar_idiomas.py`.

## Escopo
- Inclui: textos do jogo base e dos mods, legendas, menus do Skyrim e menus de configuração dos mods.
- Não inclui: telas próprias do Aetherius, mensagens do servidor, launcher e falas gravadas em português no SkyGuilds.

## Funcionamento
1. O mod do idioma fica acima da tradução PT-BR. O Dynamic String Distributor lê a pasta `overwrite`, que tem prioridade sobre as demais.
2. Nenhum plugin muda. Cliente e servidor continuam com os mesmos arquivos `.esp` e `.esm`.
3. O texto oficial da Bethesda vem primeiro. Falas e livros retocados pelo patch não oficial usam a tradução oficial da fala original.
4. Nomes de itens em espanhol são montados com os termos oficiais. O restante foi traduzido por máquina e revisado por IA.
5. `sLanguage` permanece `ENGLISH`.

### Voz
| Idioma | Como fica |
|---|---|
| Inglês | Desligar os dois mods de dublagem PT-BR. A voz original já está instalada. |
| Espanhol | Inimigos dublados pelo mod `AETHERIUS - DUBLAGEM ES`, com a dublagem PT-BR desligada. O resto toca em inglês com legenda em espanhol. |

A dublagem em espanhol cobre só quem fala no servidor: os inimigos criados por ele. NPCs originais são bloqueados e não há missões, então aldeões, guardas, história, dragões e Thalmor ficaram de fora.

- **Vozes:** geradas por IA na máquina do responsável (Qwen3-TTS), a partir de vozes criadas por descrição. Nenhum ator foi clonado.
- **Falas:** combate, alerta, busca e resmungos, além de todas as falas de bandidos.
- **Conferência:** o ponto final sai do texto antes da geração, e cada áudio é transcrito para garantir que a pontuação não seja falada.
- **Áudio original:** gemidos, draugr, falmer, esqueletos e NPCs acrescentados por mods.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| Entradas em inglês | 60.288 | Textos trocados pelo distribuidor |
| Entradas em espanhol | 65.485 | Textos trocados pelo distribuidor |
| Falas dubladas com gravação oficial em inglês | 67.780 de 67.852 | As outras 72 ficam só com legenda |
| Falas dubladas em espanhol | 8.564 arquivos (4,8 h) | Só inimigos do servidor |

## Dependências
| Depende de | Por quê |
|---|---|
| Mod de tradução PT-BR | Traz o Dynamic String Distributor |
| Launcher | Precisará oferecer a escolha do idioma se os pacotes forem publicados |

## Decisões relacionadas
- Nenhum ADR próprio. Publicar os pacotes ainda depende da direção.

## Diário
Ver [diário](diario.md).

## Pendências conhecidas
- Testar em jogo nos dois idiomas.
- Ouvir a dublagem em espanhol em jogo.
- Gerar novas falas se a Staff colocar NPCs falantes no servidor.
- Decidir se os textos oficiais vão no pacote ou são extraídos da instalação de cada jogador.
- Traduzir as telas próprias e as mensagens do servidor (mais de 2.500 textos só nas telas).
- Regenerar quando os mods oficiais mudarem.
