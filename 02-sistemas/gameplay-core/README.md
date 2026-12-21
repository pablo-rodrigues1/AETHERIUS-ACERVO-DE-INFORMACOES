---
titulo: AetheriusGameplayCore
tipo: sistema
status: ativo
fase: em-desenvolvimento
responsaveis: [mercurius17, kdu, Melekyy, pablo-rodrigues1]
repositorio: https://github.com/pablo-rodrigues1/AetheriusGameplayCore
depende_de: []
atualizado: 2026-12-20
tags: [gameplay, classes, combate, leveling, persistencia, servidor]
relacionados: [../../03-decisoes/ADR-0085-sobrenatural-na-v0540.md, diario.md, feiticos-por-classe.md, correcoes-de-dano.md, conjuracao.md, progressao-inimigos.md, ../profissoes/README.md, ../ui-core/README.md, ../../03-decisoes/ADR-0002-sincronizacao-dos-cores-com-os-repositorios-oficiais.md, ../../05-processos/sincronizacao-dos-cores.md]
---

# AetheriusGameplayCore

## Resumo
Monorepo TypeScript com a lógica autoritativa de gameplay do Aetherius (classes, perks, atributos, XP/nível, combate, inimigos, durabilidade), persistida em PostgreSQL. Roda dentro do servidor oficial como cópia em `server/gameplay/core`; este repositório é a fonte de desenvolvimento e recebe de volta as mudanças feitas no servidor.

## Versão 0.54.0

A v0.54.0 foi publicada e implantada em 20/12/2026, servidor `78980c8` e cliente `f676a23`. A migração `0017_gc_supernatural.sql` foi aplicada. O boot registrou 21 módulos ativos, três desativados e nenhuma falha. [Guia da Staff](../../07-guia-da-staff/versao-0540.md).

| Frente | Comportamento integrado |
|---|---|
| S1–S3 | O servidor determina as concessões por origem e os efeitos de magia. Ver [Sobrenatural](../sobrenatural/README.md) e [ADR-0085](../../03-decisoes/ADR-0085-sobrenatural-na-v0540.md). |
| N1 e B1 | A tabela character_pending_names conserva a pendência por personagem até confirmar o nome na criação, inclusive após morte permanente. A edição visual preserva o nome. Fichas antigas exigem evidência individual. O servidor valida a janela, a revisão e o porto. A interface recupera o cursor após desconexão e filtra avisos de perícia e nível durante o login sem alterar XP. |
| B2 | A bolsa reflete o estoque do servidor. O kit vem do painel. A carteira publica Diademas desde a ativação. Wheeler salva atalhos locais por personagem sem conceder itens. Raiz de Nirn silvestre comum entra na coleta com bolsa. Itens soltos continuam bloqueados. |
| B3 | [Graus do Ferreiro](../../03-decisoes/ADR-0084-graus-do-ferreiro-na-v0540.md), campos de texto protegidos, fome e duração nos cartões, [Purificação e Ressaca](../alquimia/diario.md). |
| B4 | Estábulo libera movimento ao fechar. Ajustes na trompa, Varrer, Comer, F2 e fechamento de Guildas. Só o destinatário recebe aviso de apresentação. |
| B4.2 | Com autoridade de vigor ativa, o servidor valida a sequência, o tipo e o ator. Cobra 50 de vigor por padrão com saldo suficiente, no máximo uma decisão a cada 350 ms. A regeneração pausa 500 ms. A travessia não é confirmada fisicamente e a omissão do evento pode evitar o débito. |
| T2 e C1 | Golpe físico admitido ou perda de vida atribuída a jogador interrompe a ordem de retorno. Pausa de 30 s sem renovação por golpe. Após 90 s sem progresso de 64 unidades, a ordem pode ser abandonada. O servidor ignora atores descarregados e só consulta dados de montaria com o módulo ativo. |
| M1 | Quatro peças de Dettlaff saem das receitas. Dez armaduras e uma arma de Senhor das Trevas e Baratheon ficam no painel da equipe. Plugin leve FE:145, com Skyrim.esm e Apachii_DivineEleganceStore.esm. |
| G1 e J6 | [Perfis gráficos, câmera e arquivos legados](../launcher/README.md). |

O teste N1 passou em 64 casos e C1 em 61. As suítes gerais tiveram falhas também nas bases. Continuam em investigação as duas quedas de entrada, a queda perto de Ustengrav, o giro de móveis e a breve tela roxa do mapa. Conferir os dois perfis, a carga do Wheeler, a troca de personagem e os efeitos vistos por dois jogadores.

