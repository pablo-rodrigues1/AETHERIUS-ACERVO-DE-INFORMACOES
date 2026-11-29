---
titulo: AetheriusUI Northstar — Norden UI e menus nativo-primeiro
tipo: decisao
status: ativo
decisao: proposto
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-11-29
tags: [interface, northstar, norden-ui, swf, cef, seguranca, mod-unico]
relacionados: [ADR-0037-ui-no-cef-do-skyrim-platform-sem-meridian-e-prisma.md, ../02-sistemas/northstar/README.md, ../02-sistemas/ui-core/README.md]
---

# ADR-0038 — AetheriusUI Northstar: Norden UI e menus nativo-primeiro

## Resumo
A interface do Aetherius passa a seguir o padrão Northstar: visual único do Norden UI com a fonte Sovngarde e pt-BR, menus nativos sempre que viável (inventário e magia obrigatoriamente), TAB no Tween Menu, os 12 mods de interface num único mod do MO2 e autoridade total do servidor. Transcrição do ADR do projeto (`docs/acervo/ADR-northstar.md` no repositório da Northstar).

## Contexto
O [ADR-0037](ADR-0037-ui-no-cef-do-skyrim-platform-sem-meridian-e-prisma.md) trocou o Meridian/Prisma pelo CEF do Skyrim Platform, mas ainda restavam dependências (`MeridianUI_FocusMenu` nos gamemodes, `meridian-bridge` das profissões, empacotamento do class-system). A UI seguia toda em CEF, com o visual Untarnished, e o inventário demorava a abrir.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Manter tudo em CEF | Uma tecnologia só | Mais lento, menos integrado ao jogo, inventário reimplementado |
| Nativo-primeiro com Norden | Desempenho, integração com o jogo, visual coerente | Menu nativo altera o estado local antes do servidor responder: exige interceptação e reversão |
| SWF próprio para tudo | Máximo controle | Custo alto; fontes SWF de Classe/Sobrenatural indisponíveis |

## Decisão
1. Remover por completo o Meridian UI, o Prisma UI e o Untarnished Baseline.
2. Visual único baseado no Norden UI, com a fonte Sovngarde (com permissão de distribuição), toda em pt-BR.
3. Política nativo-primeiro: inventário e magias obrigatoriamente nativos. Os demais menus vão para nativo ou SWF quando viável. Os que ficarem em CEF são justificados e comunicados (hoje: Classe, Sobrenatural, Grupo, Casas, Loja, Profissões, HUD de sobrevivência e F7).
4. O TAB abre o Tween Menu Overhaul. O radial CEF sai.
5. A UI é server-authoritative: o cliente envia só intenções e o servidor é dono do estado.
6. Os 12 mods de reskin compõem um único mod no MO2 ("AETHERIUS - NORTHSTAR UI"), com o Wheeler incluído depois.
7. O repositório público `AetheriusUI_Northstar` (https://github.com/pablo-rodrigues1/AetheriusUI_Northstar) recebe documentação e pasta de integração, sem segredos e sem binários de mods de terceiros.

## Consequências
- (+) Inventário e magia abrem na hora (validado pelo dev em 28/11/2026) e a UI fica integrada ao jogo.
- (+) O repositório público passa a ser o padrão visual e de protocolo para os outros sistemas.
- (−) O inventário nativo exige guardas no servidor que recusam e revertem ações locais.
- (−) Telas SWF de Classe e Sobrenatural ficam bloqueadas até haver fonte; seguem em CEF.
- (−) O UI Core descreve radial TAB e inventário em CEF; ao integrar a Northstar, a documentação do UI Core precisa ser revista.
