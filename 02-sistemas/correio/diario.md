---
titulo: Diário de Cartas e Serviço de Mensageiro
tipo: historico
status: ativo
responsaveis: [pablo-rodrigues1]
atualizado: 2026-12-24
tags: [diario, correio]
relacionados: [README.md]
---

# Diário de Cartas e Serviço de Mensageiro

## Resumo
Registro cronológico do desenvolvimento, do mais recente para o mais antigo. Entradas curtas.

## 2026-12-24, sexta entrada (Claude Opus 5.6, orquestrador)

- **Entrega:** Correio ligado no servidor oficial com a v0.55.0. O console da partida mostrou o módulo ativo e nenhuma falha.
- **Próximo passo:** teste da staff no servidor oficial, com mais de um jogador.

## 2026-12-24, quinta entrada (Claude Opus 5.6, orquestrador)

- **Feito:** ajustes pedidos pelo diretor depois do primeiro teste em jogo.
  - O endereço postal passou a ser o nome do personagem. Um código de 4 caracteres só aparece quando duas pessoas têm o mesmo nome.
  - As nove caixas foram para paredes, na altura do peito e perto dos quadros de missão. Em Whiterun, a caixa fica sobre a mureta, no ponto escolhido pelo diretor.
  - O fundo das telas ficou preto transparente, como em Classes.
  - Correção para digitar `?` com AltGr no teclado brasileiro.
- **Testado:** 13 suítes automáticas sem falhas. Posição das caixas conferida por cálculo.
- **Próximo:** segundo teste em jogo, principalmente do AltGr e das caixas. Depois, refazer a entrega final, que ficou desatualizada.

## 2026-12-24, quarta entrada (Claude Opus 5.6, orquestrador)

- **Feito:** Correio montado no servidor local com as outras mudanças da próxima versão. O módulo ligou sem falhas.
- **Testado:** 13 suítes automáticas com banco de laboratório.
- **Próximo:** roteiro em jogo com o diretor.
- **Em aberto:** por quanto tempo guardar as cartas. O diretor sugeriu três meses reais.

## 2026-12-24, terceira entrada (Claude Opus 5.6, orquestrador)
- **Decisões do diretor:** só o superadmin lê e modera as cartas. A permissão de uso da retextura dos papéis (JaySerpa, Nexus 46201) está confirmada.
- **Feito:** a área Correspondências inteira ficou restrita ao superadmin, e não só a leitura, porque a lista também permitiria descobrir o autor de uma carta anônima. Vale na configuração e no padrão do código. Mudança na árvore da próxima versão, ainda não publicada.
- **Testado:** suítes automáticas do Correio com banco de laboratório. Moderador e administrador são recusados, com a tentativa registrada na auditoria.
- **Em aberto:** por quanto tempo guardar as cartas. Hoje nenhuma é apagada.

## 2026-12-24, segunda entrada (Claude Opus 5.6, orquestrador)
- **Feito:** telas do Correio e de Profissões refeitas, com mais desenhos, mapa das rotas e uma pequena história para cada ofício. O diretor aprovou o visual. A pasta de entrega foi montada, sem publicação.
- **Decisões do diretor:** Mensageiro e Guarda passam a ocupar a especialização ([ADR-0089](../../03-decisoes/ADR-0089-servicos-publicos-como-especializacao.md)). O menu do E ganha "Entregar Carta em Mãos", só para quem é o destinatário. A carta abre sozinha ao ser retirada ou aceita. Depois de uma recusa, 5 minutos de espera. Carta recusada e devolvida na origem paga 1 septim. O Selo Real também pode ser violado.
- **Testado:** suítes automáticas em cópia limpa das versões oficiais e telas em navegador com dados fictícios. A validação em jogo é a etapa prevista com a Staff.
- **Próximo:** partida de laboratório com a versão final e autorização do diretor para publicar.
- **Bloqueios:** permissão de uso da retextura dos papéis e permissões da Staff.

