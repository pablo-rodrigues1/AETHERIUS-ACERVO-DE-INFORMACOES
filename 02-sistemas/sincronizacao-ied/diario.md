---
titulo: Diário da Sincronização IED
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-20
tags: [ied, sincronizacao, diario]
relacionados: [README.md, investigacao-2026-12-08.md]
---

# Diário — Sincronização IED

## Resumo
Registro da investigação inicial e do bloqueio da recompilação nativa. A implementação permanece pendente.

## 2026-12-20 — Impacto a verificar na v0.54.0 (Codex)

- B2 reconcilia a mochila e as preferências da roda por personagem. O item selecionado continua sujeito à posse no servidor.
- Próximo passo — Comparar equipamento visto por dois jogadores após reconectar e trocar de personagem.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-08 — Encerramento da investigação com bloqueio (Codex)
- **Feito:** identificados runtime 1.6.1170, SKSE 2.2.6, IED 1.7.4 e preset 2.8.4; houseCARL confirmou provedores efetivos e XPMSSE. Auditoria reproduzível gerou hashes, 62 entradas Player e referências de plugins. Mapeados coletores, identidade, UI e canais multiplayer existentes.
- **Feito:** sugestão do usuário `ryobg/sse-imgui` examinada; inclui ImGui 1.84 WIP e não substitui a integração do IED, cujo log anuncia 1.90.1 WIP. Cópia comunitária de sse-build-resources carece de 49 headers exigidos. MSBuild falhou antes de produzir DLL.
- **Achados anteriores à implementação:** log real informa falha no DefaultConfig e versão 1.7.4 com hash upstream de versão 1.7.3. Poções não exigem favorito; bolsas de ouro têm kIgnorePlayer, o que exige cuidado ao aplicar política Player remota.
- **Próximo:** recuperar dependências compatíveis e reproduzir build original carregável; depois resolver preset efetivo e implementar integração.
- **Bloqueios:** biblioteca nativa completa indisponível; usuário confirmou não ter acesso. Sem DLL adaptada, alterações oficiais, implantação, aceite multiplayer ou benchmark.
- **Decisões:** [ADR-0068](../../03-decisoes/ADR-0068-build-fiel-e-politica-visual-ied.md); [investigação](investigacao-2026-12-08.md).

## 2026-12-08 — Início (Codex)
- **Feito:** lida a demanda Aetherius_IED_Sincronizacao e o Acervo; iniciada investigação sobre instalação real e fontes oficiais.
- **Próximo:** identificar versões, preset, identidade remota e dependências antes de alterar código.
- **Bloqueios:** build ainda não reproduzido.
