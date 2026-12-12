---
titulo: Regras de design das bancadas V3 após a entrega reprovada
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-11
tags: [profissoes, artesanato, bancadas, ux, autoridade-servidor]
relacionados: [../02-sistemas/estacao-artesaos/README.md, ADR-0060-politica-falha-artesaos.md, ADR-0066-defesa-bancadas.md]
---

# ADR-0069 — Regras de design das bancadas V3 após a entrega reprovada

## Resumo
Depois da reprovação da entrega V3 de 07/12, as quatro bancadas passam a seguir seis regras. As
mais importantes: o produto só sai depois das etapas obrigatórias, a cena mostra só o que a receita
usa e um clique inválido é recusado sem punição. Os testes e a integração ocorrem no servidor local
compilado dos repositórios oficiais.

## Contexto
O dev que testou a entrega relatou peças fora do lugar e fluxos irreconhecíveis. Duas auditorias de
11/12 (GPT-6.2 Astra e GPT-6.3 Astra) explicaram as causas:
- cenas que mostram ferramentas de todas as famílias;
- moldes que se cruzam;
- peças descartadas ao abrir;
- costura do Alfaiate impossível pelo mouse;
- produto aprovado sem cozimento ou com um corte de 1 cm;
- cliques que a cena permite e que acabam punidos com consumo;
- testes que não passavam pela interface real.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Ajustar só câmera e posições | Rápido | Não resolve fluxo, regras nem punições indevidas |
| Regras de design comuns e correção por etapa | Ataca as causas e dá critério de aceite | Mais trabalho antes de redistribuir |
| Reescrever as bancadas | Começa limpo | Descarta sim, replay e defesa já validados |

## Decisão
1. **Etapas mínimas:** o produto só sai depois de todas as etapas obrigatórias. Enquanto faltar
   alguma, o preparo continua, sem falha. Sair do ponto ideal reduz a qualidade. Vale para cozinha,
   curtume e costura do Artífice. A Água é exceção. Complementa o [ADR-0060](ADR-0060-politica-falha-artesaos.md).
2. **Cena por receita:** ferramentas e aparelhos de outra família não aparecem nem podem ser
   selecionados.
3. **Orientação:** o HUD usa a linguagem da família e indica sempre a próxima ferramenta e o destino.
4. **Clique inválido não pune:** ele é recusado com aviso. Só comando malformado conta como
   infração.
5. **Espaço:** a sala é fechada e a câmera respeita os limites. Nenhuma peça atravessa parede ou
   outra peça, e nada fica cortado na abertura.
6. **Autoridade:** o servidor decide resultado, consumo, qualidade e XP. O cliente envia intenções.

A integração e os testes passam a usar o servidor local compilado dos repositórios oficiais, por
meio de uma camada local que não altera os clones. O servidor de teste antigo da entrega fica só
como histórico. O aceite exige prévias geradas pela cena da própria DLL e um teste em jogo por
família.

## Consequências
- (+) Critérios objetivos de aceite para fluxo, aparência e organização.
- (+) Remove atalhos de produção, como o produto instantâneo, e punições indevidas.
- (−) Mudar o comportamento do sim exige versionar sim e protocolo.
- (−) A redistribuição fica suspensa até zerar os achados altos.
