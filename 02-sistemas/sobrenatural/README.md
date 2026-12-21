---
titulo: Sobrenatural (Maldições e Pragas)
tipo: sistema
status: rascunho
fase: em-teste
responsaveis: [pablo-rodrigues1, kdu]
repositorio: https://github.com/pablo-rodrigues1/Aetherius_Sobrenatural
depende_de: [../ui-core/README.md, ../painel-adm/README.md, ../gameplay-core/README.md, ../lobisomem/README.md]
atualizado: 2026-12-20
tags: [sobrenatural, maldicoes, vampirismo, licantropia, bruxaria, ui-core, servidor]
relacionados: [../../03-decisoes/ADR-0085-sobrenatural-na-v0540.md, etapa-2-transformacao-forcada.md, ../../03-decisoes/ADR-0020-sobrenatural-transformacao-forcada.md, ../../03-decisoes/ADR-0049-pelagens-reservadas-dos-lobisomens.md, demanda-pelagens-lobisomem.md, diario.md, especificacao.md, direcao-de-arte.md, proposta-textos.md, ../lobisomem/README.md]
---

# Sobrenatural (Maldições e Pragas)

## Resumo
Três maldições externas a Classe e Profissão: Vampirismo, Licantropia e Bruxaria. Só a staff concede uma maldição, pelo Painel Administrativo. O jogador evolui por 6 estágios de XP de maldição (2.000.000 XP no total), e tudo aparece no módulo **Sobrenatural** do UI Core.

## Versão oficial de 20/12/2026

A v0.54.0 integra S1–S3. Consulte o [ADR-0085](../../03-decisoes/ADR-0085-sobrenatural-na-v0540.md) para os tempos, custos, estágios, efeitos e exceções vigentes e o [guia da Staff](../../07-guia-da-staff/versao-0540.md) para exemplos. Os pacotes de novembro abaixo são referências das etapas anteriores.

| Caminho em server/gamemode | Responsabilidade |
|---|---|
| supernatural-service.js e supernatural/vampire-grants.js | Calculam as vantagens e magias pela origem, estágio e autorização do Setor. O Lorde mantém o conjunto próprio em forma humana. |
| supernatural/policy.json, power-input.js e blood-reserve.js | Centralizam tempos e reserva. O servidor grava o prazo do Lorde e o débito juntos. |
| supernatural/casts.js e settlement.js | Validam custo e alvo e conciliam operações interrompidas por recibo. Não repetem o dano e a cura da mordida após interrupção. |
| supernatural/veil-bond.js, veil-magicka.js e magic-service.js | Calculam os blocos de Sobrecarga e o limite de servos. |
| supernatural/veil-ritual-fx.js | Mostra o sinal do ritual ativo aos observadores. A Runa Sanguínea do vampiro é outro efeito. |

A política de supernatural/policy.json coincide com a seção supernatural.policy do catálogo gameplay/core/catalog/classes.json. A migração 0017 foi aplicada no oficial. Conferir no ambiente de execução as opções `AETHERIUS_SN_CORE` e `AETHERIUS_VAMPIRE_SERVER_SUN`. A implantação por si só não comprova cada efeito. O teste deve cobrir concessão e remoção, reconexão, armadura do Lorde no dono e na réplica, sol e Eclipse, interrupção do ritual, entrada tardia e feitiço comum sem runa. O fragmento original de SN0035 não foi encontrado nem reimplementado.

## Onde está o código
- **Repositório:** https://github.com/pablo-rodrigues1/Aetherius_Sobrenatural (atualizado com a entrega de 21/11, commit `2c829d4`).
- **Entrega definitiva para integração no oficial:** `Entrega_Sobrenatural_21_11` (guia em [entrega-21-11-integracao-oficial.md](entrega-21-11-integracao-oficial.md)). Patches sobre o oficial de 19/11, aplicando sem conflito; aprovada pelo Neon sem achados.
- **Como funciona:** [funcionamento.md](funcionamento.md) (base do sistema e funcionalidades validadas em jogo).
- **Códex das Pragas** (regras e roleplay para jogadores, PDF): `docs/Codex_das_Pragas.pdf` no repositório.
- Lobisomem: construído **a partir do pacote de kdu** ([Lobisomem sincronizado](../lobisomem/README.md)), que é dono da forma da fera.
- **Pelagens individuais:** [demanda técnica de 01/12](demanda-pelagens-lobisomem.md), ainda sem implementação; inclui escolha única, Branca exclusiva da Primeira Besta, Meia-Noite para Alfa de RP e renomeação dos estágios.
- UI Core: módulo `supernatural` (rota `/supernatural`, slot radial 8).

