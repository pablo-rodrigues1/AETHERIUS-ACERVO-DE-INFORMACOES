---
titulo: Vigilantes de Stendarr, Dawnguard, portais da Irmandade e marca de roubado (1.6.0)
tipo: sistema
status: ativo
responsaveis: [kdu]
atualizado: 2026-11-30
tags: [guildas, stendarr, dawnguard, irmandade, portais, roubo, skymp]
relacionados: [03-irmandade-portais-e-ritual.md, 05-ladroes.md, 12-modo-construcao-l.md, 00-leia-primeiro.md]
---

# Vigilantes de Stendarr, Dawnguard, portais da Irmandade e marca de roubado (1.6.0)

Revisão 1.6.0, 30/11/2026, kdu. Cobre os itens da call de 27/11 que não tinham nada feito: Stendarr, Dawnguard, roubo com mãos erguidas (marca de roubado) e o sistema próprio da Irmandade além do ritual (a rede de portais do capítulo [03](03-irmandade-portais-e-ritual.md)). Nada disto foi visto em jogo.

## Vigilantes de Stendarr e Dawnguard

Duas guildas novas no padrão "membros, portas e baús", como os Alquimistas. Foram acrescentadas **no fim** de `config/guilds.json`, então as palavras-chave das quatro guildas antigas não mudam de número no `SkyGuilds.esp`. O plugin precisa ser gerado de novo (`tools/build-plugin.cjs`) para ganhar `MembroVigilantesStendarr` e `MembroDawnguard`.

| | Vigilantes de Stendarr | Dawnguard |
|---|---|---|
| Líder | Guardião | Comandante |
| Formação | Vigilante Sênior | Caçador Veterano |
| Membro | Vigilante | Caçador |
| Tema | dourado (`gold`) | aço (`steel`) |
| Sede | Salão dos Vigilantes (Skyrim.esm, célula c7348) | Forte Dawnguard (Dawnguard.esm, célula 1dba) |
| Passagens | 5: entrada com o par externo + 4 portas internas | 6: portão principal, 3 portas da muralha (todas com o par externo), túnel até a caverna, portão da paliçada |
| Baú coletivo | c77bd (baú vazio de bandido) | 104eb:Dawnguard.esm (baú vazio de bandido) |
| Baú do líder | c73ba (baú pessoal pequeno) | 1312e:Dawnguard.esm (baú vazio de bandido, andar de cima) |

Portas e baús foram lidos dos arquivos do jogo (referência, modelo e par do outro lado), não digitados à mão. Baús com tesouro gerado pelo jogo e baús de comerciante ficaram de fora. Regras iguais às outras sedes: só o líder tranca uma ou todas as passagens; trancado vale nos dois lados para todos; destrancado, só membro passa; coletivo para membros, baú do líder só para o líder. Configs: `config/vigilants-hall.json`, `config/dawnguard-hall.json`, já incluídos em `guildHallFiles` do exemplo.

Atenção para o jogo: na história do Dawnguard o Salão dos Vigilantes é destruído. No servidor o mundo fica no estado inicial; se alguma missão ou mod desligar o salão, a sede precisa ser revista.

## Portais da Irmandade

Um portal dentro de cada santuário (Falkreath e Dawnstar), com as nove capitais como destino. Só membros atuais usam.

- **Onde ficam:** dentro, no ponto em que se aparece ao passar pela Porta Negra (lido do destino gravado na porta). Fora, no ponto em que se aparece ao sair pelo portão das cidades muradas (Whiterun, Solitude, Windhelm, Riften, Markarth) ou pela porta da estalagem das cidades abertas (Windpeak Inn, Frozen Hearth, Dead Man's Drink, Moorside Inn). São pontos colocados pela Bethesda, então caem no chão e fora de parede. Configuração: `config/brotherhood-portals.json`, com a origem de cada ponto.
- **Uso:** perto do portal aparece "E Portal da Irmandade". O E abre o menu numerado com as nove cidades. Na chegada, o mesmo ponto vira o retorno: "E Voltar ao santuário" leva de volta ao santuário de onde se saiu; sem viagem registrada, oferece os dois.
- **Servidor:** confere filiação, vida, ocupação e proximidade **de novo na hora de atravessar** (menu aberto longe não teleporta; expulso com o menu aberto não teleporta). O cliente manda só a opção; o destino vem da configuração. Recarga de 5 s. A viagem (santuário de origem) é gravada e sobrevive ao reinício.
- **Efeito:** usa a mesma esfera configurada para o ritual (`ritual.summonSphere`), na saída e na chegada. Ainda vazia: sem ela, o teleporte acontece sem efeito.
- **Conferir em jogo:** Windhelm e Riften têm mais de um portão; escolhi o que parecia principal e anotei na configuração.

## Marca de roubado (roubo com mãos erguidas)

O roubo com mãos erguidas já existe no servidor (`gamemode/skyrobbery`); o que faltava era a marca. O formato de inventário do SkyMP não guarda dono por item, e o SkyrimPlatform não deixa gravar o dono que acende a mãozinha nativa. Por isso a marca fica no servidor (`src/stolen.js`):

- **Marcar:** toda transação do journal com `reason: 'robbery'` marca o que o ladrão recebeu, sem marcar as unidades limpas que ele já tinha.
- **Acompanhar:** em qualquer outra transação do journal (troca, baú, saque), as unidades roubadas saem primeiro e vão para quem recebe. Ninguém lava um item passando de mão em mão ou guardando em baú.
- **Equipar** não tira a marca. Largar, consumir ou vender fora do journal reduz a marca até a quantidade que sobrou.
- **Lavagem:** só pela chamada `launder(...)`, com recibo gravado, para o cofre dos Ladrões usar.
- **Cliente:** a propriedade `skyStolenMarks` manda ao dono a lista de itens roubados (variante e quantidade) e um aviso quando algo é marcado. Ela fica em `sp.storage.skyStolenMarks` para a interface Norden/Northstar desenhar a mão. **Desenhar a mão no menu nativo é trabalho do time da interface**: este pacote entrega o dado, não o ícone.
- A animação de mãos erguidas não foi alterada: já tem correções no servidor e não chegou o relato do bug.

Ligar com `stolen: { enabled: true, file }` na configuração (desligado no exemplo).

## Testes

`tests/vigilants-dawnguard.test.js` (3), portais em `tests/build.test.js` (3) e `tests/stolen.test.js` (5, um deles roda o SkyRobbery real do servidor local quando está na máquina). Suíte completa: **195 aprovados**, 0 falhas.

## Pacote

ZIP separado `SkyGuilds-Aetherius-2026.11.30-1.6.0.zip` (152 arquivos, SHA-256 `f41d5173cc6eac4d63ac57124d5fad43bab0731c32f7bc10122664d35b84dd04`), fora do acervo. `SHA256.json` e `VALIDATION.json` do H1 não foram regenerados.