## 2026-12-24 (Claude Opus 5.6, orquestrador)
- **Feito:** arte aplicada em todas as telas. Servidor, interface, caixas e painel da Staff juntos numa camada do servidor local, sobre a v0.54.7.2 (cliente v0.54.6). Revisada e aprovada para instalação, que ainda não foi feita.
- **Testado em laboratório:** o servidor liga com o Correio e o painel da Staff consulta uma carta de teste com auditoria gravada. As telas passaram em navegador, com dados fictícios. Nada foi testado em jogo.
- **Decisão:** com o Correio ligado, a atualização do servidor local para se a versão oficial mudar, até o Correio ser adaptado ou desligado.
- **Próximo:** instalar no servidor local com aval do diretor e fazer o primeiro teste em jogo, com dois jogadores para o ciclo de entrega.
- **Bloqueios:** nenhum para o teste. O turno da Guarda nova ainda não conversa com o do Mensageiro. Seguem em aberto as permissões da Staff, o prazo de retenção e a permissão de uso da retextura.

## 2026-12-21, terceira entrada (Claude Opus 5.6, orquestrador)
- **Feito:** servidor completo entregue e revisado: envio, transporte, roubo e recuperação, violação com gazua, Selo Real, categorias e histórico, morte permanente e receita de gazuas do Artífice. Tela Mensagens pronta. Arte de papéis e selos aprovada pelo diretor. O servidor foi testado com banco real e inventário simulado; nada foi testado em jogo.
- **Decisão:** as gravações do Correio passam uma por vez, para impedir carta ou moeda duplicada. Com 100 jogadores simultâneos, uma confirmação pode levar cerca de 1 segundo.
- **Próximo:** aplicar a arte em todas as telas e juntar servidor, interface, caixas e painel da Staff no servidor local, sobre a v0.54.2. Depois, revisão de segurança e teste em jogo.
- **Bloqueios:** nenhum. Seguem em aberto as permissões da Staff, o prazo de retenção e a permissão de uso da retextura.

## 2026-12-21, segunda entrada (Claude Opus 5.6, orquestrador)
- **Feito:** plugin das 9 caixas pronto, ainda não instalado. Formato das mensagens fechado e testado. Painel da Staff entregue e revisado, ainda sem ligação com o servidor. Nada foi testado em jogo.
- **Decisões do diretor:** a interface segue a Northstar. O TAB ganha a opção "Mensagens", com o ícone de Missões, para escrever cartas e guardar o histórico, que o jogador pode deletar ou organizar em categorias. Postar continua só na caixa. Selos em cera com relevo, fitas e cordão.
- **Decisões:** deletar uma carta só a tira da visão do jogador; o arquivo da Staff permanece. Até 20 categorias por personagem.
- **Decisão do diretor:** a profissão Mensageiro fica na categoria **Serviços Públicos**, junto da Guarda.
- **Próximo:** terminar o núcleo do servidor e os ajustes da interface; depois, a tela Mensagens com a arte nova.
- **Bloqueios:** nenhum. A permissão de uso da retextura de papel (Nexus 46201) precisa ser conferida antes da entrega.

## 2026-12-21 (Claude Opus 5.6, orquestrador)
- **Feito:** levantamento das 9 caixas e contrato técnico entregues e revisados. São análises estáticas; nada foi testado em jogo.
- **Decisões:** uma caixa por capital na posição principal do levantamento. A moeda é o Septim físico do inventário. O ciclo de cartas grátis segue o início do benefício na Loja, então renovação e upgrade abrem ciclo novo. Os turnos de Guarda e Mensageiro são exclusivos entre si. As cartas não são apagadas enquanto não houver política de retenção.
- **Próximo:** criar o plugin das caixas e fechar o formato das mensagens; depois, servidor, interface e painel da Staff em paralelo.
- **Bloqueios:** nenhum. Aguardam o diretor: permissões da Staff e prazo de retenção.

## 2026-12-21 (Claude Opus 5.5, orquestrador)
- **Feito:** sistema iniciado. Plano por componente: caixas no mundo (W1), mapa e contrato (S0), servidor (S1), Northstar (C1), painel da Staff (A1), camada local (L1) e revisão de segurança.
- **Feito:** os assets do Skald's Mail (modelo e texturas da caixa, com permissão do autor e crédito) são a base visual. O mod original não é usado.
- **Próximo:** aprovar as posições das 9 caixas e o contrato, depois implementar servidor e interface em paralelo.
- **Bloqueios:** nenhum.
- **Decisões:** a escrita no MO2 e no plugin de mundo só acontece após aprovação do orquestrador; o envio de cartas só liga com arquivo integral e moderação funcionando.
