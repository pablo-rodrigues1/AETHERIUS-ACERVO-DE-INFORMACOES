---
titulo: Modo construção (L) e Sacramento Negro, implementação 1.5.1
tipo: sistema
status: ativo
responsaveis: [kdu]
atualizado: 2026-11-30
tags: [guildas, construcao, irmandade, ritual, skymp]
relacionados: [04-construcao-e-acampamentos.md, 03-irmandade-portais-e-ritual.md, 00-leia-primeiro.md]
---

# Modo construção (L) e Sacramento Negro: implementação 1.5.1

Revisão 1.5.0, 30/11/2026, kdu. Implementa os capítulos [04](04-construcao-e-acampamentos.md) e a parte de ritual do [03](03-irmandade-portais-e-ritual.md), a partir do pedido do Melekyy de 30/11 ("faça um menu de criação pra gente e conecta no sistema de conjuração da Irmandade"), com o vídeo de referência `Spoiler_Atributos.mp4` como guia de aparência. Os portais da Irmandade **não** fazem parte desta revisão.

## O que existe agora

| Parte | Arquivo | Situação |
|---|---|---|
| Catálogo de receitas | `config/build-recipes.json`, `src/build/recipes.js` | Validação estrita. Receita com base/item `UNRESOLVED` fica indisponível |
| Servidor (sessão, montagem, desmontagem, mover, desfazer/refazer, recuperação) | `src/build/service.js` | Testado com host falso + journal |
| Sacramento Negro (chamado, aceite exclusivo, escuridão, chegada) | `src/build/service.js` | Usa `claim/materialize/audience` de `extension-rules.js` |
| Cliente SkyrimPlatform (tecla L, fantasma, legenda, aceite K) | `src/build/client.js` | Código serializado compila; **não testado em jogo** |
| Interface CEF (menu estilo inventário, HUD "Modo construção", aviso, tela preta) | `src/build/ui.js` | Renderizada no Edge, prints em `prints/` da missão |
| Instalação | `src/build/index.js`, `bootstrap.cjs` (`build.enabled`) | Desligado por padrão no exemplo |

## Fluxo do jogador

1. **L** abre o menu (fora de outro menu, foco de interface ou digitação). Lista à esquerda por categoria, busca, estado de cada receita (Pronto / Materiais insuficientes / Requer grupo / Só o líder do grupo monta / Limite / Indisponível). Ao lado, materiais "tem / precisa"; ferramenta aparece como "não gasta".
2. **Construir** leva ao "Modo construção": a peça fica à frente do personagem, que continua andando. Controles: Mouse 1 ou Enter coloca, Q/E gira, Ctrl+Q/E gira devagar, ↑/↓ distância, PgUp/PgDn altura, Alt sem encaixe, G liga/desliga a grade, Mouse 2 ou Esc cancela. Durante o posicionamento ficam desligados ataque, ativar e menus rápidos (por isso Q e E não abrem Favoritos nem ativam objetos).
3. Confirmar envia receita, posição, rotação, token da sessão e `requestId`. O servidor revalida tudo e cobra **uma vez** pelo journal. Clique duplo e reenvio usam o mesmo `requestId` e não cobram de novo.
4. No menu, **Minhas construções** oferece Mover e Desmontar para o que está perto. **Desfazer** devolve exatamente o que foi cobrado, dentro de 30 s, uma única vez. **Refazer** reabre a prévia no mesmo lugar e cobra de novo.

O vídeo usa a roda do mouse para girar. O SkyrimPlatform não garante leitura da roda; por isso Q/E (o default do capítulo 04). Delete e R mirando na peça (vídeo) foram trocados pelos botões da lista, porque a conversão da referência mirada no cliente para o ID do servidor não foi confirmada.

## Regras do servidor

- Distância máxima 600 unidades do jogador, altura ±300, mesma área do jogador; NaN/Infinity recusados; zonas proibidas por configuração.
- Receitas com `requiresTerrainCheck` (acampamento) exigem o adaptador `validateLocation` das Tendas. **Sem adaptador, recusa** em vez de aceitar qualquer lugar.
- Acampamento exige grupo (`group(actor) -> {id, leader}`), revalidado na confirmação. Com `groupLeaderOnly`, só o líder monta. O líder do grupo também desmonta peças do grupo.
- Limite de 12 construções ativas por personagem e limite por receita (Sacramento: 1).
- Receita com `requiresGuild` não vai para o cliente de quem não é membro.
- Ordem da montagem: registro `DEBITING` gravado em disco, débito no journal (com `constructionId`), `SPAWNING`, peças criadas **desativadas** com `PlaceAtMe`, posicionadas, ativadas, `READY`. Cada referência criada é gravada antes do próximo passo.
- Desmontar **estaciona** a referência (desativada, marcada) e a reaproveita na próxima montagem da mesma base e área. Não usa `delete()` por causa do CTD já visto com referências apagadas.
- Recuperação no boot: `DEBITING` com recibo no journal vira `SPAWNING`; sem recibo é descartado sem cobrança; journal não inspecionável marca `REVIEW` para a Staff. `SPAWNING` completa a montagem quando o dono volta ao local, sem nova cobrança. `READY` só é reativado, não é movido no boot.

## Sacramento Negro

