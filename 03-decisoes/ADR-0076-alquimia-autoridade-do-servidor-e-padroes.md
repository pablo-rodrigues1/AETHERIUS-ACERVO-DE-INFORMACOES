---
titulo: Alquimia — autoridade do servidor e padrões de design
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-14
tags: [alquimia, seguranca, anti-trapaca, hearthbrew, venenos]
relacionados: [../02-sistemas/alquimia/README.md, ../02-sistemas/profissoes/README.md]
---

# ADR-0076 — Alquimia: autoridade do servidor e padrões de design

## Resumo
Na Alquimia, o servidor decide todos os resultados. O minigame Hearthbrew é opcional e sua nota não traz vantagem econômica. As variantes da Lua da Alquimia são independentes dos Caçadores. O bônus de vigor por movimento fica desligado. O usuário manteve esses padrões em 13/12/2026, na Entrega Final.

## Contexto
A auditoria da entrega do dev encontrou estes problemas:
- A nota do minigame vinha do cliente e dava a marca (P), desconto de toxicidade e proteção contra a falha da Lua.
- O vigor por natação e corrida era concedido a partir de movimento declarado pelo cliente.
- As Luas da Alquimia se apresentavam como parte do serviço dos Caçadores, sem compartilhar o consumo dele.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Hearthbrew obrigatório, com nota do cliente | Mantém o desenho original | O cliente decide o resultado e o anti-trapaça fica quebrado |
| Hearthbrew opcional, com nota tratada como `Unrated` | Resultado decidido no servidor; o minigame continua como experiência visual | A nota deixa de recompensar |
| Simulação 3D autoritativa no servidor | Recompensa justa para a habilidade | Custo alto; fica fora desta entrega |

## Decisão
- **Hearthbrew opcional**, com `ALCHEMY_MINIGAME_TRUST_CLIENT_RANK=false`. A nota é tratada como `Unrated`, e a falha da Lua Cristalizada é sorteada no servidor (provisório: 4% Especialista, 2% Mestre).
- ~~**Luas da Alquimia** com efeitos e toxicidade próprios, sem a progressão dos Caçadores.~~ **Substituído em 14/12/2026 pelo [ADR-0082](ADR-0082-lua-psicodelica-unificada.md):** as Luas da Alquimia agora aplicam os efeitos negativos dos Caçadores.
- **Vigor por natação e corrida desligado**, até existir estado de movimento validado no servidor (`ALCHEMY_VALIDATED_MOVEMENT=false`).
- **Cargo de Pesquisador** vazio por padrão (`ALCHEMY_RESEARCHER_CHARACTERS`).

## Consequências
- (+) Nenhum resultado econômico depende de valores enviados pelo cliente.
- (+) O Codex e os Caçadores ficam intactos.
- (−) O minigame não recompensa a habilidade enquanto não houver simulação autoritativa.
- (−) As taxas da Lua são provisórias e precisam de balanceamento.
