---
titulo: Sincronização do Immersive Equipment Displays
tipo: sistema
status: rascunho
fase: em-desenvolvimento
responsaveis: [pablo-rodrigues1]
repositorio: "Local: C:/Code/Aetherius - Sistemas; investigação sobre os fontes oficiais de cliente/servidor e SlavicPotato/ied-dev"
depende_de: [../northstar/README.md, ../sincronizacao-de-npcs/README.md]
atualizado: 2026-12-08
tags: [ied, equipamento, favoritos, sincronizacao, skse]
relacionados: [diario.md, investigacao-2026-12-08.md, ../../03-decisoes/ADR-0068-build-fiel-e-politica-visual-ied.md]
---

# Sincronização do Immersive Equipment Displays

## Resumo
Demanda para mostrar nos jogadores remotos os displays do IED conforme o preset Ready to Play, com favoritos e condições de posse sincronizados sem mudar inventário, e bloquear a UI na DLL pública. **Ainda não implementada**: a investigação encontrou dependências nativas ausentes, divergência de versão/hash e erro de carga do preset instalado.

## Onde está o código
- Pasta local `C:/Code/Aetherius - Sistemas`, com README, auditoria Python, hashes, extrações do preset e relatório.
- Fontes de referência: cliente/servidor oficiais disponíveis localmente em `Aetherius - OFICIAL`; checkout MIT de https://github.com/SlavicPotato/ied-dev.
- Nenhum fonte oficial, mod, DLL ou preset foi alterado. Nenhuma DLL adaptada foi produzida.

## Escopo
- Inclui a investigação inicial e o registro dos bloqueios da especificação fornecida pelo usuário.
- Sincronização, fork adaptado, UI bloqueada, distribuição e homologação continuam pendentes.

## Funcionamento
Proposta ainda dependente do build: usar vínculo multiplayer para política visual Player remoto e uma projeção apenas visual no avaliador do IED. Reutilizar equipamento, eventos confiáveis e propriedades de vizinhança existentes quando suficientes. Validar posse no servidor. Não transformar atores remotos em PlayerCharacter nem simular posse com AddItem.

## Parâmetros e fórmulas
| Item | Valor observado | Limite da prova |
|---|---|---|
| Runtime / SKSE | 1.6.1170.0 / 2.2.6 | Instalação local |
| IED / preset | metadados 1.7.4 / Ready to Play 2.8.4 | Hash anunciado pelo IED diverge do version.h upstream |
| Configurações customizadas Player | 62 entradas, 124 configurações por sexo | Extração do JSON vencedor, não resultado em cena |
| Biblioteca comunitária examinada | 49 headers ext ausentes | Não permite recompilar esse IED |
| Benchmark | Não executado | Nenhum orçamento numérico definido |

## Dependências
| Depende de | Por quê |
|---|---|
| Northstar | Favoritos locais, bridge e preservação dos menus nativos |
| Sincronização de NPCs | Ciclo de vida da réplica, streaming e associação local/remota |
| Recursos nativos compatíveis do autor do IED | Tipos, hooks, SDK SKSE customizado, tarefas e serialização |

## Decisões relacionadas
- [ADR-0068](../../03-decisoes/ADR-0068-build-fiel-e-politica-visual-ied.md).

## Diário
Ver [diario.md](diario.md).

## Pendências conhecidas
- Recuperar o conjunto compatível de dependências; usuário informou não possuir acesso.
- Resolver versão/hash divergentes e falha de carga do DefaultConfig antes de afirmar equivalência visual.
- Implementar e compilar o fork, a bridge e a sincronização; validar RF01–RF08.
- Testar load, UI padrão/remapeada/co-save, dois ou três clientes e desempenho 1/5/10/20 jogadores.