- Qualquer jogador monta, sem precisar ser da Irmandade nem ter grupo. Custo padrão: 1 crânio humano, 1 farinha de ossos, 1 carne humana, 1 coração humano, 1 beladona; adaga de ferro exigida e **não gasta**. São os defaults declarados no capítulo 03.
- Ao montar, abre um chamado de **5 min**. Membros atuais da Irmandade online veem o aviso "Alguém está requisitando um assassino", com região aproximada (configurável) e tempo restante, e aceitam com **K** (configurável). Quem não é membro não recebe nada; o centro exato não vai para o cliente.
- **Aceite exclusivo**: o primeiro aceite válido vence; os outros recebem "Este chamado já foi atendido". Quem fez o chamado não aceita o próprio; um assassino atende um chamado por vez.
- No aceite: quem está a **5 m** do centro (350 unidades a 70 u/m), na mesma área, vê a tela preta "Você não se sente muito bem" por **10 s**. O assassino vê "Você está sendo conduzido ao chamado." Após os 10 s, se ainda for membro, estiver vivo e online, ele aparece **no centro** do ritual.
- Expulso, morto ou desconectado antes da chegada: chamado cancelado, ninguém é transportado, o solicitante é avisado. Desmontar o ritual antes do aceite cancela o chamado. Depois de aceito, não dá para desmontar nem mover.
- O ritual é recolhido sozinho 10 min depois do fim do chamado, sem devolução (os ingredientes foram consumidos).

### A efígie

Copiada do Sacramento original da casa de Aventus Aretino (Skyrim.esm, célula 16784), lendo as posições, rotações e escalas das referências em volta do marcador `DBAventusAretinoRitualMarker` (2e3fd). São **23 peças**, todas do Skyrim.esm:

| Peças | Base | Tipo |
|---|---|---|
| Esqueleto: 2 pernas, 2 pés, 2 mãos, 2 braços, caixa torácica, crânio | af5f9, af5f8, af5f5, af5f4, af5f6, af5f7, af5f3, af5f2, af5fb, af5fc | MSTT (estático, não se pega) |
| 11 velas de chão acesas, em anel | 368b8 (3), 368c2 (8) | STAT |
| Luz de tocha sobre o corpo | 2edfc | LIGH |
| Fumaça, escala 0,48 | 77775 | MSTT |

Ficaram de fora a carne, o coração, a beladona, a adaga e o livro que existem no chão da cena original: são itens que qualquer um poderia pegar, e virariam ingrediente grátis. O centro da receita é o meio do anel de velas; é ali que o assassino aparece. Ossos inclinados usam ângulo em X, Y e Z; o catálogo agora aceita `angle: [x, y, z]` e `scale` por peça, até 32 peças.

## O que falta para ligar no jogo

1. **Bases visuais** da barraca e da fogueira: `UNRESOLVED` (vêm do catálogo das Tendas). A efígie do Sacramento está pronta e ligada (`enabled: true`). Conferir em jogo: os ossos foram feitos para um piso de madeira plano; em terreno inclinado podem flutuar ou afundar um pouco, e o giro do conjunto aplica a rotação em Z por cima dos ângulos X/Y de cada osso (confirmar que o esqueleto continua montado ao girar).
2. **Adaptadores das Tendas** (SkyTents, no privado do Melekyy): `group`, `validateLocation` (terreno/colisão/navmesh) e `isOccupied` (cama/tenda ocupada). Importar o catálogo atual de acampamento sem apagar acampamentos existentes.
3. **Esfera de evocação**: `ritual.summonSphere` vazio. Sem ele, a chegada acontece sem efeito visual.
4. **Fantasma translúcido**: no cliente a prévia é a peça real, local, sem colisão e sem ativação. O tom verde do vídeo exige um EffectShader levantado no load order.
5. **Teste em jogo com duas pessoas**: tecla L, foco do CEF, Esc, Mouse 1 (o código de mouse 256/257 do `Input.isKeyPressed` precisa ser confirmado), prévia andando, blackout, chegada no centro, reconexão.
6. Vários processos de servidor: o aceite exclusivo usa a revisão no mesmo passo síncrono do Node. Com banco compartilhado, trocar por CAS no banco (capítulo 11).

## Testes

`tests/build.test.js`: 19 casos (catálogo: barraca/fogueira UNRESOLVED e efígie pronta só com peças estáticas; efígie com 23 peças, inclinação, escala e giro; estados do menu e receita secreta; débito único por requestId; camp sem grupo e grupo desfeito na prévia; distância/NaN/zona/terreno/altura; sem adaptador das Tendas; desmontar devolve uma vez e reaproveita referência; líder do grupo; mover; desfazer/refazer/janela; limite e inventário alterado; Sacramento visível só a membros e adaga preservada; dois aceites no mesmo tick, raio 349,9/350,1, outra área, chegada após 10 s; expulso não chega, expiração em 5 min, recolhimento; próprio chamado e cancelamento; reinício sem recriar nem recobrar; cliente compila e bloqueia L; clique de abertura não coloca e reenvio mantém requestId). Suíte completa: **180 aprovados**, 0 falhas.

## Pacote

ZIP separado `SkyGuilds-Aetherius-2026.11.30-1.5.1-modo-construcao.zip` (144 arquivos, SHA-256 `9960584b25a6ef0e0575316e5aedd5324f33a5a51b57297aecb666fbecfa3d43`), entregue fora do acervo, que só aceita Markdown. É o H1 do Melekyy com o módulo `src/build/` acrescentado; o original fica preservado. `SHA256.json` e `VALIDATION.json` do H1 não foram regenerados e não valem para os arquivos alterados.
