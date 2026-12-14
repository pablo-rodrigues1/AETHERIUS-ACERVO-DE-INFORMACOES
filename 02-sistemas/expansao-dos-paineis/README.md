---
titulo: Expansão dos painéis
tipo: sistema
status: ativo
responsaveis: [koy]
atualizado: 2026-12-14
tags: [expansao-dos-paineis]
relacionados: [comercio-empresas-e-profissoes.md, ../../03-decisoes/ADR-0005-comercio-empresas-e-profissoes.md]
fase: em-desenvolvimento
repositorio: null
depende_de: [../residencias/README.md, ../governos/README.md, ../painel-adm/README.md, ../gameplay-core/README.md]
---

# Expansão dos painéis

**14/12 — R67:** veja a [integração de bancos, murais e estandartes em Governos](../governos/integracao-skymp-r67.md) e a [regra de banco por mandato](../../03-decisoes/ADR-0083-banco-por-mandato-r67.md). A remoção do mastro mantém cinco minutos.

**13/12 — R62 instalada no privado:** textura das costas recebe trama, desgaste e relevo dos mastros; corrigidas faces invertidas e pontas abertas dos varões. 36 testes e verificações dos NIF aprovados. Cinco arquivos instalados com backup e hashes; seis arquivos protegidos preservados, incluindo vento R61.1 e física. Servidor reiniciado com autorização; aparência no Skyrim após reabrir e dois clientes ainda pendentes. [Detalhes R62](costas-e-varoes-r62.md).

## 2026-12-13 — R61 privada: tecido e mastro

**13/12 — R61 instalada no privado:** tecido tramado, relevo nas bandeiras de chão/cidade e cinco escolhas de rasgos só para mastros. Guildas inteiras e costas preservadas. 47 testes de Casas, 20 de UI de Guildas e conferência estrutural do NIF aprovados; 20 arquivos instalados com backup e hashes, servidor reiniciado com autorização. Vento no Skyrim, desempenho e dois clientes reais ainda pendentes. [Detalhes](tecido-e-mastro-r61.md).

Preservadas as correções recentes de portas, filtro de mundo/célula e ordem dos plugins. Nenhuma alteração fiscal, de inventário, cargos ou sedes. O colisor e os mapas de relevo foram verificados fora do jogo; instalação não equivale a aceite visual. [Decisão](../../03-decisoes/ADR-0074-tecido-e-rasgos-dos-estandartes.md).

<!-- R41-2026-12-05 -->
**Estado atual R41:** [regras do laboratório](regras-e-integracao-r41.md) e [replicação pública](replicacao-publica-r41.md). Permissões/território/UI aplicados no privado; parte física e mapa nativo ainda não concluídos. Planejamento comercial de koy permanece separado das regras de teste do laboratório.

<!-- R40-2026-12-05 -->
**Laboratório R40:** [tema e estandartes](estandartes-e-tema-r40.md) aplicados no privado, com coleção vetorial limpa e editor restrito a Rei/Lorde/Mão. O planejamento comercial geral abaixo continua separado da implementação do laboratório. Mastro e estandarte nas costas aguardam renderizador nativo/FSMP e homologação. [Replicação pública](replicacao-publica-r40.md).

## Resumo

Cinco frentes para bancos, comércios, quartos, portões e ritual de coleta, complementadas pelo modelo aprovado do sistema COMÉRCIO: empresas, profissões, salários e imposto mensal.

## Onde está o código

As especificações desta pasta reproduzem o pacote de planejamento, **revisão 3 de 13/11**. A implementação pertence aos painéis de destino identificados em cada projeto. Em 15/11/2026, koy aprovou o [modelo COMÉRCIO](comercio-empresas-e-profissoes.md), registrado no [ADR-0005](../../03-decisoes/ADR-0005-comercio-empresas-e-profissoes.md), como complemento de planejamento; nenhuma implementação foi entregue nesta publicação.

## Projetos

| Projeto | Condição principal |
|---|---|
| [Banco de Cyrodiil](bancos-e-adm.md) | Somente o Rei habilitado pelo ADM contrata empréstimo. Juros e dívida recaem sobre a conta institucional. |
| [COMÉRCIO: empresas e profissões](comercio-empresas-e-profissoes.md) | Estabelecimentos adquiríveis, contratação, salários e imposto mensal; valores e regras operacionais pendentes. |
| [Alocar Comércio](alocar-comercio.md) | Cadastrar interiores e seus acessos antes de delegar portas ao responsável. |
| [Portões da cidade](portoes-da-cidade.md) | Rei e Lorde controlam portões dentro da própria jurisdição. |
| [Comércios e quartos](comercios-e-quartos.md) | O hóspede pode operar a fechadura e o baú durante o aluguel. |
| [Ritual de coleta](ritual-de-coleta.md) | O Rei inicia a preparação com materiais, mago, alquimista e membro do clã Companion. O efeito é temporário e territorial. |

## Contratos compartilhados

O servidor determina identidade, cargo, jurisdição e validade das delegações. Portas e baús precisam de um único responsável por decidir o acesso. Pagamentos, entregas e efeitos no jogo devem ter recibos que permitam recuperar uma operação interrompida. Cada projeto especifica os cenários de aceite e as escolhas ainda em aberto.

O cadastro comercial precede o aluguel. O levantamento de portões é independente dos castelos. A afiliação da cidade ao reino pertence à etapa futura do ritual.

## Diário

[Histórico da entrega e pendências](diario.md)


## Laboratório privado — atualização 03/12/2026

[Comércios 0.3.0 derivado de Residências](comercios-privado-2026-12-02.md) foi instalado apenas no laboratório: cinco funcionários, IPTU e revenda da base, compra com cidadania real de sete dias, função de seleção para ADM externo e apresentação Northstar. Não substitui o modelo oficial planejado por koy. Cliente humano, integração ADM e homologação pública pendentes.

**13/12 — R61.1 instalada e retestada:** corrigida a DLL de vento, com backup e troca após fechamento do Skyrim autorizado pelo solicitante. Servidor permaneceu ativo. Build nativo aprovado em 25 verificações e 5.702.400 posições calculadas. No cliente real reconectado, 10 amostras/240 posições de ossos confirmaram costura central fixa, limite dianteiro e movimento das laterais. Texturas R5 foram aplicadas ao mastro e às bandeiras próximas. Sem crash observado no intervalo. Cliques da aba Rasgos no Skyrim continuam pendentes: ferramenta de Windows interrompida por entrada física/janela minimizada; não confundir com aprovação dos testes de navegador. Dois clientes e desempenho prolongado também pendentes.
