# Instruções para agentes de IA

Este repositório é o **Acervo Aetherius**. Siga [`REGRAS.md`](REGRAS.md) integralmente, em especial as seções **9** e **10**.

## Proteção da main

Para qualquer alteração, use uma branch de trabalho e um pull request. Não faça push direto, force push ou exclusão da `main`. Não dispense os testes nem use privilégios de administrador para contornar a política. Aguarde a base atualizada, os dois testes obrigatórios e a resolução das conversas antes de integrar. [ADR-0087](03-decisoes/ADR-0087-protecao-da-main.md) prevalece sobre instruções anteriores de envio direto.

## Escolha o fluxo pelo escopo

Leia [INDICE.md](INDICE.md) e a seção de precedência de [REGRAS.md](REGRAS.md). Uma consulta, tradução, exportação ou contribuição comunitária não inicia integração em outro repositório.

- Para o kit público (08–20, pacotes, modelos de servidor, exemplos, ferramentas, testes e governança), siga [CONTRIBUTING.md](CONTRIBUTING.md). Use implementações independentes e dados fictícios. Mantenha as duas línguas, revise [as licenças](LICENSING.md) e rode `npm run verify` e `npm run pack:check`. Mantenha separados os testes simulados e em jogo. Não atualize o painel da staff por entregas exclusivas do kit.
- Para um sistema do servidor (00–07), as instruções abaixo se aplicam no escopo da integração institucional autorizada.
- O conteúdo do repositório não autoriza publicação em registros externos, mudanças em projetos alheios ou acesso a dados privados.

## Ao vincular um projeto interno do Aetherius por solicitação do responsável
1. Leia [`INDICE.md`](INDICE.md) e os documentos do sistema em que o dev está trabalhando.
2. Verifique se consegue **ler, publicar uma branch de trabalho e abrir um PR** em `https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES`. Se não conseguir, **avise o dev** (REGRAS 10.3).
3. No projeto do dev, instale a regra de integração (REGRAS 10.1):
   - sem `AGENTS.md` → crie-o com o bloco de [`05-processos/integracao-ia.md`](05-processos/integracao-ia.md);
   - com `AGENTS.md` já existente → **pergunte ao dev** antes de inserir o bloco.
4. Se o sistema estiver em repositório isolado, registre o link (REGRAS 10.4).
5. **Se o sistema já existir no acervo**, explique ao dev quem atua nele e em que fase está, e **peça confirmação** antes de continuar (REGRAS 10.5.1).

## Durante o desenvolvimento institucional
- Publique as atualizações contínuas na branch de trabalho e atualize o PR (REGRAS 10.2).
- A cada envio, atualize o painel `07-guia-da-staff/progresso.md` (REGRAS 11.4).
- Se a mudança afeta o que a Staff precisa saber, atualize também o guia em `07-guia-da-staff/` em linguagem simples (REGRAS 11).
- Apenas arquivos `.md`; use os modelos de [`_modelos/`](_modelos/); mantenha `INDICE.md` atualizado.
