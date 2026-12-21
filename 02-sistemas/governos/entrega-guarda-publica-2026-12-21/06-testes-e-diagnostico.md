---
titulo: Guarda — testes e diagnóstico
tipo: guia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-21
tags: [guarda, governos, skymp, servidor-publico, entrega]
relacionados: [README.md, 00-passo-a-passo-servidor-publico.md, 04-transporte-de-tributos.md]
---


# Testes e diagnóstico da Guarda

## Resumo

O que foi testado, o roteiro de homologação com jogadores e como ler o log. Parte da [entrega de 21/12/2026](README.md).

## O que já foi testado

Em 21/12/2026, 49 testes automáticos passaram na cópia pública, sem falhas.

| Arquivo em `tests/` | Cobre |
|---|---|
| `host.test.cjs`, `vendor-guard.test.cjs` | Turno, posto, patrulha e cargos |
| `transport.test.cjs`, `transport-client.test.cjs` | Missão, baú, carroça e código do cliente |
| `casas.test.cjs` | Aba Guarda com o módulo público de Casas e os patches |
| `publico.test.cjs` | Diário e bancos públicos, tributos das Guildas, quedas e estornos |
| `owner-size.test.cjs` | Tamanho do código enviado ao jogo |

O SkyMP e os jogadores são **simulados**. Falta provar no jogo: subida real no servidor público, dois clientes, animações, visual da carroça e uso prolongado.

## Roteiro com jogadores

Use os Guardas A e B da mesma Casa e a pessoa C, de fora. Anote os saldos antes de começar.

### Cargo e painel

| # | Ação | Esperado |
|---|---|---|
| 1 | A abre Casas, aba Guarda | Vê posto, patrulha e transporte |
| 2 | Rei e Mão abrem a mesma aba | Acompanham, sem botões de serviço |
| 3 | C procura o serviço | Não consegue iniciar |
| 4 | O Rei remove A da guarda durante o turno | A não recebe mais |

### Posto e patrulha

| # | Ação | Esperado |
|---|---|---|
| 5 | A monta guarda por 15 minutos com Mãos para trás | Recebe 5 septims uma vez |
| 6 | A anda durante a contagem | A contagem pausa |
| 7 | A inicia patrulha fora da capital | Recusado |
| 8 | A completa a rota | 5 por povoado e 5 na volta |
| 9 | A para a patrulha fora da capital | Aceito |

### Algemas

| # | Ação | Esperado |
|---|---|---|
| 10 | A algema C, de frente e perto | Os dois recebem aviso e B vê a pose |
| 11 | C tenta lutar | Bloqueado |
| 12 | C reconecta | Continua algemado |
| 13 | B solta C | C volta ao normal |
| 14 | Alguém que não é Guarda usa a tecla | Nada acontece com as algemas |

### Tributos

| # | Ação | Esperado |
|---|---|---|
| 15 | A inicia sem banco fixado | Aviso de que o Rei ainda não fixou |
| 16 | A inicia e chega ao banco | Baú na mão e tesouro menor no total exato |
| 17 | B chega perto da carroça | Entra na escolta |
| 18 | A põe o baú atrás da carroça | A, B e C veem o baú no mesmo lugar |
| 19 | A conduz; B e C olham | Mesma posição e direção para todos |
| 20 | A tenta pagar com a carroça longe | Recusado, com o nome do lugar |
| 21 | A paga em cada porta | A guilda recebe e a dívida zera |
| 22 | A carroça volta à origem | Missão concluída |
| 23 | A tenta iniciar de novo | Só na próxima semana |

### Falhas e dinheiro

| # | Ação | Esperado |
|---|---|---|
| 24 | A corre ou leva dano com o baú | O baú cai para todos |
| 25 | A escolta larga o baú por 60 segundos | O resto volta ao tesouro |
| 26 | C arromba o baú com gazua | C leva o resto; não há devolução |
| 27 | A e B saem por mais de 10 minutos | O resto volta ao tesouro |
| 28 | O servidor reinicia com o baú no chão | A missão continua, sem novo débito |
| 29 | O servidor reinicia logo depois de um pagamento | A guilda recebe uma vez só |
| 30 | B sai antes do prêmio, com 8 minutos feitos | Recebe ao voltar |

## Conta que precisa fechar

```text
saque = pago às guildas + devolvido ao tesouro + levado por ladrão + valor ainda no baú
```

O prêmio fica fora da conta, porque não sai do saque.

## Log

| Linha | Significado |
|---|---|
| `transporte <id> iniciado em` | Missão criada |
| `Septins sacados do tesouro` | Débito feito |
| `pagos a <guilda> por` | Guilda recebeu |
| `pagamento de <guilda> conciliado` | Pagamento reconhecido depois de uma queda |
| `devolvidos ao tesouro` | Devolução feita |
| `posição da carroça recusada` | Movimento fora do limite |
| `ERRO ao devolver` ou `estorno de ... falhou` | **Pare e confira os saldos à mão** |

## Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| A aba mostra só a lista da guarda | Módulo desligado ou cliente antigo | Ver o log e o `house-render.js` |
| "O sistema de tributos das Guildas está desligado" | Guildas sem a entrega de 17/12 | Instalar a entrega |
| "O Rei ainda não fixou o banco desta capital" | Ponto não fixado neste mandato | O Rei fixa em Casas |
| O posto não conta | Pose, movimento ou área da cidade | Conferir `city-areas.json` |
| G abre o grupo junto com as algemas | Conflito de tecla | Ver o [guia 02](02-instalacao-cliente.md) |
| Nada aparece no jogo depois de atualizar | Hot reload | Reiniciar o servidor e reconectar |
| A carroça não aparece | `PlaceAtMe` sem Guarda em Tamriel | Aproximar um Guarda e ver o log |

## Critério de aceite

Liberar os tributos aos jogadores quando as 30 linhas passarem na homologação com a conta fechada. O modelo final da carroça repete as linhas 17 a 22 e 28.
