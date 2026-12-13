---
titulo: Estandartes das Casas
tipo: guia-staff
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-13
tags: [staff, casas, estandartes]
fonte_tecnica: [../02-sistemas/expansao-dos-paineis/estandartes-e-tema-r40.md]
relacionados: []
---

# Estandartes das Casas

**13/12 — R61 privada:** [tecido e rasgos opcionais](estandartes-tecido-e-rasgos-r61.md). Instalação com backup concluída; comportamento com vento e dois jogadores ainda em validação. As descrições antigas abaixo registram as fases anteriores.

<!-- R41-2026-12-05 -->
**Atualização R41:** nome do cabeçalho pode mudar uma vez pelo líder. Costas têm duração de 30 minutos reais; mastro no chão não expira e exige E por dez segundos para remoção próxima por aliado/inimigo. Zona local usa cor do tecido. As regras foram testadas no servidor, mas os componentes gráficos continuam pendentes. [Guia atualizado](casas-territorio-e-iptu-r41.md).

## Em uma frase

O Rei, Lorde ou Mão desenha o estandarte da Casa; os demais integrantes usam a identidade escolhida.

## Como funciona

Clique no estandarte do painel para editar formato, cores, brasão e acabamentos. Só líder e Mão salvam. As Casas Maiores começam com o símbolo da capital. As Menores começam com bandeira preta, sem brasão, e têm o mesmo símbolo de povoado no painel. Mudar o líder não apaga o desenho da Casa.

## Exemplo prático

O Mão muda a cor e escolhe um dos símbolos do catálogo fornecido. Ao salvar, a Casa recebe uma nova revisão do desenho. Um membro comum vê o estandarte, mas não recebe permissão para mudar a cor.

## Tabela rápida

| Ação | Quem pode | Situação |
|---|---|---|
| Editar/salvar desenho | Rei/Lorde e Mão | Aplicado no laboratório privado |
| Abrir Construção pelo painel | Integrante atual da Casa | Integrado, preservando edição já aberta |
| Posicionar mastro no chão | Rei/Lorde | Ainda desabilitado; falta finalizar a parte 3D |
| Usar estandarte nas costas | Integrante da Casa | Ainda desabilitado; falta finalizar a parte 3D |
| Usar estandarte apenas por ser guarda | Não concede vínculo de Casa | Guarda continua separada |

## Perguntas comuns de jogadores

- **O estandarte aparece no mundo só por salvar?** Não. O editor está pronto, mas a bandeira física no cenário e nas costas ainda depende de conclusão e testes.
- **Há desenhos novos?** Sim, 73 símbolos das imagens fornecidas, além dos símbolos dos reinos e da opção sem brasão.
- **O painel muda o banco ou meu inventário?** Essa atualização visual preserva as regras existentes.

## O que a Staff pode e não pode fazer

Pode revisar os exemplos no laboratório e conferir permissões. Não deve anunciar mastros físicos como liberados, nem ativar uma configuração para esconder a falta de integração nativa. O servidor público continua aguardando homologação.

## Quer o detalhe técnico?

Veja [especificação R40](../02-sistemas/expansao-dos-paineis/estandartes-e-tema-r40.md) e [passo a passo do desenvolvedor](../02-sistemas/expansao-dos-paineis/replicacao-publica-r40.md).

## Catálogo e facções atualizados

O editor usa 73 símbolos das imagens enviadas e 20 cores. A borda nórdica aparece em todos os estandartes das Casas e segue a cor de borda escolhida. A coleção autoral anterior não aparece mais. Os brasões das nove capitais continuam disponíveis.

O painel dos Thalmors usa Primeiro Emissário, Justiciários e Agentes Thalmor. A nomeação do líder segue o painel administrativo genérico existente. Só o líder administra a facção; Justiciar não recebe a liderança. Esse painel não instala trancas ou baús na Embaixada.
