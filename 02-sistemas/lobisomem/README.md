---
titulo: Lobisomem sincronizado
tipo: sistema
status: rascunho
fase: em-teste
responsaveis: [kdu]
repositorio: https://github.com/AetheriusRP/aetherius-server
depende_de: []
atualizado: 2026-12-20
tags: [sobrenatural, lobisomem, licantropia, sincronizacao, animacao, servidor, cliente]
relacionados: [../../03-decisoes/ADR-0085-sobrenatural-na-v0540.md, diario.md, ../../07-guia-da-staff/sobrenatural/lobisomem.md]
---

# Lobisomem sincronizado

## Resumo
Transformação em lobisomem que todos os jogadores veem, com a forma controlada pelo servidor. A fera usa a raça do mod Manbeast, 50% maior, com animação de transformação própria (10,5 s, pés plantados), sangue, tremor na câmera, grito de dor masculino/feminino e coração acelerando; a tela fica vermelha no fim para esconder a pose final. Armas de prata causam dano extra na fera.

## Forma da Besta na v0.54.0

Em 20/12 o [servidor](https://github.com/AetheriusRP/aetherius-server) e o [cliente](https://github.com/AetheriusRP/aetherius-client) receberam o fluxo integrado. Os pacotes da v0.38 abaixo são históricos. Veja o [ADR-0085](../../03-decisoes/ADR-0085-sobrenatural-na-v0540.md).

O poder e o botão usam a mesma entrada voluntária. A confirmação da transformação reinicia a compulsão de 72 horas online. O prazo de 10 minutos e a recarga de 2 horas são comuns às duas vias. A obrigação noturna de Masser permanece independente. A volta antecipada fica bloqueada na forma imposta.

A Caçada detecta vida por 60 s. O Terror afugenta NPCs elegíveis por 30 s. Em combate entre jogadores, o servidor multiplica armadura e resistência a dano por 0,8 durante 10 s. A Fúria dura 60 s. Confirmar a seleção dos uivos em jogo e a imunidade dos licantropos ao efeito defensivo do Terror.

## Onde está o código
- Entregue como pacote **separado** do pacotão de dano ("AETHERIUS - LOBISOMEM 14-11 (pacote)"): patches de servidor, cliente e perfis, mais o plugin `AETHERIUS - LOBISOMEM.esp` (ESL) e o mod de animação `AETHERIUS - LOBISOMEM TRANSFORMACAO` (com os sons). Também há o zip só do mod, pronto para o MO2 ("AETHERIUS - LOBISOMEM - MOD 14-11").
- Servidor: `gamemode/werewolf-service.js` (dono da forma) e `gamemode/werewolf/client.js` (efeitos no cliente).
- Cliente: `remoteServer.onUpdateAppearanceMessage` → troca de raça de criatura (`Actor.setRace`).
- Registro persistente: `data/aetherius-werewolf.json`.

## Escopo
- Inclui: entrar/sair da forma, sincronização para os outros jogadores, nome escondido na forma de fera, dano extra de prata, efeitos visuais e sonoros da transformação, restauração da forma depois de reiniciar o servidor.
- Não inclui: como o jogador vira lobisomem (doença, quest, compra); poderes e perks da fera; balanceamento de atributos da fera.

## Funcionamento
```mermaid
sequenceDiagram
  participant J as Jogador
  participant S as Servidor
  participant O as Outros jogadores
  J->>S: pede a transformação
  S->>J: fase "turning" (animação 10,5 s + efeitos)
  S->>O: fase "turning" (veem a mesma animação)
  S->>S: espera WEREWOLF_TURN_MS
  S->>J: troca a raça na aparência (fase "beast")
  S->>O: troca a raça na aparência
  J->>S: pede para voltar
  S->>J: fase "leaving" → raça original restaurada
```

- O servidor é o dono da forma: a propriedade `aetheriusBeast` guarda a fase (`turning`/`beast`/`leaving`) e uma sequência; a raça original fica em `aetheriusBeastOriginal`.
- Na forma de fera, a aparência leva o nome "Lobisomem"; a plaquinha do SkySocial mostra esse nome só para quem está perto (até 4096 unidades). Não há aviso geral.
- Som e tela (só com a animação própria):
  - grito de dor desde 0,3 s, com voz masculina ou feminina conforme o personagem (vozes de dor do próprio Skyrim), que vai ficando grave e vira rosnado, com carne rasgando e osso quebrando por baixo; termina ~1 s antes do uivo; toca no corpo, então quem está perto ouve;
  - coração acelerando (14 batidas) só para quem transforma; em cada batida a tela pisca vermelho e a câmera dá um tranco, cada vez mais fortes;
  - dos 9,5 s até a troca a tela fica toda vermelha; quando a fera surge, o vermelho some em 1 s;
  - o plugin traz os efeitos de tela e os sons; se a tela vermelha ficar presa por algum erro, ela sai sozinha em 6 s.
- Prata: acerto com arma de prata (keywords de material prata) ou munição de prata vestida aplica o multiplicador extra. O extra nunca mata sozinho (piso de 1% de vida) e não conta coronhada.

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| `WEREWOLF_ANIMATION` | `aeth` (padrão) ou `vanilla` | animação própria ou a do jogo |
| `WEREWOLF_TURN_MS` | 10500 (`aeth`) / 5500 (`vanilla`) | tempo até a troca de raça |
| `WEREWOLF_SILVER_MULT` | 1,5 | dano de prata na fera (+50%) |
| Altura da fera | 1,69 (macho) / 1,50 (fêmea) | raça do Manbeast ~50% maior |
| Alcance do nome "Lobisomem" | 4096 unidades | distância da plaquinha |
| Tela vermelha | 9,5 s → 10,1 s (cobre), some em 1 s na fera | esconde a pose final |
| Grito de dor | 0,3 s a ~9,5 s | masculino ou feminino pelo sexo do personagem |
| Coração | 14 batidas de 0,3 s a ~9,1 s | pulso vermelho de 45% a 100% e tranco de 0,12 a 0,45 |

## Dependências
| Depende de | Por quê |
|---|---|
| Mod Manbeast | raça da fera |
| Pandora (comportamentos gerados pelo MO2) | registra a animação nova |
| Sons do Moonlight Tales (carne/osso e coração) | usados com permissão do autor |
| `aetherius-server` v0.38 | base dos patches |

## Decisões relacionadas
- Pacote separado do pacotão de dano porque o pacotão já tinha sido enviado (pedido do Kdu, 13/11).

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Grito, coração e carne/osso montados depois do último teste em jogo: falta ouvir.
- Teste com 2 jogadores.
- Interação com o script original do Manbeast.
- Câmera pulando no momento da troca; estouros no corpo não conferidos (sala escura).
