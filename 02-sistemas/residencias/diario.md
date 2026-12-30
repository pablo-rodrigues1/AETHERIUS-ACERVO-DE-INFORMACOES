---
titulo: Diário de Residências e IPTU
tipo: historico
status: ativo
responsaveis: []
atualizado: 2026-12-30
tags: [aetherius]
relacionados: []
---

# Diário de Residências e IPTU

## 2026-12-30 — Baús, convites e limites na v0.60.0 (Claude Opus 5.6)

- **Baús:** ao registrar um imóvel, os baús são esvaziados uma única vez e não recebem mais itens originais do jogo. Imóveis já registrados não são esvaziados.
- **Convites:** funcionário e familiar só entram depois de aceitar, em TAB → Propriedades → Convites. Valem 24 horas, com até 5 pendentes por imóvel, e funcionam com a pessoa desconectada. Visitante continua entrando direto.
- **Limites:** até 2 comércios como funcionário e 2 residências como familiar. Imóveis próprios não contam. Quem já passava do limite não perde nada.
- **Cancelamento automático:** venda, troca de dono, PD e banimento.
- **Situação:** no servidor oficial. Falta testar com duas contas.

## 2026-12-24 — Comércios e nova tela de Propriedades na próxima versão (Claude Opus 5.6)

- **Feito:** entrega de Residências e Comércios auditada, corrigida e integrada. A tela foi refeita no padrão visual de Classes e do Mensageiro.
- **Regra nova:** com Comércios ligado, comprar uma casa nova também exige sete dias de cidadania. Quem já tem casa não perde nada.
- **Ativação prevista:** primeiro sem vendas. As vendas abrem depois do teste com duas contas.
- **Testado:** 19 testes automáticos com banco de laboratório.
- **Situação:** montado no servidor local. Sem teste em jogo e sem publicação.

## 2026-12-20 — Impacto a verificar na v0.54.0 (Codex)

- Mudanças no foco da interface compartilhada exigem verificar o retorno dos comandos após trocar de painel.
- Próximo passo — Conferir abertura e fechamento de Propriedades após usar outra aba.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-20 — Propriedades no Tab do Servidor Local

O Tab voltou a exibir Propriedades com Residências e Comércios. Cada operação segue para o serviço correspondente com autenticação e permissões próprias. A oferta presencial exige proximidade da entrada e uma sessão ainda válida. As atribuições automáticas de propriedade e créditos de teste saíram da inicialização local. Testes isolados cobriram identidade, oferta e permissões de acesso. Compra, revenda e IPTU aguardam conferência dentro do Skyrim.

<!-- R41-2026-12-05 -->
## 2026-12-05 — Dependência municipal R41

O adaptador de Casas permite coleta por líder/Mão/Responsável da Moeda da cidade física, inclusive Casas Menores, com revalidação transacional e crédito no inventário. Nenhuma alteração foi feita no repositório oficial de Residências nesta rodada. [Contrato e homologação](../expansao-dos-paineis/replicacao-publica-r41.md). Comércios mantém recibos/tabelas próprios e alimenta uma lista somente de leitura no Território.

<!-- R40-2026-12-05 -->
## 2026-12-05 — Impacto visual R40

Tema compartilhado de painéis arredondados/pretos translúcidos e identidades limpas aplicado somente ao laboratório. Nenhuma fórmula de imposto, cronograma, cidadania, permissão de tesouro ou operação de imóvel foi alterada nesta revisão. [Especificação e limites](../expansao-dos-paineis/estandartes-e-tema-r40.md); integração física de bandeiras e público pendentes.

## Resumo

Histórico documental de Residências e IPTU, com a base de integração e o próximo passo.

## 2026-12-02 — Ambiente privado anterior removido e nova implantação solicitada

Remoção das instalações privadas confirmada; fontes e entregas preservados. ZIP completo de Reis/Lordes conferido com 462 aprovações e cinco pulos. O proprietário pediu em seguida novo laboratório, com Residências original e Comércios derivado com funcionários. [Registro e limites](../governos/encerramento-privado-e-entrega-2026-12-02.md).

## 2026-12-01 — Integração privada pelo lado de Casas

Melekyy conectou a ponte de Casas ao PostgreSQL real e ao módulo original de Residências, sem editar suas fontes. Coleta na porta entrega ao inventário do Responsável da Moeda; tesouro exige depósito separado. 31 testes SQL originais e 13 cenários nativos/SQL aprovados; no servidor principal, 500 recolhidos sem repetição. Piloto fictício em Breezehome, compras desativadas. Não é homologação pública de Residências. [Detalhes](../governos/iptu-privado-r24.md).

## 2026-11-15, impacto do planejamento COMÉRCIO (koy / Codex)

- **Referência:** [empresas, profissões e imposto comercial](../expansao-dos-paineis/comercio-empresas-e-profissoes.md), aprovado pelo usuário após revisão e confirmação de publicação.
- **Impacto em Residência:** O COMÉRCIO usará Residência como referência de cadastro, titularidade e acesso. O texto não copia o IPTU de 15 dias, a alíquota ou as penalidades residenciais; não altera a revisão 0.5.3 nem direitos existentes.
- **Próximo:** combinar os contratos e responsáveis antes da implementação; esta entrada registra uma dependência de planejamento.
- **Bloqueios:** nenhum para a referência documental; sem alteração da fase de implantação do sistema.

## 2026-11-14

Registrada a entrega **0.5.3** no acervo. Compra, acesso, revenda e imposto das propriedades residenciais. A revisão instalada continua a confirmar pela equipe oficial.

Próximo passo: Homologar portas, recolhimento e adaptadores da visita e da venda instantânea.

[Documentação do sistema](README.md)

## 2026-12-02 — Reconstrução privada e Comércios (Melekyy / Codex)

- Autorizada pelo usuário a nova instalação privada após a remoção anterior. Original Steam/Aetherius preservado.
- Comércios usará como base Residências 0.5.3 de Mirak (eksmurf), em cópia independente, com funcionários. Planejamento de koy/ADR-0005 preservado.
- Iniciada recuperação dos módulos disponíveis. Loja e Painel ADM retornam acesso indisponível; não há comprovação de restauração integral ou de teste humano nesta etapa.
- Regras comerciais ainda indefinidas não herdarão automaticamente o IPTU residencial.

## 2026-12-02 — Laboratório reconstruído e Comércios inicial (Melekyy / Codex)

- Novo servidor isolado iniciado com Casas/Bancos, Residências e Comércios; morte, social, roubo, bolsa, murais, Tendas, Guildas, transformações e sincronização carregados no primeiro boot completo. Isso não altera o servidor público.
- Comércios deriva de Residências 0.5.3 de Mirak/eksmurf, com cinco funcionários e acesso individual ao estoque. Imposto/salário automático desativados por confirmação do usuário. Sete testes comerciais e 31 testes SQL residenciais aprovados; fonte residencial intacta.
- Preparadas Casa de Solitude, Casa Menor de Dragon Bridge, Breezehome e Bannered Mare como cadastros independentes.
- Criado inicializador privado. Cliente abriu a tela de carregamento, mas caiu em AnimatedInteractions.dll; componente opcional desativado apenas no privado, nova abertura em andamento. Não declarar homologação em jogo ou com dois jogadores.
- Loja e Painel ADM indisponíveis nos repositórios consultados. GameplayCore consultado; sua implantação completa depende dos contratos nativos do fork oficial, não comprovados neste laboratório.
- Detalhes: [Comércios privado](../expansao-dos-paineis/comercios-privado-2026-12-02.md).