## Escopo
- Inclui: setagem/remoção pelo painel; keyword permanente só no servidor (`JogadorVampiro`, `JogadorLobisomem`, `JogadorBruxa`); reset de classe na setagem; XP e 6 estágios; Disciplinas (vampiro) e Vertentes (bruxa); atributos, perks e poderes por estágio; as 4 telas da UI.
- Não inclui: animação, sincronização e efeitos da transformação em fera (sistema [lobisomem](../lobisomem/README.md)); permadeath (decisão de RP da staff).

## Funcionamento
```mermaid
flowchart LR
  P[Painel Admin] -->|setar/remover| S[Servidor: keyword + progresso]
  S -->|reset de classe na setagem| C[Classe nível 1]
  A[Ações que dão XP de classe] --> S
  S -->|estado de apresentação, sem keyword| U[UI Core / Sobrenatural]
```
- A keyword nunca chega ao cliente. A remoção apaga todo o progresso da maldição.
- A UI tem 4 telas: sem praga ("Você não é portador de nenhuma praga."), Vampiro, Lobisomem e Bruxa.

## Parâmetros e fórmulas
| Estágio | Custo | XP acumulada |
|---|---|---|
| 1 | — | 0 |
| 2 | 20.000 | 20.000 |
| 3 | 40.000 | 60.000 |
| 4 | 130.000 | 190.000 |
| 5 | 420.000 | 610.000 |
| 6 | 1.390.000 | 2.000.000 |

Nível da Disciplina do vampiro = estágio − 1. Detalhes completos em [especificacao.md](especificacao.md).

## Decisões
Todas as decisões de funcionamento estão em [decisoes.md](decisoes.md); o que falta, em [pendencias.md](pendencias.md); como retomar, em [retomada.md](retomada.md).

## Pendências
- Aprovar os textos de Lobisomem e Bruxa ([proposta-textos.md](proposta-textos.md)).
- ~~Vertente/troca~~: Vertente no estágio 1; nenhuma troca; 2ª Disciplina no Apoteótico.
- Etapa 1 concluída; Etapa 2 com painel F7 e serviços locais. [Formas e poderes](formas-e-poderes.md): lote menor 4fc0034 (Fera/Lorde/raça/recarga) pronto para reteste; revisão de retorno e jogo pendentes, demais poderes adiados. Névoa/Força parciais sem nativo por decisão do dev ([ADR-0015](../../03-decisoes/ADR-0015-sobrenatural-lotes-js.md)). Nenhuma homologação oficial.


## Candidato local de 16/11
Origem de grants, integração Bruxaria e poderes JS foram implementados com 122 testes e builds sem addon. [Relatório e roteiro](formas-e-poderes.md), [Bruxaria](etapa-2-bruxaria.md) e [ADR-0019](../../03-decisoes/ADR-0019-sobrenatural-origem-e-tempos.md). Revisão Terra e teste humano pendentes; não aplicado ao oficial.


## Transformação forçada — candidato de 16/11
[Relatório e roteiro](etapa-2-transformacao-forcada.md): 72 h reais online, janela 20h–5h, aviso privado de 20 s e animação pública normal kdu; atalho F7 no alvo. 122 testes Node e scripts serviço/F7 passaram, runtime preparado com servidor parado. Revisão independente e jogo pendentes; [ADR-0020](../../03-decisoes/ADR-0020-sobrenatural-transformacao-forcada.md). O contador e a obrigação de transformar pertencem ao Sobrenatural; o serviço kdu conserva o domínio da forma/animação.
