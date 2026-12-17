---
titulo: Guildas — guildas, facções e sistemas (dez/2026)
tipo: sistema
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-17
tags: [guildas, skymp, servidor-publico, entrega]
relacionados: [README.md, ../README.md, ../diario.md]
---

# 4. Guildas, facções e sistemas

## Resumo

Regras comuns, roleplay, cada guilda e facção (cargos, sedes, baús, portas, oficinas), tributos por região das três guildas principais, carroça valiosa dos Ladrões, Bruxas (Manuscritos e poço) e Irmandade. Parte da [entrega pública de 17/12/2026](README.md).


## Regras comuns a todas

- **Líder:** nomeado pela Staff (`adminProfiles` ou `authorizeStaff`). O líder convida, remove, cria cargos, nomeia oficiais/mestres e tranca ou destranca as portas da sede.
- **Membro:** entra por convite e aceita no painel. Não pode sair sozinho: só o líder remove, e fica registrado.
- **Cargos:** cada guilda tem cargos fixos (abaixo) e cargos personalizados que o líder cria, renomeia e apaga. Cargos com função real (ex.: Pesquisador dos Alquimistas) não podem ser renomeados nem apagados.
- **Registros:** toda ação importante fica na aba Registros (quem, o quê, antes e depois).
- **Painel:** tecla **Y** ou aba Guildas na interface Northstar. Cada jogador só vê as abas do seu cargo.
- **Baús da sede:**
  - Todo contêiner visível dentro das células da sede vira **baú coletivo** da guilda, achado automaticamente nos plugins.
  - Cada coletivo leva no máximo **300 de peso** e mantém o nome nativo do lugar (Barril, Guarda-roupa...).
  - O **Baú do Líder** é separado, só do líder atual, também com 300 de peso.
- **Portas da sede:** destrancada, qualquer pessoa passa; trancada, ninguém passa. A exceção é o covil das Bruxas, sempre só para Bruxas. As portas também são achadas automaticamente nos plugins (ver guia 05).

### Regras de roleplay (Aetherius)

- Stendarr, Mão de Prata e Dawnguard são **facções exclusivas**: o personagem só entra numa delas.
- Quem entra nessas facções precisa ser **normal**. Vampiro, lobisomem ou bruxa é recusado, e quem vira um deles perde a vaga.
- As guildas de serviço (Alquimistas, Irmandade, Ladrões, Companions, Colégio) convivem entre si.
- **Mesa de alquimia:** qualquer bancada de alquimia, de qualquer plugin, só funciona para quem está no painel dos Alquimistas.

## Guildas principais

### Guilda dos Magos: Colégio de Winterhold

| | |
|---|---|
| Cargos | Arquimago (líder), Bibliotecário do Arcanaeum, Mestres (um por escola: Alteração, Conjuração, Destruição, Ilusão, Restauração), Aprendiz |

- **Portas do Colégio:** 87 portas; o líder tranca e destranca pelo painel.
- **Biblioteca e tomos:** catálogo de tomos de magia com nomes em português, controlado pelo Bibliotecário.
- **Livros de magia:** fabricação de tomos com papel e pedras da alma.
- **Livros em branco:** E no livro da escrivaninha do Arcanaeum, chamado "Mesa de livros em branco", fabrica o livro em branco (papel e carvão).
- **Medalhões das escolas:** cada Mestre recebe um medalhão uma única vez (Vision of Skyrim II). Não pode ser vendido nem passado adiante, e o Mestre o perde se for expulso.
- **Aulas e horários:** agenda das aulas por escola.
- **Tributos por região:** ver "Tributos" abaixo.

### Guilda dos Alquimistas: Ghostshelf Keep

| | |
|---|---|
| Cargos | Mestre Alquimista (líder), Preceptores, Pesquisador (cargo de função), Aprendiz de Alquimia |

- **Sede:** 13 passagens, mais a ponte levadiça e o alçapão.
- **Baús:** Baú Coletivo, Baú do Líder e os baús ligados aos ativadores do Ghostshelf (Stash, Valuables...), que o servidor abre no lugar do script.
- **Books & Scrolls:** livros em branco.
- **Pesquisador:** integra com o mod GuildAlchemy (Profissões).
- **Mesas de alquimia:** só membros.
- **Tributos por região.**

### Guilda dos Companions: Jorrvaskr

| | |
|---|---|
| Cargos | Arauto (líder), Mestre Ferreiro (pode haver vários), Mestres de Armas, Companheiro |

- **Skyforge:** só o Arauto e os Mestres Ferreiros usam. Faz todas as armaduras raciais (`SkyGuilds - Skyforge.esp`); qualquer outro é bloqueado.
- **Tributos por região.**

### Tributos das três guildas principais (Magos, Alquimistas, Companions)

- **Só o líder** vê a aba Tributos.
- Em cada uma das nove regiões (Whiterun, Solitude, Windhelm, Riften, Markarth, Dawnstar, Falkreath, Morthal, Winterhold), o líder define quantos septims quer por semana. Por exemplo, Whiterun 3000 e Winterhold 1000. Também pode aplicar o mesmo valor a todas.
- **Quando começa:** região que estava sem cobrança começa na semana atual. Se o líder muda o valor de quem já paga, o novo valor vale a partir da próxima semana. O que já venceu não muda.
- **Quem paga:** cada região paga uma vez por semana o total vencido. O pagamento vem da profissão Guarda (`aetherius-guarda`, Transporte de Tributos) por `mp.__skyGuildsTributes.pay(actor, guild, {requestId, expected})`. A região de quem paga vem de `guildTributes.holdOf(actor)`.
- **Em débito:** região com semana vencida aparece em vermelho para o líder ("Whiterun em débito: 3000 septims · 1 semana(s)"), no topo da aba e na lista.
- **Cofre:** o que entra fica no cofre de tributos da guilda, e só o líder atual retira.
- **Painel dos Reis:** lê `mp.__skyGuildsTributes.kings(hold)`: valores e dívidas, sem saldo nem histórico da guilda.