## Onde está o código
- Repositório: https://github.com/pablo-rodrigues1/AetheriusGameplayCore (branch `main`)
- Cópia em produção: `AetheriusRP/aetherius-server`, pasta `server/gameplay/core` (o `PROVENANCE.md` de lá registra o commit de origem e as alterações locais)
- Pontos de entrada:
  - `runtime/src/index.ts`: composição do runtime, modos por domínio (`off`/`canary`/`active`) e entrega ao cliente
  - `modules/<sistema>/`: um módulo por sistema (lista abaixo)
  - `database/migrations/NNNN_*.sql`: migrations PostgreSQL, com hash conferido no boot
  - `catalog/*.json`: catálogos assinados gerados a partir dos exports do houseCARL
  - `integrations/INSTALL.md`: guia de integração ao servidor oficial (DOC-2)

## Escopo
- Inclui: classes e progressão (`class-progression-system`), XP/nível/fadiga (`leveling-system`), combate e dano (`damage-system`), composição de grants por origem (`actor-state-system`), inimigos e dungeons (`enemy-system`), durabilidade (`durability-system`), raças e pedras (`race-system`, `standing-stone-system`), documentação de [profissões/coleta/artesanato/refino](../profissoes/README.md). A frente de progressão unleveled está descrita em [Progressão de inimigos e dungeons](progressao-inimigos.md).
- Não inclui: código vivo do host e do cliente (fica em `AetheriusRP/aetherius-server` e `aetherius-client`); o módulo de execução de profissões do servidor (`server/gameplay/professions`); a interface (ver [UI Core](../ui-core/README.md)).

## Funcionamento
```mermaid
flowchart LR
  Core[AetheriusGameplayCore<br/>repo de desenvolvimento] -- cópia --> Srv[aetherius-server<br/>server/gameplay/core]
  Srv -- sincronização de volta --> Core
  Srv -- CustomPacket --> Cli[aetherius-client]
  Srv --> DB[(PostgreSQL<br/>gc_*)]
```

- O servidor é dono das escritas; o cliente só recebe projeções (perks, skills de classe) e devolve ACK. Para inimigos, ver também [Progressão de inimigos e dungeons](progressao-inimigos.md): o nível é definido pelo encontro, sem escalar com o jogador.
- Cada domínio tem modo próprio; em `canary` só personagens da lista de canário recebem a mudança.
- Comandos duráveis passam por `executeCommand` (idempotente por `requestId`, serializado por personagem com lock).

## Parâmetros e fórmulas
| Parâmetro | Valor | Descrição |
|---|---|---|
| Nível máximo de classe | 40 | `class.level` aceita 1–40 |
| Pontos de atributo | `15 × (nível − 1)` | 585 no nível 40; gastos em múltiplos de 5 |
| XP total ao fixar nível | soma de `xpRequiredFor(l)` para `l < nível` | usado por `setProgressLevel`; XP do nível atual zera |
| Chave de personagem | `profile:N` ou `character:<uuid v1–8>` | UUID usa namespace de lock próprio (`gc:character-uuid:`) |

## Dependências
| Depende de | Por quê |
|---|---|
| `AetheriusRP/aetherius-server` | host que carrega o runtime, Host APIs, addon nativo de combate |
| `AetheriusRP/aetherius-client` | recebe projeções de perks e skills de classe |
| houseCARL (exports da load order) | gera os catálogos assinados e os fixtures dos testes |
| PostgreSQL | persistência durável (`gc_*`) |

## Decisões relacionadas
- [ADR-0002](../../03-decisoes/ADR-0002-sincronizacao-dos-cores-com-os-repositorios-oficiais.md): como as mudanças do servidor voltam para este repositório.

## Frente de dano no servidor
Correções da cadeia de dano no addon nativo do `aetherius-server`, ligadas por chave: ver [Correções de dano no servidor](correcoes-de-dano.md) (kdu).

## Feitiços das classes

A [lista completa por classe, escola e tier](feiticos-por-classe.md) transcreve os 164 registros de Classes e documenta a sincronização de Classes - Progressão (B23:F40), de 14/11/2026. Registra também as divergências do código: `authorizedSpells` tem 128 entradas (127 associações únicas) e `allSpellsList` tem os 164 nomes, com seis tiers diferentes. Trata-se de conciliação documental/design; não modifica JSONs, catálogos ou runtime, conforme o ADR-0003.

## Frente de conjuração

Melekyy atua apenas na [conjuração](conjuracao.md), com confirmação explícita do dev e preservação da versão anterior. Em 15/11/2026, o privado recebeu acompanhamento normal/entre áreas e limite de duas, confirmados pelo usuário. O complemento v0.38 é candidato para integração; a homologação oficial permanece pendente. Ver [ADR-0004](../../03-decisoes/ADR-0004-adaptacao-isolada-da-conjuracao.md).

## Diário
Ver [`diario.md`](diario.md).

## Pendências conhecidas
- Catálogos ainda assinados para os masters da máquina de desenvolvimento, não para os do servidor oficial (v0.37.0).
- Migration `0013` em LF aqui e CRLF no servidor: o hash diverge entre as duas origens.
- A cópia do servidor ainda não tem a DS-7 (`hitSeq`) nem a correção de testes `41e8334`.
- 26 testes dependem de exports do houseCARL e do `dist` do servidor; sem eles falham por ambiente.
