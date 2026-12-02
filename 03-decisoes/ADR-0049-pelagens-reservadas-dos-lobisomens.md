---
titulo: Pelagens reservadas dos lobisomens e progressao sem cargos de matilha
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-01
tags: [sobrenatural, lobisomem, pelagem, roleplay]
relacionados: [../02-sistemas/sobrenatural/demanda-pelagens-lobisomem.md]
---

# ADR-0049 — Pelagens reservadas dos lobisomens

## Resumo

O dev reservou a pelagem Branca à Primeira Besta e a Preta (Meia-Noite) a líderes Alfa da matilha, com atribuição exclusiva da staff. Os nomes dos estágios de XP deixam de representar cargos de RP.

## Contexto

A tela atual chama o estágio final de `Alfa`, embora Alfa seja uma posição do personagem na matilha. A fera sincronizada usa o Apex como replacer global e não possui escolha individual de pelagem. A pelagem escolhida pelo jogador deverá ser permanente e definida pelo servidor.

## Opções consideradas

| Opção | Efeito |
|---|---|
| Cor global ou escolha livre do cliente | Não atende a exclusividade nem distingue dois lobisomens simultâneos. |
| Estado por personagem, servidor autoritativo e variantes visuais por ator | Permite escolha permanente e reservas controladas; exige integração e testes com dois clientes. |

## Decisão

1. Um licantropo sem escolha usa o modelo e cor originais do Apex. A primeira escolha do jogador ocorre na tela Sobrenatural, com todas as pelagens comuns disponíveis e sem Branca/Meia-Noite.
2. A staff pode definir ou trocar qualquer pelagem no Painel Adm. Branca pertence exclusivamente à Primeira Besta e tem reserva global única; Meia-Noite só cabe a quem a staff confirmou como Alfa de RP.
3. A escolha é persistida e validada pelo servidor por personagem. O cliente não pode autorizar alteração nem publicar visual divergente para os outros jogadores.
4. Os seis nomes da progressão de licantropia serão substituídos por termos sem cargos de matilha; limiares, perks e poderes mantêm a lógica atual. Os nomes específicos no documento de demanda são proposta, sujeita a refinamento pelos DEVs.
5. A implementação deve entregar pasta autossuficiente `Entrega_Pelagens_Lobisomem_DATA`, guia de integração, código, meshes, texturas, documentação e resultados de testes.

## Consequências

- O estágio máximo não torna o personagem Alfa nem concede pelagem reservada.
- O catálogo comum, a técnica de variante por ator, a política de revogação e o comportamento em PD serão fechados e documentados durante o desenvolvimento.
- Nenhum código ou modpack é alterado por este ADR; a demanda e os testes de aceite estão em [demanda-pelagens-lobisomem.md](../02-sistemas/sobrenatural/demanda-pelagens-lobisomem.md).