## Irmandade Sombria: Santuários de Falkreath e Dawnstar

| | |
|---|---|
| Cargos | Líder da Irmandade, Ouvinte, Oradores, Assassino da Irmandade |

- **Portas Negras:** E na porta; a porta pergunta "O que é a música da vida?" e só a resposta certa abre. Falas em português.
- **Mãe Noite:** só o Ouvinte ouve. Os contratos chegam por ela, com falas em fila sem repetir.
- **Sacramento Negro:** ritual montado pelo sistema de Tendas. Custa uma adaga de ferro, que fica com o jogador, e 50 septims. Some para todos depois de 10 minutos, mesmo que o servidor reinicie no meio.
- **Tributos da Irmandade:** cada Sacramento paga os 50 septims ao cofre da Irmandade. Só o Líder e o Ouvinte veem e retiram.
- **Manto das Sombras:** membro agachado fica invisível para os outros jogadores por até 5 minutos, com recarga de 1 hora. Deixa pegadas e tem visão e sussurros próprios.
- **Execução furtiva:** agachado, atrás de outro jogador e com adaga, o primeiro golpe vira a morte pareada do Skyrim. Recarga de 1 hora.
- **Baú do Ouvinte:** separado e sem o limite de 300.

## Guilda dos Ladrões: Cisterna (Riften)

| | |
|---|---|
| Cargos | Mestre da Guilda (líder), Contrabandistas, Ladrão |

- **Itens roubados:** o sistema Roubo marca o que foi roubado (`skyStolenMarks`). A marca acompanha o item em trocas.
- **Cofre: depositar.** Qualquer ladrão aperta E na porta do cofre fechada. Só aceita itens roubados; limpo ou equipado é recusado. Cada unidade roubada paga 15 septims a quem depositou.
- **Cofre: limpeza.** O item fica 1 hora dentro do cofre e perde a marca de roubado. A ordem é por chegada.
- **Cofre: retirar.** E no barril "Tesouraria dos Ladrões"; só Mestre e Contrabandistas, e só itens já limpos.
- **Gazuas:** E na mesinha "Bancada de gazuas"; 5 minérios de ferro viram 1 gazua, em lotes de 1 a 100. Só membros.
- **Carroça valiosa (Carregamentos):** quando a carroça do Transporte de Tributos (profissão Guarda) parte com o baú, todos os membros dos Ladrões recebem um aviso nativo (canto superior direito):
  - o primeiro 3 minutos depois da partida, e depois a cada 10 minutos, **só 3 vezes** (3, 13 e 23 minutos);
  - o texto diz só **a região das nove onde a carroça está naquele momento** (ex.: "Corre um boato: uma carroça valiosa circula pela região de Riften (The Rift)."), nunca quem leva, quanto ou para qual guilda;
  - uma carroça gera um só aviso, mesmo levando tributo para as três guildas; se a carroça for cancelada ou voltar, os avisos param;
  - a região vem da posição da carroça na Guarda (`mp.__aetheriusGuarda.transport.state.missions`, só leitura) e do mapa de regiões da Guarda (`aetherius-guarda/config/holds-map.json`). Sem a Guarda, vale a região de origem;
  - a aba Carregamentos mostra a lista para os Ladrões até a entrega ou por 60 minutos.

## Facções de caça

| Facção | Sede | Líder / cargos |
|---|---|---|
| Vigilantes de Stendarr | Salão dos Vigilantes | Guardião, Vigilantes Seniores, Vigilante |
| Dawnguard | Forte Dawnguard | Comandante, Caçadores Veteranos, Caçador |
| Mão de Prata | Rocha da Forca | Líder, Veteranos, Membro |

São exclusivas entre si e só aceitam personagem normal (ver as regras acima). Cada uma tem sede, baús coletivos, Baú do Líder e portas controladas.

## Sobrenaturais

| Grupo | Sede | Subgrupos |
|---|---|---|
| Vampiros | Castelo Volkihar (37 portas) | Clãs, com Líder do Clã |
| Bruxas | Covil da Rocha Órfã (HAG) | Covens, com Líder do Coven; Bibliotecária do Círculo |
| Lobisomens | Sem sede | Matilhas, com Alfa da Matilha |

### Bruxas

- **Covil:** só Bruxas entram, mesmo com a porta destrancada.
- **Manuscritos de Namira:** E no livro do fundo da caverna. Abre o painel para fabricar livros em branco e leva de volta à Rocha Órfã. Quem não é Bruxa não consegue usar.
- **Poço de sacrifício:** quem cai no poço do covil (abaixo de z -1850, num raio de 420 do centro) morre na hora, sem a fase de incapacitado. Vira fantasma vermelho no cemitério mais próximo, pelo sistema de Morte (`mp.__skyDeathSystem.die`, causa `sacrifice`).

## Outras guildas

| Guilda | Sede | Cargos |
|---|---|---|
| Thalmor | Embaixada Thalmor (20 portas) | Primeiro Emissário, Justiciários, Agente Thalmor |
| Bardos | Colégio dos Bardos, Solitude | Diretor do Colégio, Instrutores, Bardo |
| Orcs | Sem sede | Líder dos Orcs, Chefes de Clã, Membro da Fortaleza; o painel gerencia os clãs/tribos |

## Brasões e estandartes

Cada guilda tem um brasão próprio (`heraldry/*.svg`), usado no painel e nos estandartes. O estilo é envelhecido: tecido, manchas e tinta gasta, sem furos no alfa.
