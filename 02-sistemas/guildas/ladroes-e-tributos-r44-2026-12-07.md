---
titulo: R44.2 — Ladrões (cofre de 1 hora, gazuas, carregamentos) e Tributos de Magos, Alquimistas e Companions
tipo: referencia
status: em-teste
responsaveis: [kdu, Melekyy]
atualizado: 2026-12-07
tags: [guildas, bruxas, ladroes, gazuas, carregamentos, tributos, reis, privado]
relacionados: [README.md, diario.md, irmandade-r43-3-2026-12-07.md]
---

# R44 — Ladrões e Tributos das guildas principais (07/12/2026)

<!-- GUILDAS-R44-2026-12-07 -->
**R44.3 (08/12):** o visual do painel passou a imitar a prévia R41 do Melekyy (runas, cantoneiras, cantos de 16 px, abas em pílula, Sovngarde), num arquivo de tema separado que pode ser desligado. Prints refeitas. Ainda não visto em jogo.

**R44.2 (mesmo dia):**

- **Sede das Bruxas:** é o covil da Árvore de Sangue, na Rocha Órfã, do mod *HAG - Occult Orphan Rock*, que já está no load order oficial.
  - A porta só deixa passar Bruxas, nos dois sentidos.
  - O baú do vídeo virou o Baú do Círculo, só para Bruxas. A Staff precisa esvaziar o tesouro antes de abrir.
  - A líder ganhou um baú só dela.
  - O livro no fundo do covil leva qualquer Bruxa de volta à Rocha Órfã. Para a **Bibliotecária do Círculo** (nova função, nomeada pela líder ou pela Staff) e para a líder, ele também fabrica livros de feitiço igual à Biblioteca dos Magos.
- **Bancada de gazuas:** fica na mesa da área de treino da Cisterna, com aviso no jogo.
- **Ajuste do cliente:** feito pela sessão aetherius-af, mantém as trancas para o minijogo abrir e vai junto no pacote para o dev aplicar.
- **Testes:** 274 aprovados, 1 pulado. Nada visto em jogo.

**R44.1 (mesmo dia):** cada unidade roubada jogada no cofre paga **15 septins** a quem jogou, no mesmo recibo. Item limpo não entra nem paga. Também foi conferido que **só o roubo com mãos erguidas (tecla B)** marca itens como roubados; troca, baú, chão e morte só levam a marca que já existe. Testes: 270 aprovados, 1 pulado.

Feita pelo kdu sobre a R43.3 do Melekyy, a pedido dele em 07/12. Toca só Ladrões e Tributos; nenhum arquivo da Irmandade mudou. **Nada foi visto em jogo.** Os testes automatizados passam: 269 aprovados e 1 pulado, o mesmo da R43.3. O código vai em ZIP separado para o Melekyy revisar antes de qualquer outra pessoa.

## Ladrões

- **Cofre:**
  - O que é jogado pela porta fechada só perde a marca de roubo depois de **1 hora** dentro do cofre.
  - Mestre e Contrabandistas retiram apenas o que já está limpo, do mais antigo para o mais novo.
  - O que ainda está limpando aparece na tesouraria.
  - O que já estava no cofre antes da R44 conta como limpo.
- **Gazuas:**
  - Membros fabricam na bancada da Cisterna: **5 minérios de ferro → 1 gazua**.
  - Toda fechadura comum vira **Mestre**. A habilidade de Arrombamento continua valendo no minijogo.
  - Depois de vencer o minijogo, **cada gazua tem 30%** de abrir. Se não abrir, quebra.
  - O sorteio é do servidor.
- **Carregamentos valiosos:**
  - Quando algo de valor começa a viajar por uma das **9 regiões**, todos os Ladrões online recebem o boato, que fica na aba Carregamentos.
  - O boato mostra só a região: não diz quem leva, quanto leva nem o caminho.
  - O primeiro caso é o guarda saindo com o tributo de uma região. O boato some quando o tributo é entregue, ou em 60 minutos.

## Tributos de Magos, Alquimistas e Companions

- **Valor:** a aba **Tributos** é só do líder. Ele define quanto **cada região** paga por semana (o mesmo valor para as nove) e pode mudar quando quiser.
- **Mudança de valor:** vale a partir da próxima semana. Semana já vencida não muda de preço.
- **Dívida:** acumula por semana, separada por região e por guilda.
- **Pagamento:** o guarda da região paga o total exato com os próprios septins, no máximo uma vez por semana por região.
- **Cofre:** é da guilda. Só o líder vê e retira.
- **Painel dos Reis:** recebe um caminho pronto que mostra o valor de cada guilda e o que cada região deve, sem saldo nem histórico da guilda. O sistema de Reis/Guardas está pausado, então ninguém paga até ele indicar qual região cada guarda representa.

## Limitações conhecidas

- O cliente SkyMP do Aetherius destranca sozinho tudo o que recebe do servidor, e o servidor não guarda trancas. A parte de fechadura das gazuas só funciona no jogo depois de um ajuste nesse ponto do cliente. O ajuste não foi feito nesta revisão.
- A bancada de gazuas está numa posição provisória: a da porta do cofre.
- O painel antigo (tecla Y) estava no limite de tamanho. As abas novas aparecem pelo painel oficial (TAB/Northstar).

## A confirmar com o Melekyy

- "Manter o sistema de tier": interpretado como os níveis e perks de Arrombamento do próprio jogo, com toda fechadura em Mestre.
- Posição da bancada.
- Quem pode ver os Carregamentos: hoje, todos os membros dos Ladrões.

## Pendente

- Ajuste do cliente para manter as trancas e teste do minijogo com o sorteio.
- Bancada definitiva.
- Ligação com o futuro sistema de Reis/Guardas.
- Teste com dois jogadores do cofre de 1 hora.
