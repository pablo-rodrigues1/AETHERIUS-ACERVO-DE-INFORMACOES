---
titulo: Cavalos no servidor
tipo: guia-staff
status: rascunho
responsaveis: [kdu]
atualizado: 2026-12-01
tags: [staff, cavalos, montaria]
fonte_tecnica: [../../02-sistemas/montaria/README.md]
relacionados: [../progresso.md]
---

# Cavalos no servidor

## O que mudou
Antes, apertar "E" num cavalo não fazia nada. Quando alguém conseguia montar, o cavalo era puxado de volta, e os outros jogadores não viam a pessoa montada.

Agora (no servidor de teste, ainda sem teste em jogo):
- "E" no cavalo **monta**;
- quem está montado **controla o cavalo**, e todo mundo vê o cavalo andar com a pessoa em cima;
- um cavalo com dono só aceita o dono. Os outros recebem "Este cavalo tem dono.";
- um cavalo já ocupado recusa outra pessoa;
- quando a pessoa desce, sai do jogo ou o cavalo morre, o cavalo fica livre.

## Comando da staff
- `/cavalo criar`: cria um cavalo seu ao lado (2 m à frente). Só você monta nele.
- `/cavalo criar <código>`: cria um cavalo de outro tipo, pelo código do cavalo no jogo.

## O que ainda não tem
- Comprar ou vender cavalos, e chamar o próprio cavalo.
- Os mods de cavalo pedidos: cavalos novos, ataques a cavalo, menu do cavalo.
- Barcos.

## Se der problema
Desligue com `ENABLE_MONTARIA=false` no servidor e avise o kdu.
