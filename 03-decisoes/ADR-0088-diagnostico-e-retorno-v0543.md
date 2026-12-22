---
titulo: Diagnóstico temporário e retorno de inimigos na candidata v0.54.3
tipo: decisao
status: ativo
decisao: aceito
substitui: null
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-21
tags: [gameplay, desempenho, inimigos, inventario]
relacionados: [../02-sistemas/gameplay-core/README.md, ../07-guia-da-staff/versao-0543.md, ADR-0080-perfil-de-poder-dos-inimigos-no-servidor.md]
---

# ADR-0088 — Diagnóstico e retorno de inimigos na candidata v0.54.3

## Resumo

A candidata coleta dados de desempenho no computador de quem a usar. O servidor só repete uma ordem de retorno que falhou se houver indício de que a rota pode voltar a funcionar. A decisão vale para a preparação da candidata e ainda requer validação em jogo.

## Contexto

A v0.54.2 apresentou relatos de queda de FPS. O laboratório mostrou consultas e envios repetidos aos painéis. Também houve registros de inimigos que voltavam a receber a mesma ordem sem conseguir se aproximar da origem. A causa das quedas continua aberta.

## Opções consideradas

| Opção | Vantagem | Limitação |
|---|---|---|
| Avaliar apenas as reduções de trabalho em laboratório | Dispensa coleta em jogo | Não mede as travadas no Skyrim |
| Ativar registros locais durante uma versão de teste | Permite comparar relatos e travadas na mesma sessão | O próprio medidor pode reduzir o FPS |
| Repetir a ordem após um intervalo fixo | Pode recuperar uma rota que ficou livre | Repete tentativas com o caminho ainda bloqueado |
| Exigir progresso ou um novo hospedeiro próximo | Evita repetir a ordem só pela passagem do tempo | O inimigo pode ficar longe da origem enquanto houver observadores |

## Decisão

- Ativar os dois registros locais para todos os usuários da candidata, com aviso em destaque, envio manual e desligamento previsto na versão seguinte.
- Em caso de retorno sem progresso, liberar a IA e o combate. Após a pausa mínima de 30 s, manter as condições normais de retorno e exigir uma aproximação de pelo menos 512 unidades em relação à melhor distância anterior ou permitir uma tentativa com outro jogador próximo, inscrito como observador e responsável pela IA. O limiar equivale a oito passos de progresso de 64 unidades e evita novas ordens por pequenas oscilações.
- Manter no servidor a decisão de reposicionar o inimigo. Exigir 20 s contínuos sem observadores conectados nem jogadores no raio horizontal de 16.384 unidades nas duas pontas. Dados incompletos interrompem a contagem. Preservar a vida e a geração do inimigo.

## Consequências

O cliente não confirma chegada nem autoriza reposicionamento. Uma rota impossível pode continuar bloqueada à vista dos jogadores. A equipe deve conferir a troca de hospedeiro e a ausência de saltos visíveis com dois clientes e registrar o custo do medidor ao interpretar as amostras. Veja o [roteiro técnico](../02-sistemas/gameplay-core/README.md#candidata-v0543).
