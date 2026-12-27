---
titulo: Diário da AetheriusUI Northstar
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-27
tags: [diario, northstar, interface]
relacionados: [README.md, decisoes-de-gameplay.md]
---

# Diário da AetheriusUI Northstar

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-27 — Northstar UI 1.1.9 na v0.58.0

- **Destruir item:** janela nova, menor e no visual das Classes, com escolha da quantidade. O item sai da lista na hora.
- **Menu ESC** só com Configuração e Sair. A opção "Missões" sai do TAB; a tecla do diário continua.
- **Barra de chefe** mostra a vida em números.
- **Situação:** no servidor oficial. Destruição e TAB conferidos em jogo pelo diretor.

## 2026-12-21 — Impacto previsto da candidata v0.54.3

Conferir a tecla remapeada e o controle ao fechar a lista antes de destruir um item. Se a lista permanecer aberta por três segundos, o pedido deve ser cancelado. [Teste em jogo pendente, sem implantação](../gameplay-core/README.md#candidata-v0543).

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- Northstar UI 1.1.6 reúne filtro de avisos de perícia e nível no login, Wheeler por personagem, cartões de comida e ajustes de foco. F2 acompanha a interface a cada atualização. Trompa usa um ciclo e o áudio da animação. Varrer e Comer usam os nomes instalados.
- Próximo passo — Conferir a roda em ambos os perfis, reconectar e trocar de personagem. O mapa roxo e o giro de móveis continuam em investigação.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-19 — Casas e Guildas no Servidor Local

O Tab usa os módulos de [Casas R67](../governos/diario.md) e [Guildas de 17/12](../guildas/diario.md). A rota de Casas foi ligada à instância salva e o painel de Guildas passou a ocupar mais altura. A camada de teste fica no Servidor Local.

## 2026-11-29 (pablo-rodrigues1 / Claude Opus 5.5)
- **Feito:** registro da Northstar no Acervo e das decisões de gameplay de 27 a 29/11 ([lista](decisoes-de-gameplay.md)). Picareta nórdica passa a ser só do Ferreiro Mestre, custa 3 lingotes de ébano a mais e vale como ferramenta de mineração. Herbalista governa 107 plantas botânicas.
- **Próximo:** reteste do dev nas oficinas, na coleta de ervas e no losango do STB; retestar no servidor oficial os locais do mapa salvos por personagem (já existentes); publicar o repositório público.
- **Bloqueios:** SWFs de Classe e Sobrenatural sem fonte.
- **Decisões:** [ADR-0040](../../03-decisoes/ADR-0040-catalogo-do-artifice-ataduras-e-picareta-nordica.md), [ADR-0041](../../03-decisoes/ADR-0041-herbalista-governa-as-plantas-botanicas.md), [ADR-0042](../../03-decisoes/ADR-0042-dados-locais-por-personagem-no-pc.md).

## 2026-11-28 (pablo-rodrigues1 / Claude Opus 5.5 e Codex)
- **Feito:** perfil de teste "AETHERIUS - NORTHSTAR TESTE" no MO2 com o mod único, a DLL e o cliente; servidor local v0.51.0. Validados em jogo pelo dev: inventário e magia instantâneos, mapa político e seletor, HUD de sobrevivência, painel F7, catálogo nativo da forja com abertura da oficina e nível da Classe no Character Menu. Ponte estendida às 5 profissões; catálogo do Artífice e receita de atadura instalados; exceção de preparo; Wheeler no mod único com a roda salva por personagem.
- **Próximo:** reteste das oficinas e da guarda da forja.
- **Bloqueios:** nenhum além dos SWFs sem fonte.
- **Decisões:** [ADR-0039](../../03-decisoes/ADR-0039-ponte-das-profissoes-menu-nativo-e-oficina-cef.md).

## 2026-11-27 (pablo-rodrigues1 / Claude Opus 5.5)
- **Feito:** início do projeto. Remoção do Meridian, do Prisma e do Untarnished no overlay; mod único com 12 mods; visual Norden no CEF; TAB no Tween; guardas de inventário; levantamento da ponte das profissões.
- **Próximo:** montar o ambiente de teste local.
- **Bloqueios:** nenhum.
- **Decisões:** [ADR-0038](../../03-decisoes/ADR-0038-aetheriusui-northstar-norden-e-nativo-primeiro.md).
