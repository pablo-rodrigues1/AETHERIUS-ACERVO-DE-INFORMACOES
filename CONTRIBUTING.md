# Contributing · Como contribuir

## English

Use a pull request against `main` for the community guides (08–20), packages, templates, examples, tools and tests. Corrections, translations, reproducible tests and compatibility reports are welcome. For changes to the staff archive (00–07), follow [REGRAS.md](REGRAS.md). Consult [security reporting](SECURITY.md) before sharing sensitive findings.

1. Start from the [project map](README.md). Check existing [issues](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/issues) for related work. Discuss breaking changes before investing in a large patch.
2. Create a focused branch in your fork. Use original examples with synthetic data. Keep private mechanics, credentials, player data and game files out of the diff and history.
3. Update English and Brazilian Portuguese guides together. For upstream behavior, link the exact revision. Separate verified behavior, design suggestions and tests still requiring the game.
4. Cover changed behavior with a regression test and update TypeScript declarations when the public API changes. Run the checks below with Node.js 22.14+ from the repository root.
5. Explain the use case, compatibility impact, commands run and any checks skipped. Submit only work you may share under the applicable [license terms](LICENSING.md). Follow the [code of conduct](CODE_OF_CONDUCT.md).

## Português

Envie um pull request para `main` ao alterar guias comunitários (08–20), pacotes, modelos, exemplos, ferramentas ou testes. Correções, traduções, testes reproduzíveis e relatos de compatibilidade são bem-vindos. Para o acervo da staff (00–07), siga [REGRAS.md](REGRAS.md). Antes de compartilhar informações sensíveis, consulte a [política de segurança](SECURITY.md).

1. Comece pelo [mapa do projeto](README.md). Confira as [issues existentes](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/issues). Discuta mudanças incompatíveis antes de investir em uma alteração extensa.
2. Crie uma branch no seu fork para uma finalidade específica. Use exemplos originais e dados fictícios. Mantenha mecânicas privadas, credenciais, dados de jogadores e arquivos do jogo fora das alterações e do histórico.
3. Mantenha os guias em inglês e português brasileiro equivalentes. Ao descrever um comportamento externo, indique a revisão consultada. Distinga fatos verificados, sugestões de arquitetura e validações que ainda dependem do jogo.
4. Cubra mudanças de comportamento com testes de regressão e atualize as declarações TypeScript se a API pública mudar. Rode os comandos abaixo na raiz com Node.js 22.14+.
5. Relate o caso de uso, o impacto na compatibilidade, os comandos executados e as verificações pendentes. Envie somente material que possa compartilhar nos [termos aplicáveis](LICENSING.md). Siga o [código de conduta](CODE_OF_CONDUCT.md).

## Local checks · Verificações locais

```sh
npm run verify
npm run pack:check
```

Local checks cover repository consistency, automated tests and package contents. Record game tests separately.

As verificações locais cobrem a consistência do repositório, os testes automatizados e o conteúdo dos pacotes. Registre os testes em jogo separadamente.
