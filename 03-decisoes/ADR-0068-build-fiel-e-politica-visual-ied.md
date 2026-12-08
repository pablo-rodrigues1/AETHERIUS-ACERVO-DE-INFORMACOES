---
titulo: Build fiel e política visual remota do IED
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-08
tags: [ied, build, skse, sincronizacao]
relacionados: [../02-sistemas/sincronizacao-ied/README.md]
---

# ADR-0068 — Build fiel e política visual remota do IED

## Resumo
Manter a linhagem nativa do IED instalado e exigir build original reproduzível antes da adaptação. Separar a identidade do Player local da política visual dos jogadores remotos.

## Contexto
O IED usa recursos próprios ext e SDK SKSE customizado. A continuação comunitária examinada carece de 49 headers necessários. O log da instalação tem divergência entre versão e hash upstream e falha ao carregar o DefaultConfig. A sugestão sse-imgui fornece outra DLL com ImGui mais antigo.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| Recuperar dependências e reproduzir build fiel | Preserva ABI e motor visual | Depende de recursos indisponíveis no ambiente |
| Trocar bibliotecas e portar diretamente para CommonLib | Pode dispensar recursos do autor no futuro | Projeto maior, ABI/hooks/serialização sem equivalência demonstrada |
| Marcar réplica como Player em todo o IED | Mudança aparente pequena | Mistura câmera/menus locais e condições exclusivas com política visual |

## Decisão
Adotar a primeira opção como caminho desta demanda. Não produzir uma DLL que apenas aparenta compatibilidade. Para a integração posterior, projetar classificação visual remota sem alterar g_thePlayer nem casts de PlayerCharacter, com projeção visual separada do inventário real e validação de posse no servidor. Preservar exclusões do preset: inclusive bolsas de ouro marcadas kIgnorePlayer, sem introduzir uma exceção unilateral para remotos.

Isso não aprova um contrato de rede final, novo armazenamento de favoritos ou migração ampla do IED. A implementação permanece bloqueada até recuperar dependências; não foi publicada uma DLL adaptada.

## Consequências
- Mantidos modpack, fontes oficiais e inventários intactos nesta investigação.
- O trabalho segue incompleto, com evidências e retomada documentadas.
- Testes de jogo e desempenho continuam necessários após implementar e compilar.
