---
titulo: Governos, Reis, Lords e castelos
tipo: sistema
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [governos, casas, bancos, northstar]
relacionados: [entrega-guarda-publica-2026-12-21/README.md, iptu-privado-r24.md, diario.md, validacao-paineis-2026-12-01.md, entrega-casas-r23.md, ../../03-decisoes/ADR-0047-casas-r23-bancos-e-sucessao.md, ../../03-decisoes/ADR-0048-iptu-privado-postgresql-e-moeda.md]
fase: em-teste
repositorio: https://github.com/eksmurf/aetherius-painel-jarl
depende_de: [../residencias/README.md, ../northstar/README.md]
---

# Governos, Reis, Lords e castelos

**Atualização 21/12 — Guarda:** [entrega para o servidor público](entrega-guarda-publica-2026-12-21/README.md), com passo a passo, sincronização e o caminho do pagamento de tributos. Pendente no desenvolvimento: modelo e física da carroça. A homologação em jogo ainda não foi feita.

**Atualização 14/12 — R67:** [Guia integrado de SkyMP](integracao-skymp-r67.md) e [matriz das nove Holds e 34 localidades](validacao-r67.md). Bancos, murais e estandartes de chão e de costas integram a mesma entrega. A validação visual no público depende do checklist.

<!-- R41-2026-12-05 -->
**Atualização 05/12 — laboratório R41:** [regras atuais](../expansao-dos-paineis/regras-e-integracao-r41.md) e [passo a passo público](../expansao-dos-paineis/replicacao-publica-r41.md). Esta revisão é posterior à remoção/reconstrução relatada abaixo. Aplicação privada preservou cadastros/saldos/inventários; física de estandartes e mapa local continuam pendentes.

## Atualização de 11/12 — digitação no banco

[Correção instalada e evidências](correcao-digitacao-banco-2026-12-11.md): conta pessoal e tesouro preservam foco/rascunho durante snapshots; consultas do Northstar mantêm o formulário editável. 14 testes e dois cenários de digitação em navegador aprovados. Aplicado com Skyrim/servidor fechados; conferência no jogo após reabrir pelo dev.

## Resumo

**02/12/2026:** ambiente privado anterior removido a pedido do proprietário; projetos preservados e nova implantação solicitada em seguida. [Entrega e estado atual](encerramento-privado-e-entrega-2026-12-02.md), [guia completo](guia-completo-reis-lordes-2026-12-02.md). As provas privadas abaixo descrevem o ambiente anterior.

Melekyy responde pelos painéis de Casas/Reis/Lords e pelo banco do reino. A [R24 privada de IPTU](iptu-privado-r24.md) conecta Residências ao PostgreSQL real e passou no gancho da porta do servidor principal. A base **Casas R23**, incluída no **SkyPaineis público R12**, é a entrega anterior, validada em servidor SkyMP nativo e navegador. O cliente Skyrim não concluiu a inicialização na rodada R23; não houve aceite visual humano na R24. Instalação pública e aceite em jogo permanecem pendentes.

## Código e precedência

