---
titulo: Comércios derivado do Residências de Mirak - laboratório privado
tipo: referencia
status: ativo
fase: em-teste
responsaveis: [Melekyy]
atualizado: 2026-12-02
tags: [comercio, privado, residencias, funcionarios]
relacionados: [comercio-empresas-e-profissoes.md, diario.md, ../residencias/README.md, ../governos/README.md]
---

# Comércios — implementação privada de testes

Derivado do **Residências 0.5.3 de Mirak / eksmurf**, commit `180c414e3ea7d5cb345a72631e416325320188c8`. O código residencial original em `references/aetherius-residencias` permanece sem alterações. O arquivo `PROVENIENCIA.json` identifica os arquivos de origem.

Documentação: [Acervo Aetherius](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/tree/main/02-sistemas/expansao-dos-paineis). Código e dados comerciais são independentes dos residenciais; esta entrega é local, sem repositório próprio publicado.

## Base confirmada para testes

- Um titular administra seu estabelecimento pelo módulo **Comércios** da interface Northstar.
- Até **cinco funcionários**, localizados por ID ou nome exato. Apenas o titular cadastra e remove.
- Cada funcionário recebe acesso ao estoque individualmente. Todos os cinco podem receber essa permissão; não existe categoria familiar ou limite familiar de dois.
- A porta pública libera a entrada de terceiros, sem liberar o estoque. A saída permanece disponível após revogação.
- Conta, personagem e sessão são conferidos no servidor. Revisão antiga é recusada. Repetir o mesmo pedido retorna o recibo anterior.
- Nenhuma profissão, receita ou graduação é concedida pela propriedade ou pelo vínculo.
- **Imposto comercial e salários automáticos desativados**, conforme confirmação do usuário. Não se aplicam parcelas residenciais de 15 dias, suspensão ou retomada residencial.
- Compra/revenda/visitas comerciais ficam indisponíveis nesta primeira configuração de gestão. A propriedade de teste foi atribuída diretamente, sem movimentar dinheiro.

## Instalação privada

O adaptador `integrations/residences-private/commerces.cjs` utiliza a identidade e a conexão PostgreSQL do laboratório. Aplica tabelas `aetherius_commerces` e `aetherius_commerce_*`, recibos separados e trava de instância própria. O módulo residencial conserva `aetherius_residences` e suas regras de IPTU.

O piloto comercial é a **Bannered Mare, Whiterun**. A porta de entrada/saída, interior e armazenamentos são extraídos dos registros do Skyrim, não de coordenadas inventadas. O titular privado de teste é o perfil 1. A residência de teste é Breezehome; a Casa política de teste é a de Solitude. São três cadastros independentes.

## Testes

`tests/employees.test.cjs`: sete testes aprovados em PostgreSQL real, incluindo sexto funcionário recusado, estoque para cinco, revogação de chave, bloqueio de terceiros, revisão antiga, isolamento residencial e recibo idempotente. O teste usa esquema temporário e o remove ao terminar.

Para executar, defina `COMMERCES_TEST_CONFIG` com o caminho das credenciais **locais de teste** e execute `node --test comercios/tests/employees.test.cjs`. Nunca publique essas credenciais.

Testes automatizados e carga do módulo não substituem a validação visual no Skyrim nem o ensaio com dois jogadores humanos.
