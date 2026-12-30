---
titulo: Diário de Profissões
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1, mercurius17]
atualizado: 2026-12-30
tags: [diario, profissoes, coleta, artesanato, refino]
relacionados: [README.md, ../gameplay-core/diario.md, ../northstar/diario.md]
---

# Diário de Profissões

## 2026-12-30 — Balanceamento das profissões na v0.60.0 (Claude Opus 5.6)

- **3.639 receitas:** Ferreiro 986, Curtidor 764, Alfaiate 1.512, Artífice 247 e Cozinheiro 130.
- **Decisões da direção:** saem 63 peças leves do Fur Set e cinco munições especiais. As 63 roupas do Fur Set ficam. 81 peças de Stormcloaks, Legião e Lâminas ficam livres para o grau Adepto até essas guildas existirem. 74 receitas exigem filiação, e os virotes elementais são só da Dawnguard.
- **Coroas:** 23 sem encantamento e com nome em português.
- **Refino sem som:** causa provável na forja, que deixava o canal de efeitos mudo. Corrigida.
- **Sem mudança:** poções, bebidas e regeneração.
- **Situação:** no servidor oficial. Falta conferir em jogo.

## 2026-12-27 — Armor Balance das armaduras pesadas na v0.58.0

- **674 armaduras pesadas do Ferreiro** com defesa, materiais e receitas padronizados. Seis abas na forja, sem a de Roupas.
- **Peças de facção:** só o membro da guilda fabrica, conferido no servidor. Legião, Blades e Stormcloaks ficam fechadas até existirem como guilda. Outras 77 peças de grupo também exigem filiação.
- **Mudança de profissão:** 13 peças foram para o Alfaiate, 3 para o Curtidor e a Ocarina para o Artífice. 102 receitas saíram, sem apagar os itens.
- **Kits de manutenção:** a peça pesada usa o kit do próprio material.
- **Situação:** no servidor oficial. Falta a staff conferir a forja em jogo.

## 2026-12-26 — Refino: fim do ciclo ao sair da bancada (teste local)

Sair da pedra de amolar ou da bancada com Tab ou Esc reabria a tela sem parar, porque a saída do móvel contava como um novo pedido. O refino agora usa só a animação, sem sentar no móvel, e a mesma bancada não reabre por 1 segundo após fechar. Falta confirmar em jogo.

## Resumo

Registro cronológico da evolução documental, regras de balanceamento e sincronizações das profissões no `AetheriusGameplayCore` e no Acervo, do mais recente para o mais antigo.

## 2026-12-26 — Refino de seis tiers, Vigor e Pedra Lunar na v0.56.0 (Claude Opus 5.6)

- **Refino:** refeito, com tela, sons e regras próprias. [Regras](refino-e-encantamento.md) e [ADR-0090](../../03-decisoes/ADR-0090-refino-de-seis-tiers.md).
- **Vigor:** fabricar passou de 5 para 10. O XP foi mantido por decisão do diretor: a progressão deve ficar mais difícil.
- **Pedra Lunar:** liberada para o Minerador Especialista. Malaquita, Ébano e Stalhrim seguem fechados.
- **Catálogo:** 131 peças de tecido passaram do Curtidor para o Alfaiate e 35 cópias inativas de armaduras pesadas saíram do Curtidor.
- **Alquimista:** exige filiação à Guilda dos Alquimistas. Quem sai perde a profissão.
- **Situação:** no servidor oficial desde a v0.56.0 (26/12/2026). Falta o teste da staff.

## 2026-12-24 — Especialização única e fim do Lenhador (Claude Opus 5.6)

- O diretor decidiu que Guarda e Mensageiro ocupam a especialização e que Lenhador deixa de ser ofício. Regras no [ADR-0089](../../03-decisoes/ADR-0089-servicos-publicos-como-especializacao.md).
- Tela de Profissões refeita: 11 ofícios e 2 serviços, com história, atividades e os cinco graus de cada ofício.
- Pronto e testado em cópia limpa da v0.54.7.2, junto da entrega do [Correio](../correio/README.md). Ainda sem publicação.
- Próximo passo: publicar servidor e cliente juntos, com aviso prévio aos guardas.

## 2026-12-21 — Impacto previsto da candidata v0.54.3

