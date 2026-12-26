---
titulo: Diário de Painel administrativo
tipo: historico
status: ativo
responsaveis: []
atualizado: 2026-12-26
tags: [aetherius]
relacionados: []
---

# Diário de Painel administrativo

## 2026-12-26 — Correções na v0.56.0 (Claude Opus 5.6)

- Remover Septim funciona, variantes de item aparecem separadas, reviver alcança jogadores em modo fantasma e o botão de cancelar PD está alinhado.
- **Situação:** publicado no GitHub na v0.56.0. Falta a troca no servidor oficial e o teste da staff.

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- M1 acrescenta dez peças de armadura e uma arma exclusivas da equipe no conjunto Senhor das Trevas e Baratheon. N1 afeta o nome apresentado no painel.
- Próximo passo — Verificar nome após criação e morte permanente, catálogo da equipe e ausência das peças nas receitas.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-11-24 — Profissão e Sobrenatural sempre disponíveis no F7 (v0.47.0)

- **Feito:** ações de profissão (`profession.inspect/assign/progress.set`) deixaram de depender de `ENABLE_GAMEPLAY_CORE`; profissão e Sobrenatural entram em `enabledActions` mesmo com lista restrita; aba Sobrenatural sempre visível, com o motivo quando indisponível; Encantador na lista de profissões atribuíveis. Classe não foi alterada (pedido do dev).
- **Relacionado:** [Profissões](../profissoes/diario.md).

## Resumo

Histórico documental de Painel administrativo, com a base de integração e o próximo passo.

## 2026-11-14, controle "dá e tira" após trocar aparência (kdu / Claude Opus 5.5)
- **Causa:** depois da criação de personagem o cliente segura os controles até a sessão nova da UI. Ele os desligava de novo a cada quadro e brigava com quem os religava, por até 90 s: o jogador perdia e ganhava o controle sem parar e a bússola piscava.
- **Feito:** os controles são desligados uma vez, e de novo só após cada loading. Soltam 8 s depois de o personagem recarregar. Patch do cliente em `missoes/2026-11-14-bugs-akatosh` do kdu.
- **Próximo:** testar em jogo trocando a aparência pelo painel.

## 2026-11-14

Registrada a entrega **2026.11.13.1** no acervo. Operações de staff pelo F7, auditoria, inventário, PD e registro de compras. A revisão instalada continua a confirmar pela equipe oficial.

Próximo passo: Conferir as versões do F7 e testar a consulta a compras históricas.

[Documentação do sistema](README.md)


## 2026-11-16 — impacto do Sobrenatural (Sol High)
[Transformação forçada](../sobrenatural/etapa-2-transformacao-forcada.md), candidato local `856232a`: controlador 72 h online e sequência privada chama a animação normal kdu; serviço registra stamp privado de raça confirmada e cancela concessão/personagem obsoletos durante turning. F7 ganha Forçar transformação no alvo com a autorização/auditoria existentes, sem alterar o painel oficial nem o pacote kdu original. 122 testes Node e scripts F7 passaram; revisão independente e jogo pendentes, servidor local parado.
