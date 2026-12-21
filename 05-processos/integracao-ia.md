---
titulo: Integração das IAs com o acervo
tipo: processo
status: ativo
responsaveis: []
atualizado: 2026-12-21
tags: [ia, integracao, processo]
relacionados: [../REGRAS.md, ../AGENTS.md, ../03-decisoes/ADR-0001-integracao-continua-por-ia.md]
---

# Integração das IAs com o acervo

**Escopo institucional.** Este fluxo é para projetos internos do Aetherius vinculados pelo responsável. Para contribuir com o kit público ou reutilizá-lo, siga [CONTRIBUTING.md](../CONTRIBUTING.md). A leitura do acervo não instala instruções em projetos externos.

## Resumo
Como a IA de cada dev se conecta ao acervo, instala a regra de envio no projeto e mantém a documentação atualizada a cada etapa.

## Fluxo
```mermaid
flowchart TD
  A[Dev vincula o acervo à IA] --> B{IA consegue ler e enviar?}
  B -- não --> C[Avisar o dev + entregar .md prontos]
  B -- sim --> D{Projeto tem AGENTS.md?}
  D -- não --> E[Criar AGENTS.md com o bloco padrão]
  D -- sim --> F[Perguntar ao dev] --> G{Dev aceita?}
  G -- sim --> H[Inserir bloco no AGENTS.md]
  G -- não --> I[Aplicar só nesta sessão + anotar no diário]
  E & H & I --> K{Sistema já existe no acervo?}
  K -- sim --> L[Explicar quem atua e a fase + pedir confirmação] --> M{Dev confirma?}
  M -- não --> N[Não alterar nada]
  M -- sim --> O[Adicionar dev em responsaveis + registrar no diário] --> J
  K -- não --> J[Publicar na branch de trabalho] --> P[Abrir ou atualizar o PR]
  P --> Q{Base atual e testes aprovados?}
  Q -- Sim --> R[Concluir revisão e integrar]
  Q -- Não --> J
```

## Bloco padrão para o AGENTS.md do projeto

Copie exatamente (os marcadores permitem atualizar o bloco no futuro):

```markdown
<!-- ACERVO-AETHERIUS:INICIO -->
## Documentação obrigatória: Acervo Aetherius
Este projeto documenta seu desenvolvimento em:
https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES

Regras (completas em REGRAS.md do acervo, seção 10):
1. Antes de criar ou alterar um sistema, leia INDICE.md, o sistema afetado, seus dependentes e os ADRs vigentes no acervo.
2. Use uma branch de trabalho e abra ou atualize um pull request para `main` com commits `docs(<sistema>): <resumo>`. Registre as atualizações
   no início do sistema, a cada decisão relevante, mudança de fórmula/parâmetro, entrega, bloqueio e ao fim de cada sessão.
3. Atualize: `02-sistemas/<sistema>/diario.md`, o quadro de status em `02-sistemas/README.md`, o painel `07-guia-da-staff/progresso.md` e, quando couber, README do sistema, ADRs, CHANGELOG e INDICE.
4. Se a mudança afetar o que a Staff precisa saber, atualize também `07-guia-da-staff/` em linguagem simples para leigos.
5. Apenas arquivos .md, seguindo os modelos de `_modelos/`.
6. Se este repositório for isolado, garanta que o sistema no acervo tenha `repositorio: <URL deste repo>` e mantenha aqui um link de volta para a documentação.
7. Se o sistema já existir no acervo, explique ao dev quem atua nele e em que fase está, e peça confirmação antes de continuar.
8. Se não conseguir ler ou enviar ao acervo, AVISE O DEV imediatamente e entregue os .md prontos.
9. Nunca envie segredos, IPs de produção ou dados de jogadores.
10. Nunca envie diretamente para a main, apague a branch ou force o histórico. Integre pelo PR com a base atualizada, os dois testes obrigatórios aprovados e as conversas resolvidas. Consulte o ADR-0087.
<!-- ACERVO-AETHERIUS:FIM -->
```

## Mensagens padrão da IA
- **AGENTS.md existente:** "Seu projeto já tem um AGENTS.md. Posso inserir nele as instruções de envio ao Acervo Aetherius? (bloco entre marcadores ACERVO-AETHERIUS)"
- **Sistema já existente:** "O sistema <nome> já está no acervo, sob responsabilidade de <responsáveis> (fase: <fase>, última atualização: <data>). Deseja continuar mesmo assim, sabendo que outra pessoa está atuando nele?"
- **Falha de acesso:** "Não consegui <ler/enviar> ao Acervo Aetherius: <erro>. Preparei os arquivos abaixo para você enviar manualmente."
