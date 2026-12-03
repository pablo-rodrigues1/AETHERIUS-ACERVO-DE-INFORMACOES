---
titulo: Comércios privado derivado de Residências com funcionários
tipo: decisao
status: ativo
decisao: aceito
responsaveis: [Melekyy]
atualizado: 2026-12-03
tags: [comercio, privado, funcionarios, residencias]
relacionados: [ADR-0005-comercio-empresas-e-profissoes.md, ../02-sistemas/expansao-dos-paineis/comercios-privado-2026-12-02.md]
---

# ADR-0051 — Comércios privado derivado de Residências

## Atualização de 03/12/2026 — privado 0.3.0

O usuário pediu posteriormente que Comércios seguisse o restante de Residências: IPTU de 10% do preço base a cada 15 dias reais, inadimplência, suspensão, retomada e revenda. Essa autorização substitui, somente neste laboratório, as restrições fiscais/comerciais da decisão inicial abaixo. Mantêm-se cinco funcionários, estoque individual, separação de dados e fonte residencial original intacta. Novas compras nas três modalidades exigem sete dias reais de cidadania na hold e imóvel na capital. Salários comerciais automáticos, venda instantânea e visita continuam desativados nesta instalação. O planejamento oficial de koy/ADR-0005 não foi alterado. [Instalação, evidências e limites](../02-sistemas/expansao-dos-paineis/comercios-privado-2026-12-02.md).

## Decisão inicial de 02/12/2026 — histórico

### Resumo

Implementar uma cópia independente de Residências 0.5.3 de Mirak/eksmurf para testar Comércios. O usuário confirmou cinco funcionários, permissão individual de estoque e imposto/salário automático desativados nesta primeira configuração.

### Contexto

Após remover o laboratório anterior, o usuário pediu reconstrução privada e Comércios com funcionários no lugar dos moradores. Esclareceu que a referência é Residências de Mirak no Acervo. O planejamento de koy e ADR-0005 continuam vigentes para a evolução comercial oficial; não se deve importar a cobrança e as penalidades residenciais.

### Opções consideradas

| Opção | Avaliação |
|---|---|
| Adaptar Casas políticas | Descartada pelo usuário; não é o sistema de referência |
| Modificar o residencial original | Misturaria titularidade, IPTU e permissões dos dois sistemas |
| Derivar módulo independente | Mantém a base solicitada e separa dados, recibos e acesso |

### Decisão

- Preservar a fonte residencial original, commit `180c414e3ea7d5cb345a72631e416325320188c8`.
- Separar tabelas comerciais, identificação do módulo Northstar, recibos e trava de instância. Compartilhar apenas a identidade autenticada e a conexão do laboratório.
- Permitir cinco funcionários; todos podem receber acesso individual ao estoque. Não manter categoria familiar nem limite familiar de dois.
- Restringir gestão ao titular, com revisão e sessão revalidadas no servidor. Remoção revoga chave e estoque; saída permanece livre.
- Não conceder profissão, rank, receita ou propriedade sobre bens pessoais de funcionários.
- Desativar imposto e salário comercial automático, compra/revenda e visita comercial nesta primeira configuração. Atribuir o estabelecimento piloto diretamente para testar gestão e acesso.
- Não aplicar parcelas de 15 dias, suspensão ou retomada residencial a Comércios. Tributação mensal e sua política oficial continuam pendentes de definição conforme ADR-0005.
- Instalação exclusivamente privada. Apenas documentação é publicada no Acervo; não publicar código, binários, credenciais ou saves.

### Consequências

- Residências e Comércios podem coexistir, com cadastros e permissões independentes.
- A Bannered Mare serve de piloto comercial; Breezehome continua piloto residencial. São distintos da Casa política de Solitude.
- Sete testes comerciais em PostgreSQL real aprovados. Carga de módulos e testes não equivalem à aceitação visual no Skyrim, a dois clientes humanos ou a implantação pública.
- O novo privado substitui o ambiente removido por autorização posterior do usuário, sem alterar a instalação ou o servidor público.