O repositório [aetherius-painel-jarl](https://github.com/eksmurf/aetherius-painel-jarl) continua sendo a referência oficial documentada **ADM1 / REIS1 / TABFIX1**. A candidata SkyHouses R23 é entregue em ZIP separado: este registro não significa que seu código entrou nesse repositório ou no servidor público. [Entrega e instalação](entrega-casas-r23.md).

As regras da candidata seguem o PDF de painéis de 25/11 e os esclarecimentos posteriores do dev, consolidados no [ADR-0047](../../03-decisoes/ADR-0047-casas-r23-bancos-e-sucessao.md). O [planejamento da expansão bancária](../expansao-dos-paineis/bancos-e-adm.md) pertence a outro fluxo: a autorização administrativa adicional para empréstimos ali prevista não existe na candidata R23. Conciliar esse contrato antes de integrá-la ao público; não tratar a candidata como substituição automática do projeto planejado.

## Casas e funções

| Perfil | Acesso da candidata |
|---|---|
| Rei | Gestão da Casa Maior, Mão, guarda, Responsável da Moeda, cidadãos, território, banco e registros |
| Mão do Rei | Gestão da Casa/guarda/Moeda, território, banco e registros; não nomeia, revoga ou remove o próprio cargo de Mão |
| Juramentado | Membros/território e gestão da guarda, cargos, salários e anúncios oficiais; sem impostos ou banco |
| Responsável da Moeda | Membros/território e banco; altera taxa local, recolhe IPTU por ponte e deposita; saque só com autorização vigente da gestão |
| Membro ou cargo criado | Membros, território e saída voluntária; cargo criado não concede autoridade especial |
| Guarda comum | Apenas guarda e saída voluntária; não altera cargos ou salários |
| Lorde | Membros, cargos, Mão do Lorde, povoado, lealdade, baú e registros |
| Mão do Lorde | Membros, cargos, povoado, lealdade e registros; não nomeia o próprio cargo nem aloca o baú |
| Membro do Lorde | Membros, povoado e saída voluntária |
| Cidadão sem função | Cidadania não concede painel ou cargo |

Cada Casa tem **20 membros**, incluindo líder e auxiliares. A guarda tem **60 vagas**. Membro e guarda são exclusivos, exceto o Juramentado, que ocupa uma vaga em cada lista. Mão, Juramentado e Responsável da Moeda são únicos e incompatíveis entre si. O título especial aparece na lista de membros e bloqueia atribuição de cargo comum enquanto vigente.

Mão, Juramentado e Responsável da Moeda podem sair por conta própria; a saída remove imediatamente a autoridade. O líder transfere a liderança antes de sair. Registros indicam autor, ação, data e hora; na Casa Maior só Rei/Mão os consultam, na Menor só Lorde/Mão do Lorde.

## Banco, tesouro e tempo real

As nove agências são públicas, mas contas são individuais e separadas por agência. Saldo de Whiterun não aparece em Solitude. O tesouro pertence ao reino; transferências ocorrem presencialmente no banco, com quantidade própria separada da conta pessoal. O painel de Casas apresenta informações e ajuste de taxa.

| Item | Regra implementada |
|---|---|
| Taxa do reino | Valor inteiro em septims, 0 a 1.000.000; Rei, Mão e Responsável da Moeda alteram |
| Taxa pessoal | Cada 24 horas reais completas por conta; limitada ao saldo pessoal positivo, creditada no tesouro local |
| Cyrodiil | Taxa da hold definida somente por integração staff autorizada; debita o tesouro a cada 24 horas reais, inclusive abaixo de zero |
| Saldo devedor | Representação contábil negativa do tesouro; depósitos e taxas recebidas amortizam automaticamente |
| Salário | Valor exato definido por guarda a cada 30 minutos reais; descontado do tesouro e entregue ao inventário |
| Falta de saldo ou guarda offline | Pagamento pendente; não cria dinheiro nem duplica ao recuperar |
| Empréstimos | Somente Rei, presencialmente na agência do reino; um contrato aberto, tesouro não negativo |

Alterar taxa não reinicia nem adianta a contagem. Zero também consome o período. Dívida contábil não cria pilha negativa de Septims. Saques e salários exigem saldo disponível. Cyrodiil informativo na UI não concede edição à realeza; o painel staff externo ainda precisa ligar a autorização oficial.

| Principal | Juros fixos | Juros em septims | Total | Prazo real |
|---:|---:|---:|---:|---:|
| 15.000 | 30% | 4.500 | 19.500 | 14 dias |
| 30.000 | 40% | 12.000 | 42.000 | 21 dias |
| 60.000 | 50% | 30.000 | 90.000 | 30 dias |

O empréstimo entra no tesouro. Há quitação integral antecipada; no vencimento, o total é debitado inclusive com negativação. Não há juros compostos, parcelas ou multa adicional nessa candidata.

## Cidadania, povoado e lealdade

Somente o Rei registra ou remove cidadãos por Profile_ID. Cidadania é ilimitada e independente de Casa, guarda ou função. A compra de residência exige sete dias reais completos na hold, conferidos novamente no fechamento da compra. A [ponte de Residências](../residencias/README.md) foi testada contra o armazenamento upstream não modificado com transporte SQL simulado; não houve compra real no servidor externo.

Lorde/Mão do Lorde escolhem a lealdade a uma Casa Maior reconhecida. O primeiro juramento é imediato; mudanças seguintes exigem **15 dias reais completos**, persistidos por Casa. Trocar Lorde, reconectar ou repetir o mesmo juramento não elimina a carência. Território do Rei mostra os povoados leais, sem mudar a hold geográfica ou transferir automaticamente negócios, membros ou guarda.

## Alocação de banco e baú

- **Banco:** Rei confirma a primeira localização; fica fixa por agência, inclusive após sucessão. Painel não oferece remover ou realocar. Localizações privadas existentes continuam válidas.
- **Baú:** Lorde confirma uma alocação por mandato. Na troca real de Lorde, o sucessor recebe uma realocação do mesmo armazenamento, preservando itens e variantes. Renomear a Casa não libera movimentação. Um novo mandato de antigo titular recebe a mesma regra.
- A implementação atual tem **uma reserva por Casa Menor**, alternável entre atendimento público e privado. Dois baús separados, citados no planejamento de 28/11, não estão implementados nesta entrega.
- A ponte administrativa deve registrar a sucessão autenticada; editar o titular manualmente no arquivo não é um contrato de integração.

## Castelos e outros sistemas

A referência ADM1/REIS1/TABFIX1 cobre nove interiores e [28 pares de portas](levantamento-dos-castelos.md). Esta revisão de Casas não revalida essas portas nem os portões das cidades. Murais, Party, Trade, Bag e Tendas continuam módulos independentes; testes de distribuição não equivalem a aceite humano de todos eles.

## Atualização privada R24 de IPTU

Pagamento e coleta presencial foram aprovados no servidor principal com bonecos fictícios: 500 debitados do morador, 500 entregues ao Moeda e repetição sem duplicação. 196 testes de Casas, 31 testes PostgreSQL upstream e 13 cenários nativos/SQL. Compras seguem desativadas; não houve cliente humano. A ponte original externa foi preservada. As pendências antigas de inventário não foram recuperadas. [Instalação, piloto e limites](iptu-privado-r24.md), [ADR-0048](../../03-decisoes/ADR-0048-iptu-privado-postgresql-e-moeda.md).

## Validação e próximo passo

[Matriz e evidências](validacao-paineis-2026-12-01.md): 196 testes de Casas, 462 aprovações na distribuição, 12 perfis e 123 combinações de aba/resolução no servidor nativo isolado. Próximo: resolver a inicialização do cliente privado, observar os painéis no Skyrim, homologar dois jogadores e conectar os adaptadores oficiais de Residências/staff antes da implantação pública.

[Diário](diario.md).
