---
titulo: Guarda — entrega para o servidor público (21/12/2026)
tipo: guia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, governos, skymp, servidor-publico, entrega]
relacionados: [../README.md, ../diario.md, ../integracao-skymp-r67.md, ../../guildas/entrega-publica-2026-12-17/README.md, ../../profissoes/entrega-guarda.md]
---


# Guarda: entrega para o servidor público

## Resumo

Entrega do sistema de Guardas para o dev integrar no Aetherius RP público: posto, patrulha, algemas e o caminho completo do pagamento de tributos, com sincronização pelo SkyMP. A única parte de desenvolvimento pendente é o **modelo e a física da carroça**. O pacote passou nos testes automáticos e ainda não foi homologado no Skyrim com jogadores.

## Pacote (fora do acervo)

O acervo só aceita `.md`, então o ZIP é entregue à parte pelo Melekyy.

| Campo | Valor |
|---|---|
| Arquivo | `aetherius-guarda-publico-2026-12-21.zip` |
| Tamanho | 147.146 bytes, 32 arquivos |
| SHA-256 | `255ac05137c95141e550c3aae4e2a13fd243c6dee76c7eac12959c0bffd189f1` |
| Conteúdo | `server/gamemode/aetherius-guarda` (código, config, testes, ferramentas), `server/gamemode/guarda-service.js`, `patches/` (servidor e cliente) |
| Testes | 49 aprovados, 0 falhas, com o SkyMP simulado |
| Origem | Profissão Guarda `e0adc8b`, de AndreSoldera (AGPL), com o adaptador do Aetherius |

Os patches foram gerados sobre a cópia do código público de 16/12/2026.

## Estado de cada parte

| Parte | Código | Teste automático | Teste em jogo |
|---|---|---|---|
| Turno, posto e patrulha | Pronto | Aprovado | Pendente |
| Algemas | Pronto | Aprovado | Pendente |
| Aba Guarda no painel de Casas | Pronto | Aprovado | Pendente |
| Tributos: saque, entrega, prêmio, estorno e recuperação de queda | Pronto | Aprovado | Pendente |
| Sincronização entre jogadores | Pronto | Aprovado com jogadores simulados | Pendente com dois clientes |
| Carroça: modelo e física | **Pendente** | Não se aplica | Pendente |

Até o modelo final chegar, a carroça usa uma peça estática do próprio Skyrim. O pagamento depende só da posição dela, então pode ser testado antes. Ver [07-pendencia-carroca.md](07-pendencia-carroca.md).

## O que precisa existir no público

| Requisito | Por quê |
|---|---|
| SkySocial e Casas (Governos R67) | Diário de inventário, cargos da Guarda e tesouro |
| [Entrega das Guildas de 17/12](../../guildas/entrega-publica-2026-12-17/README.md) | Só para os tributos. A cópia pública de 16/12 ainda não tem esse código |
| Banco da capital fixado pelo Rei | O saque começa nesse ponto |
| Escolha da tecla das algemas | A tecla padrão G também abre o grupo do SkySocial |

Sem as Guildas de 17/12, posto, patrulha e algemas funcionam, e o transporte aparece desligado.

## Ordem de leitura

0. [00-passo-a-passo-servidor-publico.md](00-passo-a-passo-servidor-publico.md): o roteiro completo, em ordem.
1. [01-instalacao-servidor.md](01-instalacao-servidor.md): arquivos, patches, módulo e dados.
2. [02-instalacao-cliente.md](02-instalacao-cliente.md): interface, teclas e plugins.
3. [03-sincronizacao-entre-jogadores.md](03-sincronizacao-entre-jogadores.md): propriedades, eventos e quem vê o quê.
4. [04-transporte-de-tributos.md](04-transporte-de-tributos.md): o caminho do pagamento, do tesouro até a guilda.
5. [05-configuracao.md](05-configuracao.md): valores e arquivos de configuração.
6. [06-testes-e-diagnostico.md](06-testes-e-diagnostico.md): testes, roteiro com jogadores, log e problemas conhecidos.
7. [07-pendencia-carroca.md](07-pendencia-carroca.md): o que falta na carroça e o contrato a respeitar.

## O que mudou em relação ao servidor local

- O saque usa o ponto de banco que o Rei fixou no mandato.
- Uma queda do servidor no meio do pagamento não debita, paga nem devolve duas vezes.
- O prêmio de quem saiu do jogo fica guardado e é pago na volta.
- O movimento da carroça tem limite de distância por tempo real.
- A tecla das algemas pode ser trocada, e as teclas são ignoradas com um painel aberto.
- Os blocos de teste saíram, e o serviço recusa subir se eles voltarem.
