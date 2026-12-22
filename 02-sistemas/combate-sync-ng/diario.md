---
titulo: Diário da Sincronização de Combate NG
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-21
tags: [diario, combate]
relacionados: [README.md]
---

# Diário da Sincronização de Combate NG

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-21 — Impacto previsto da candidata v0.54.3

Conferir com dois jogadores se um golpe válido interrompe o retorno e se a reação após a troca do responsável pela IA aparece nas duas telas. [Teste em jogo pendente, sem implantação](../gameplay-core/README.md#candidata-v0543).

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- O Terror aplica fator 0,8 à armadura e à resistência a dano por 10 s no cálculo do servidor. B4.2 cobra vigor de parkour por evento aceito, com limitação se o cliente omitir a manobra.
- Próximo passo — Medir a defesa antes, durante e depois do uivo e o vigor em primeira e terceira pessoa.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-06 (pablo-rodrigues1 / Claude, com agentes GPT-Sol 6.2, Gemini Neon e Claude Opus)
- **Feito:** investigação revisada contra o código oficial. Entrega 1 (C1–C8) implementada, revisada (23 problemas corrigidos) e compilada em Release com VS 2022 (`MpClientPlugin.dll`, `scam_native.node`, bundle do cliente); testes unitários SyncNG com 209 asserções em 17 casos aprovados. Entrega 2 cumulativa: C9 (combo determinístico) implementado e revisado (15 problemas corrigidos); C10 (AMR e deslize do TDM) implementado, com a revisão em andamento.
- **Próximo:** concluir a revisão do C10, compilar a Entrega 2 e entregar ao dev integrador; testar primeiro a Entrega 1 no servidor.
- **Bloqueios:** nenhum teste em execução é possível neste ambiente; a DLL `AetheriusSyncTap` depende de CommonLibSSE-NG e dos headers OAR/SCAR no ambiente de build oficial.
- **Decisões:** [ADR-0058](../../03-decisoes/ADR-0058-sincronizacao-de-combate-ng.md).
