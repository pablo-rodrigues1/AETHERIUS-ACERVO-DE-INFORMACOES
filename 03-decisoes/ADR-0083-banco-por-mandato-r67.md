---
titulo: Uma fixação do banco por mandato do Rei
tipo: decisao
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-14
tags: [governos, bancos, sucessao]
relacionados: [../02-sistemas/governos/integracao-skymp-r67.md, ADR-0047-casas-r23-bancos-e-sucessao.md]
decisao: aceito
substitui: null
---

# ADR-0083 — Uma fixação do banco por mandato do Rei

A Staff preserva o ID da Casa na sucessão. O Rei escolhe o ponto em Banco do reino e confirma uma vez por mandato. O servidor valida o titular, lê sua posição e registra o vínculo com o mandato e uma nova revisão. A mudança do titular libera exatamente uma escolha para o sucessor. Até confirmar, ele e os clientes continuam usando o ponto atual.

O ato de fixar invalida sessões da agência no ponto anterior e distribui a posição atualizada. A agência mantém ID, cofre, saldo e tesouro. Registros anteriores sem dados de mandato permanecem vinculados à agência. A revisão complementa o ADR-0047 e substitui especificamente sua regra de permanência do ponto de atendimento entre mandatos. A regra do baú de Lorde continua sendo governada pelo próprio mandato.

No público, o launcher fornece o índice pleno do plugin de estandartes. O adaptador vincula esse índice ao servidor durante a inicialização. A equipe homologa os dois clientes no mesmo manifesto antes de distribuir.
