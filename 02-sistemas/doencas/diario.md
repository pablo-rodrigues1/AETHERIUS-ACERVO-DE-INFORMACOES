---
titulo: Diário do Sistema de Doenças
tipo: historico
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-08
tags: [diario, doencas]
relacionados: [README.md]
---

# Diário do Sistema de Doenças

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-08 (Melekyy / Claude)
- **Feito:** parte de doença extraída do candidato ACS de 03/12 e reescrita como módulo próprio `aetherius-doencas`. Contágio direto 50% e entre jogadores 30%, perda de status persistente, Poção de Curar Doença (`000AE723`) como cura, tosse a cada 3 min com som masculino/feminino ouvida por todos os jogadores próximos. IDs conferidos no Skyrim.esm do privado. 20 testes aprovados no Node 22.23.3 do privado. Instalado no privado com seed de teste: perfil 1 infectado, 5 poções e boneco vítima.
- **Próximo:** reinício limpo do privado (a gravação do `gamemode.js` provocou recarga a quente que quebrou módulos antigos), conferência em jogo e teste com dois jogadores.
- **Bloqueios:** nenhum no módulo. A recarga a quente do gamemode não é suportada pelos módulos Casas, Roubo, Social e Guildas: sempre reiniciar o servidor ao mudar o `gamemode.js`.
- **Decisões:** chances 50%/30% definidas pelo solicitante.
