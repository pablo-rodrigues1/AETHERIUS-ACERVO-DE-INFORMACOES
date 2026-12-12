---
titulo: Cavalos no servidor
tipo: guia-staff
status: rascunho
responsaveis: [kdu]
atualizado: 2026-12-12
tags: [staff, cavalos, montaria]
fonte_tecnica: [../../02-sistemas/montaria/README.md]
relacionados: [../progresso.md]
---

# Cavalos no servidor

> **Aviso (12/12):** a revisão achou problemas, e os cavalos ainda não vão para o servidor oficial. Os itens guardados no alforje sumiriam se o cavalo morresse, e outro jogador poderia tomar o controle do cavalo. A correção está em andamento.

## O que mudou
Antes, apertar "E" num cavalo não fazia nada. Quando alguém conseguia montar, o cavalo era puxado de volta, e os outros jogadores não viam a pessoa montada.

Agora (no servidor de teste, ainda sem teste em jogo):
- "E" no cavalo **monta**;
- quem está montado **controla o cavalo**, e todo mundo vê o cavalo andar com a pessoa em cima;
- um cavalo com dono só aceita o dono. Os outros recebem "Este cavalo tem dono.";
- um cavalo já ocupado recusa outra pessoa;
- quando a pessoa desce, sai do jogo ou o cavalo morre, o cavalo fica livre.

## Comprar um cavalo (jogadores)
- `/cavalo lista`: mostra os cavalos à venda e o preço de cada um.
- `/cavalo comprar <nome>`: paga em ouro e o cavalo aparece à sua frente. Só você monta nele.
  - Exemplos: `/cavalo comprar comum`, `/cavalo comprar unicornio`, `/cavalo comprar pesadelo`.
  - Cada personagem pode ter até 3 cavalos vivos.
  - Se der erro na entrega, o ouro volta.
- Tem cavalos comuns, raças diferentes (zebra, appaloosa...), especiais (unicórnio, kelpie...) e míticos (Pesadelo, Unicórnio Celestial...).
- Os preços ainda são provisórios.

## Alforje e chamar o cavalo
- **Tecla Y (toque):** abre o alforje do seu cavalo, montado ou perto dele. Dá para guardar e tirar itens, e eles ficam salvos.
- **Tecla Y (segurar):** chama o seu cavalo, que aparece atrás de você. Só funciona em área aberta (não dentro de casas ou cavernas).
- Também por comando: `/cavalo alforje` e `/cavalo chamar`.
- Só o dono abre o alforje.

## Comando da staff
- `/cavalo criar`: cria um cavalo seu ao lado (2 m à frente). Só você monta nele.
- `/cavalo criar <nome>`: cria um cavalo do catálogo sem cobrar (por exemplo, `/cavalo criar celestial`).

## O que ainda não tem
- Ataques a cavalo e pulos novos (mod HorsePower): instalado no teste, mas ainda falta um passo técnico.
- Os cavalos novos só existem no servidor de teste por enquanto.
- Barcos.

## Se der problema
Desligue com `ENABLE_MONTARIA=false` no servidor e avise o kdu.
