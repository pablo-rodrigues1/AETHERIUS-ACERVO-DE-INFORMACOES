---
titulo: Digitação dos depósitos bancários no privado
tipo: historico
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-11
tags: [governos, banco, foco, northstar, correcao]
relacionados: [README.md, diario.md, ../../03-decisoes/ADR-0047-casas-r23-bancos-e-sucessao.md]
---

# Digitação dos depósitos bancários

## Resumo

Corrigido o foco dos campos de quantidade da conta pessoal e do tesouro durante atualizações do painel bancário. Aplicado ao laboratório privado com cliente e servidor fechados, sem mudanças nas regras de autorização ou nos saldos. Teste da digitação no Skyrim após reabrir permanece com o dev.

## Causa e comportamento

- O renderizador guarda o valor e o foco dos controles antes de reconstruir a tela, mas o fluxo bancário retornava antes da restauração do foco. Um novo token/saldo gerava um input novo e deixava o teclado no elemento removido.
- O módulo Northstar também marcava todo o formulário como inert enquanto aguardava snapshots periódicos, impedindo digitação durante a consulta. Restaurar foco enquanto o ancestral está inert não funciona no navegador.
- Agora a tela do banco restaura o campo ativo e seu rascunho antes de retornar. A restauração conserva o cursor quando o tipo de campo suporta seleção; números continuam sendo enviados pela validação de quantidade existente.
- Snapshot de fundo mantém o formulário interativo. Comando de alteração continua bloqueado enquanto pendente para evitar confirmação dupla; inert é liberado antes da renderização restaurar foco.
- Campos de conta e tesouro permanecem independentes. Botões usam o token atual, sem reaproveitar autorização financeira anterior. As permissões do tesouro continuam do Rei/funções autorizadas; Lorde não recebe acesso institucional por esta correção.

## Aplicação e preservação

Fonte de Casas e integração Northstar atualizadas; seis arquivos privados de apresentação conferidos, incluindo renderizadores e módulos dos overlays existentes. Backup preservado. Sem substituir bundle, DLL/addon, assets de outro cliente ou iniciar o jogo/servidor. Bancos, reservas físicas, configuração principal e gamemode permaneceram iguais por hash.

A nomeação operacional de Lorde solicitada para o personagem privado foi gravada pelas regras de reconhecimento, saída e criação de Casa, com o servidor fechado. A capital anterior e seu tesouro foram preservados. Identidades, inventários e dados do personagem não são publicados no acervo.

## Validação e limite

- Três regressões específicas reproduziram as falhas antes da correção: foco da conta, foco do tesouro e formulário inert durante consulta.
- 14 testes direcionados aprovados após a correção: interface bancária, foco, módulo Northstar, controles financeiros e validação de empréstimos/repetição.
- Dois casos em Edge headless digitaram 12345 após três snapshots novos em cada campo; botões enviaram o valor e o token mais recentes.
- Conferência da instalação e do cadastro persistido aprovada. Nenhuma movimentação de dinheiro foi usada para comprovar digitação.
- Não houve observação de digitação no Skyrim nesta rodada, pois jogo/servidor foram fechados durante o trabalho. O dev testa ao reabrir. Não representa implantação pública nem homologação de dois jogadores.

## Reversão

Restaurar somente os arquivos de apresentação do backup correspondente caso necessário. A nomeação é operação separada: não restaurar inventários, bancos ou todo o mundo para reverter UI. Manter a autoridade financeira e os recibos vigentes.