Conferir os materiais após alternar entre bancada, comércio e inventário. Verificar o saldo ao reconectar depois de destruir parte de uma pilha de teste. [Teste em jogo pendente, sem implantação](../gameplay-core/README.md#candidata-v0543).

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- Raiz de Nirn silvestre comum incluída na coleta de ervas, com bolsa, alcance, reserva e entrega validados. As variantes carmesim, brilho e toco ficam fora. Itens soltos seguem bloqueados. As quatro peças de Dettlaff saíram das receitas.
- Próximo passo — Conferir uma única recompensa por coleta e a ausência das peças exclusivas na fabricação.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-20 — Correções da rodada v0.54.0
- O diretor confirmou os graus do catálogo do Ferreiro. Aço e prata começam no Adepto. Aço em placas e famílias Élficas e Falmer começam no Especialista. O Mestre segue bloqueado.
- O servidor verifica também o registro do equipamento antes de publicar e autorizar a receita. Peças de facção aguardam vínculo aprovado. Ébano e a manopla isolada de Escamado deixam o catálogo efetivo.
- A digitação nas bancadas suspende atalhos globais. O cartão do inventário usa o identificador estável do alimento e os valores de sobrevivência do servidor.
- Correções validadas em cópia local, com aceite em jogo pendente. Ver [decisão da forja](../../03-decisoes/ADR-0084-graus-do-ferreiro-na-v0540.md).

## 2026-12-20 — Reteste da base de Profissões no Servidor Local

- O bundle do Gameplay Core compilou em cópia isolada. Passaram 193 testes. Outros 63 ficaram bloqueados pela falta de três executáveis de paridade das bancadas V3. O addon local confirmou transação de inventário atômica, reenvio idempotente e persistência em ensaio isolado.
- O catálogo local resolveu 1.700 receitas e excluiu 2.225 entradas por indisponibilidade, registros ausentes ou divergência de EditorID. A interface de Profissões está no cliente, mas o backend está desativado. A ativação de teste requer as migrações do Core no banco local, o bundle e as configurações de Profissões. As ações ainda não foram realizadas no Skyrim conectado.

## 2026-12-13 — Alquimia documentada à parte

- A carreira Alquimista ganhou sistema próprio em [Alquimia](../alquimia/README.md), por decisão do usuário. A alquimia continua exclusiva do Alquimista ([ADR-0029](../../03-decisoes/ADR-0029-estacoes-por-profissao-e-bancadas-compartilhadas.md)) e usa patente, vigor e XP de Profissões.
- **Impacto:** a liquidação de vigor e XP da alquimia passa pelo host de Profissões (`003_host.patch` da Entrega Final). Mudanças na liquidação de Profissões devem considerar a Alquimia.

## 2026-12-08 — Entrega da Guarda

- Guarda por pontos ou postura, patrulhas em nove reinos e salário pelo tesouro testados no ambiente local.
- O [registro da entrega](entrega-guarda.md) reúne o ZIP, a revisão de código e o guia de integração. A integração oficial está pendente.

## 2026-12-01 — Guildas do catálogo de itens (pablo-rodrigues1 / Claude Opus 5.5)

- **Decisão do dev:** a lista de guildas é fechada: Dawnguard, Vigilantes de Stendarr, Guilda dos Ladrões (Thieves Guild + Master Thief), Companheiros (Wolf Armor, incl. Companions Armor Redone), Colégio de Winterhold (robes/botas/capuz por nível), Irmandade Sombria (Shrouded) e Mão de Prata. Nightingale fica desativado temporariamente. Ver [ADR-0046](../../03-decisoes/ADR-0046-guildas-do-catalogo-de-profissoes.md).
- **Feito:** em `server/gameplay/professions/config/catalogo-itens/` (Ferreiro, Curtidor e Alfaiate), 358 receitas foram reclassificadas e 237 mudaram de grau. Itens de guilda vão para o grau do material e ficam desativados até haver verificação de filiação. Legião, Stormcloaks, Blades e Thalmor foram liberados no grau do material. O gerador (`regras.mjs`, `equipamento.mjs`, `build-item-catalog.mjs`) foi alinhado.
- **Requisito:** só membros da mesma guilda do item podem fabricá-lo; campo `requiredMemberships[].requirement: must-be-member` em 228 receitas.
- **Ferreiro:** 1.174 receitas, 1.041 ativas. O Aprendiz ficou só com o Ferro Reforçado (15).
- **Verificação:** invariantes do catálogo sem erro; `item-catalog-adapter` e `workshop-engine` passam. `validate-item-catalog.mjs` não rodou porque faltam os exports do houseCARL no checkout.
- **Bloqueio:** o servidor envia `membership: 'unknown'` (`world.cjs:212`). Falta um contrato de filiação com [Guildas](../guildas/README.md).
- **Próximo:** revisão cruzada; contrato de filiação; reativar os itens de guilda.

## 2026-11-30 — Impacto da Estação dos Artesãos (pablo-rodrigues1 / Claude Opus 5.5)

- **Feito:** Criado o sistema [Estação de Trabalho dos Artesãos](../estacao-artesaos/README.md). Para Artífice, Cozinheiro e Alfaiate, a oficina CEF do ADR-0039 será substituída por bancada nativa SKSE ([ADR-0044](../../03-decisoes/ADR-0044-estacoes-de-trabalho-nativas-skse-para-artesaos.md)). Catálogo do Artífice refeito ([ADR-0045](../../03-decisoes/ADR-0045-catalogo-do-artifice-v2-novato-e-aprendiz.md)); itens 2–4 do ADR-0040 revogados; mantos/golas passam ao Alfaiate.
- **Impacto:** `Artifice_*.json` e `Alfaiate_*.json` do servidor mudarão na entrega; servidor precisará de insumo com grupo de itens alternativos.

## 2026-11-29 — Ajustes de profissões na Northstar, servidor local de teste (pablo-rodrigues1 / Claude Opus 5.5)

- **Feito:** registradas no Acervo as decisões do dev tomadas durante a [Northstar](../northstar/decisoes-de-gameplay.md):
  - ponte das profissões nas 5 profissões artesãs, com lista nativa e oficina CEF de receita única; 64 receitas de Cozinheiro sem estação indisponíveis — [ADR-0039](../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md);
  - catálogo do Artífice (picaretas compartilhadas, forcados, bolsa, tochas), Atadura de Linho do Alfaiate com exceção de preparo, carvão pelo Minerador e picareta nórdica só no Ferreiro Mestre — [ADR-0040](../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md);
  - Herbalista com 107 plantas botânicas — [ADR-0041](../../03-decisoes/ADR-0041-herbalista-governa-as-plantas-botanicas.md).
  - Corrigido o conflito de documentação: `coleta.md` e `catalogo-e-progressao.md` diziam enxada; a ferramenta do Fazendeiro é o forcado desde a v0.47.0.
- **Verificação:** no servidor local, suíte unitária de profissões 66/66 e teste PostgreSQL do Herbalista 2/2. Em jogo: Ferreiro (catálogo e oficina) e Minerador validados pelo dev; o resto não.
- **Próximo:** reteste do dev nas oficinas e na coleta de ervas; levar ao servidor oficial com a Northstar.
- **Bloqueios:** nenhum.

## 2026-11-24 — Correções da staff no servidor oficial, release v0.47.0 (pablo-rodrigues1 / Claude Opus 5.5)

- **Feito:** Implementada no `aetherius-server`/`aetherius-client` a lista de correções da staff de 20/11 e publicadas as releases Server/Client v0.47.0, UI CORE 1.20.0 e COMPATIBILIDADE 2.16.0.
  - Estações por profissão e bancadas compartilhadas (Forja/Curtume) — [ADR-0029](../../03-decisoes/ADR-0029-estacoes-por-profissao-e-bancadas-compartilhadas.md).
  - Fundição do Minerador como serviço próprio, 3 de cada minério por lingote — [ADR-0030](../../03-decisoes/ADR-0030-fundicao-do-minerador-fora-do-governador.md).
  - Fazendas (13, por raio), ferramenta = forcado, pools fixa/regional/rotação/importação por posse em `farm-pools.json` — [ADR-0031](../../03-decisoes/ADR-0031-pools-do-fazendeiro-por-posse.md).
  - Troca de profissão pelo jogador (zera XP/grau; recusada com carreira suspensa); Encantador atribuível pela staff.
  - Coleta animada (picareta, ajoelhar, `IdleHoe`); colheita de plantas decidida só pelo servidor; alcance do herbalismo 300.
  - UI: oficinas no tema padrão (véu 12% + moldura 73%), Alquimia sem desfoque, oficina desmontada corretamente.
  - Nomes com acento (UTF-8 com fallback windows-1252) no inventário e no refino.
- **Verificação:** testes de profissões (unit 64, contract 60), painel, fundição simulada; `tsc` completo do servidor e do client; builds da main reproduziram os artefatos da v0.46.0. Boot na VPS: `0 com falha`, refino, fundição e governador `active` ligados.
- **Revisão:** Gemini 4 Neon, duas rodadas (5 altos e 6 médios corrigidos; depois 2 ressalvas corrigidas). Pools do Fazendeiro sem revisão cruzada (cota esgotada).
- **Próximo:** teste em jogo no servidor oficial; revisão cruzada das pools; testes automatizados de craft em bancada compartilhada e de fazenda multi-cultura; confirmar Brighthorn em Falkreath.
- **Bloqueios:** nenhum.
- Detalhes técnicos: [`docs/mechanics/PROFISSOES_SERVIDOR_V0.47.0.md`](https://github.com/pablo-rodrigues1/AetheriusGameplayCore/blob/main/docs/mechanics/PROFISSOES_SERVIDOR_V0.47.0.md) no GameplayCore.

## 2026-11-18 — Consolidação no Acervo Aetherius (Gemini)

- **Feito:** Documentação completa dos cinco módulos de profissões do `AetheriusGameplayCore` (`profession-system`, `gathering-system`, `crafting-system`, `refinement-system`, `enchantment-system`), receitas de kits de manutenção (`durability-system`), política de balanceamento configurável e migrations `0013`/`0014` estruturada em `02-sistemas/profissoes/`. Criados guias didáticos para a Staff em `07-guia-da-staff/profissoes/` e atualizados `INDICE.md`, `02-sistemas/README.md`, `07-guia-da-staff/progresso.md`, `07-guia-da-staff/glossario.md` e `04-historico/CHANGELOG.md`.
- **Próximo:** Acompanhar implantação da nova interface CEF de profissões e futura implementação dos módulos no Core / integração no servidor oficial.
- **Bloqueios:** Nenhum para documentação; implementação funcional no Core permanece planejada.

## 2026-11-14 — SYNC-1114 no GameplayCore (mercurius17 / Claude Opus 5.5)

- **Feito:** Trazidas de `server/gameplay/core` do `aetherius-server` (v0.37.0) para o Core as migrations `0013_gc_professions_uuid_v2.sql` e `0014_gc_profession_world.sql`, o suporte a chaves `character:<uuid>` com lock próprio e o export `professionPersistence` em `runtime/src/index.ts`.
- **Ficou de fora:** `export * as professionApi from '../../../professions/src/index.ts'`, pois o módulo executor `server/gameplay/professions` vive fora do Core no servidor.
- **Pendência:** Alinhar fim de linha (LF vs CRLF) da `0013` entre servidor e Core. Ver [ADR-0002](../../03-decisoes/ADR-0002-sincronizacao-dos-cores-com-os-repositorios-oficiais.md).

## 2026-10-23 — Receitas de kits de manutenção e auditoria de materiais (pablo-rodrigues1)

- **Feito:** Kits de manutenção ajustados para **50 cargas** no `durability-system` (máximo 100 por material/tipo) e documentadas as receitas para futura integração ao `crafting-system` (`KIT_RECIPES_AND_BALANCE.md` e `ITEM_RECIPE_CATALOG_AND_HOUSECARL.md`): `2 lingotes + 3 tiras` (armas), `2 lingotes + 2 couros + 2 tiras` (armaduras metálicas) e `6 couros + 3 tiras` (couro/pele). Incluída exigência de relatório completo de equipamentos `WEAP`/`ARMO` sem material identificado (`UNRESOLVED_MATERIAL`) na futura varredura de load order.
- **Próximo:** Implementar varredura Housecarl para resolução de `StableFormKey` e habilitar receitas apenas quando os ingredientes estiverem validados.

## 2026-10-14 — Persistência do refino em combate (pablo-rodrigues1)

- **Feito:** Esclarecido em `modules/refinement-system/README.md` que o tier de refino (`Tier I/II/III`) é atributo permanente da instância, aplicado em **todos** os golpes/defesas físicas pertinentes sem consumo ou regressão em combate; regressão ocorre apenas por falha total em tentativa de refino.

## 2026-10-06 — Unificação de Cervejeiro no Cozinheiro (mercurius17)

- **Feito:** Removido o identificador isolado `brewer`; todo o escopo de bebidas, fermentação, vinhos, hidroméis e Skooma ilegal (Mestre, sem bônus de preservação/duplicação) foi incorporado à profissão **Cozinheiro**.

## 2026-10-05 — Base documental de Profissões, Coleta, Artesanato, Refino e Balanceamento

- **Feito:** Publicados no `AetheriusGameplayCore` os documentos normativos de `profession-system`, `gathering-system`, `crafting-system`, `refinement-system`, `enchantment-system` (placeholder fora da Alpha) e a política transversal `AETHERIUS_BALANCE_CONFIGURATION_POLICY.md`, incluindo a regra de penalidade progressiva de Vigor para artesãos produzindo receitas abaixo do próprio rank (`1,00x` a `4,00x`) e a filosofia de crafting-base tolerante com risco concentrado no refino.
