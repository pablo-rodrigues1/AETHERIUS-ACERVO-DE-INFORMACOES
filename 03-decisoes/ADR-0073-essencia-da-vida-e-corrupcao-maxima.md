---
titulo: ADR-0073 — Essência da Vida e efeitos de corrupção máxima
tipo: decisao
status: aceito
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-12
tags: [adr, sobrenatural, essencia-da-vida, corrupcao, permadeath]
relacionados: [../02-sistemas/corrupcao-sobrenatural/README.md]
---

# ADR-0073 — Essência da Vida e efeitos de corrupção máxima

## Contexto
O sobrenatural não tinha custo mecânico de morte entre jogadores, e a corrupção do mapa não mudava o mundo. O usuário pediu duas coisas:
- uma reserva finita de vidas com PD no fim;
- efeitos de clima e de regras nas holds com corrupção máxima.

## Decisão
- **Essência por categoria:** comum 20, caçador 10, sobrenatural 5. Ela só se perde entre jogadores, nas regras do [README](../02-sistemas/corrupcao-sobrenatural/README.md).
- **Estado de cada um:** é capturado no **golpe letal**. A confirmação da morte, até 180 s depois, não reavalia nada, para que ninguém possa segurar a queda e escapar.
- **Feitiços e invocações:** contam pelo autor, quando o servidor o confirma. Sem autoria, não há cobrança e nada é inferido por proximidade.
- **PD com zero essências:** bloqueia o retorno do personagem, e um superadmin conclui pelo fluxo existente do painel. Não há exclusão automática por código. A staff pode cancelar uma PD pendente indevida (só superadmin) e devolver essências, sempre com auditoria.
- **Histórico:** append-only no PostgreSQL. A gravação é idempotente por morte.
- **Facções:** as keywords vêm de um contrato só no servidor, que o painel de guildas implementa. Sem esse provedor, vale o mapeamento atual das guildas.
- **Corrupção máxima:** a hold tem uma única dona, a mais recente a chegar ao máximo. Ela só troca quando outra maldição passa a atual. Os efeitos valem só dentro da hold.

## Alternativas descartadas
- **Avaliar o estado na confirmação da morte:** permitia escapar segurando a queda.
- **A última maldição com evento vira dona da hold:** o clima trocava a cada evento isolado.
- **Excluir o personagem automaticamente:** risco alto e irreversível. Ficou o bloqueio com conclusão humana.

## Consequências
- Thalmor e Mão de Prata só contam como caçadores quando o painel de guildas estiver integrado.
- O Codex ganhou os capítulos VIII (Essência da Vida) e IX (Terras Corrompidas).
