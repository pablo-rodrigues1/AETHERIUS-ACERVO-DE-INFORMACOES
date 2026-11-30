---
titulo: SkyGuilds — entrega para continuidade no Aetherius público
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# SkyGuilds — entrega para continuidade no Aetherius público

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


Revisão **H1 / 1.4.0**, 30/11/2026. Origem: Melekyy. Continuidade dos painéis: **kdu**, conforme a call de 27/11 registrada no acervo. Casas/Reis/Lords continuam com Melekyy; alinhar a identidade dos guardas com esse responsável. Este documento consolida o pedido atual, as decisões anteriores ainda válidas, o código local e evidências da instalação privada.

## Leia nesta ordem

1. [Estado real, diferenças e precedência](01-estado-e-precedencia.md).
2. [Regras completas das guildas existentes](02-guildas-e-permissoes.md).
3. [Irmandade: portais e Sacramento Negro](03-irmandade-portais-e-ritual.md).
4. [Construção no L e acampamentos](04-construcao-e-acampamentos.md).
5. [Ladrões: sede, cofre, lavagem e gazuas](05-ladroes.md).
6. [Tesouro e tributos das três guildas oficiais](06-tesouro-e-tributos.md).
7. [Instalação pública, contratos, persistência e recuperação](07-integracao-publica.md).
8. [Testes por cargo e aceite multiplayer](08-testes-e-aceite.md).
9. [Plano de trabalho e questões ainda não decididas](09-plano-do-dev.md).
10. [Inventário técnico dos locais e materiais](10-mapa-tecnico.md).
11. [Uso das implementações de referência](11-regras-de-referencia.md).
12. [Modo construção (L) e Sacramento Negro, kdu](12-modo-construcao-l.md).
13. [Vigilantes de Stendarr, Dawnguard, portais da Irmandade e marca de roubado, kdu (1.6.0)](13-stendarr-dawnguard-portais-marca.md).

## O que a entrega significa

O ZIP traz fontes CommonJS do painel e serviços existentes, configurações de referência, testes, fonte C++ do editor de livros, ferramentas portáteis selecionadas e regras novas testáveis. **Não é uma instalação pública homologada.** Não inclui mundo, contas, inventários, dados privados, credenciais, IPs, mods de terceiros ou executáveis/addons do privado. O acervo recebe somente Markdown; o ZIP é entregue separadamente.

As regras novas de `src/extension-rules.js` são funções puras de referência: **não registram eventos no SkyMP, não cobram inventários, não criam um menu L, não colocam objetos e não teleportam**. São a base verificável para o dev implementar os adaptadores descritos. Não apresentar os seus testes como prova de efeito no Skyrim. A ponte da profissão está em `src/forge.js`: sem catálogo, aba ou fabricação paralela.

## Fontes e autoridade

| Fonte | Uso correto |
|---|---|
| Pedido escrito de 30/11 e correções explícitas desta conversa | Regras desejadas desta entrega |
| [Acervo central](https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/tree/main/02-sistemas/guildas) | Decisões, responsáveis, dependências e histórico |
| Código e relatórios privados auditados | Evidência de implementação instalada, com data e limites |
| Configurações deste ZIP | Referências de plugin/form; não presumir validade em outro load order |
| [AetheriusUI Northstar](https://github.com/pablo-rodrigues1/AetheriusUI_Northstar) | Direção atual de UI; substitui as referências antigas de Meridian/Prisma |
| GameplayCore/classes e profissões | Autoridade real de classe, grau, receita e profissão |

Não copiar estado privado para criar membros no público. IDs usados em testes automatizados são sintéticos. Não atribuir liderança ao instalar. O botão de Staff precisa continuar sob a autorização administrativa real.

## Definição de entrega concluída pelo próximo dev

Compilar/instalar os adaptadores da versão pública exata; migrar sem perder itens ou filiações; cumprir a matriz por cargo e as disputas concorrentes; executar reinício e recuperação; testar dois clientes humanos incluindo observador, streaming e mudança de instância; registrar o aceite no acervo. Até isso acontecer, marcar a fase como **em desenvolvimento / integração pendente**.

## Resultado da entrega

[Pacote, hashes, resultados e limites finais](entrega-e-evidencias.md). O ZIP é fornecido separadamente; o acervo contém a documentação.
