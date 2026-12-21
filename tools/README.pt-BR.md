# Leve o kit para seu projeto

[English](README.md) · [Guias](../08-getting-started/README.pt-BR.md) · [Módulos](../packages/README.pt-BR.md) · [Termos de uso](../LICENSING.md)

## Exportar uma cópia limpa

Na raiz de um clone Git confiável, com Node.js 22.14+ e Git instalados, escolha uma **pasta nova ao lado do projeto**. Confira a revisão antes de exportar.

```sh
git rev-parse HEAD
node tools/export-kit.mjs ../my-kit
cd ../my-kit
npm run verify
node templates/skymp-server-starter/demo.cjs
```

O [exportador](export-kit.mjs) lê os arquivos registrados no commit HEAD. Copia os guias 08–20, diretórios de software, configurações do pacote e do compilador e avisos de licença. Ficam de fora os registros do servidor, arquivos da staff, automações do GitHub, histórico Git e alterações locais. Ele não se conecta ao jogo nem cria repositório remoto. Abra `tools/README.pt-BR.md` na cópia. Revise o conteúdo, personalize nomes e configurações e mantenha os avisos de licença.

Use uma pasta pai local confiável, sem links simbólicos. O exportador recusa submódulos, entradas especiais, nomes ambíguos e um lote Git acima de 64 MiB. Se houver falha de gravação, a cópia pode ficar parcial. Examine-a e escolha outro destino. Um ZIP baixado não contém o histórico Git. Para exportar novamente, use um clone Git.

## Verificação

- `npm run verify` executa a [conferência de consistência](check.mjs) e `node --test`. Confere formatos, metadados do acervo, pares de tradução, arquivos dos pacotes e caminhos locais em links Markdown diretos fora de blocos de código e modelos. Não confere disponibilidade de URLs, âncoras de títulos nem definições de links por referência.
- `npm run pack:check` usa o [verificador de pacotes](check-pack.mjs) para empacotar cada módulo, comparar a lista de arquivos, instalar localmente os pacotes em uma pasta nova e testar a importação de cada um. Não executa scripts de instalação nem publica pacotes.
- Com TypeScript 5.9.3 disponível, rode `tsc -p tsconfig.json` para conferir as declarações e o [consumidor tipado](../tests/consumer.ts). A automação pode baixar a versão indicada do compilador nessa etapa. O JavaScript roda diretamente no Node.
- A compilação nativa, a conexão ao jogo e as interações entre dois jogadores reais exigem o [roteiro manual](../08-getting-started/README.pt-BR.md).

## Executar exemplos sem conexão

`npm run labs -- --list` mostra o [catálogo](../examples/README.pt-BR.md). Use `npm run labs -- patrol ruins` para selecionar dois, ou `npm run labs` para executar todos. O [executor](run-labs.mjs) só aceita nomes da lista. Cada exercício abre um processo Node local e tem 30 segundos para terminar. Um nome desconhecido encerra com código 2 antes de executar qualquer programa. Uma falha de execução encerra com código 1. O HUD usa um teste de DOM e dispensa navegador. Veja também os [novos contratos de integração](../tests/world.ts).
