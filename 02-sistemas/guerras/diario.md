---
titulo: Diário do Sistema de Guerras
tipo: historico
status: ativo
responsaveis: ["Mercurius (Hermaeus Mora), autoria do regulamento"]
atualizado: 2026-12-20
tags: [diario, guerras, regulamento]
relacionados: [README.md, funcionamento.md, criterios-de-implementacao.md]
---

# Diário do Sistema de Guerras

## Resumo

Histórico da entrada do regulamento de RP no Acervo e das revisões da especificação para código.

## 2026-12-20 — Impacto a verificar na v0.54.0 (Codex)

- A versão altera a apresentação da aba de Guildas. Não há mudança documentada nas regras territoriais.
- Próximo passo — Conferir a navegação para os controles disponíveis a cada cargo.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-07 (Codex)

- **Feito.** Especificados os 66 itens da Edição Integral, com referência à numeração original, guia da Staff, modelo de estados, cenários de aceite e pendências. Consultada a base do Acervo `2f33d595aecade1501b6c72a7380d0cff5772d6a`, especialmente Governos, Guildas, Casas R41 e ADRs 0003 e 0057.
- **Fonte.** [Edição Integral](../../06-referencias/regulamento-de-guerras.md), de Mercurius (Hermaeus Mora), preservada como PDF em uma release do próprio Acervo, com a referência na `main`.
- **Compatibilidade.** Registradas as diferenças com os limites de cadastro da R41, a pré-condição de contrato de Companion e os limites da declaração, da zona cartográfica e da anexação por Hold no módulo `sky-houses` 0.1.0. [Evidência e integrações](criterios-de-implementacao.md#base-de-código-consultada). Nenhum sistema integrado sofreu mudança.
- **Revisão independente.** Gemini 4 Neon High, pelo Orca, conferiu os 66 itens e a apresentação do PDF, o hash e os cinco textos iniciais. Reportou três achados médios e três baixos, sem achado alto.
- **Ajustes da revisão.** Aceitos todos os achados. Para representar uma batalha com múltiplos pelotões, os dados de força, habilitação e presença ganharam chaves próprias. As transições passaram a exigir guerra ativa e primeiro turno disponível. Os controles de concorrência agora abrangem pontos, fechamento, Capital, vagas, alianças e trégua. As incertezas de contagem na madrugada, marco de início, pontuação final, Vitória Total e Metrópoles estão expressas como decisões em aberto na versão publicada.
- **Próximo.** Confirmar as [decisões abertas](criterios-de-implementacao.md#decisões-em-aberto-antes-da-automação) com os responsáveis quando houver demanda de implementação.
