---
titulo: Modo de criação no L e migração dos acampamentos
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Modo de criação no L e migração dos acampamentos

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Comportamento pedido

Tecla **L** abre menu de criação com aparência do inventário normal: lista de objetos construíveis e, ao lado, materiais necessários/disponíveis e resultado. Escolher uma receita abre a prévia de posicionamento como The Sims; confirmar monta somente se ainda tiver materiais e permissão. O mesmo fluxo passa a servir ao acampamento. **Acampamento continua exigindo grupo**, mantendo sua entrada/contexto de Grupo; L é atalho para o mesmo serviço, não um segundo acampamento independente.

O pedido atual descreve o comportamento; nenhum vídeo foi disponibilizado nesta entrega. Não alegar cópia quadro a quadro. O módulo de Tendas já possui colocação/rotação, terreno, persistência e reconstrução; aproveitar sua autoridade, não substituí-la por spawn livre do cliente.

## Menu e foco

Seguir Northstar/nativo-primeiro. Preferir uma sessão de inventário/crafting com modelo separado, filtrada para receitas de construção. Não reutilizar ContainerMenu para permitir retirar materiais sem transação. Escolha nativa é intenção; interceptar criação vanilla para nunca conceder resultado local antes de resposta. Se a bridge atual não suportar lista de construções, o dev entrega SWF/bridge específico; CEF temporário deve ser declarado, sem chamar de inventário nativo pronto.

Campos por receita: ID estável, nome pt-BR, categoria, imagem permitida, descrição, saída, ingredientes com quantidade necessária/disponível, ferramenta não consumida, limitações de grupo/local, estado “Materiais insuficientes”/“Requer grupo”/“Indisponível”. Catálogo autorizado é calculado no servidor; não enviar receitas secretas de guilda a todos.

L só abre fora de outro menu/modal/texto. Quando editando livro ou digitando nome, a letra L deve ser escrita, não abrir a construção. Confirmar não digita no jogo por baixo. Escape cancela/fecha e libera somente o foco desta sessão; fechamento por morte, desconexão, erro e troca de instância deve ter a mesma limpeza. Validar colisão de atalhos existentes no Northstar/servidor, preservando Y Guildas e o acesso atual de Grupo.

## Prévia e controles propostos

Default de UX a implementar: mover mouse aponta o chão e move o fantasma translúcido; Q/E giram, roda ajusta altura dentro de limite; Shift reduz o passo; M1 confirma, M2/Esc cancela. Legenda indica controles. Um modo inválido fica vermelho e não confirma. Não consumir materiais ao selecionar ou girar. Não mover/criar referência de mundo compartilhada a cada movimento de mouse: prévia é local e sem colisão.

Na confirmação, enviar `sessionId`, `requestId`, `recipeId`, `placementRevision`, posição/rotação propostas e origem de contexto (L/Grupo). Servidor calcula receita e limita mundo/instância, alcance, volume, superfície, inclinação, colisão, terreno permitido e proximidade de portas/baús/portais. O cliente não escolhe baseId, spawn count ou custo. Manter restrições de acampamento existentes; ritual tem whitelist própria. Não aceitar NaN/Infinity ou escalas negativas/objetos gigantes.

## Transação de montagem

1. Identificar jogador e sessão atuais; bloquear confirmação duplicada/em paralelo para o mesmo requestId.
2. Revalidar grupo **na confirmação** de acampamento; sair/desfazer grupo durante a prévia impede construir. Preservar regra atual de líder montar/desmontar e cada integrante liberar sua própria tenda, salvo mudança explícita futura.
3. Validar área/colisão com fonte do servidor e reavaliar materiais, ferramentas, vida, instância e inventário livre.
4. Reservar IDs estáveis do conjunto e journal. Gravar débito dos materiais, registro da construção e outbox de spawn numa operação durável. Objeto só se torna utilizável quando a transação estiver confirmada.
5. Criar/desativar, posicionar com segurança e habilitar referências. Repetir outbox reutiliza as mesmas referências por constructionId, sem nova cobrança. Modelo pronto após ACK do mundo.
6. Fechar prévia e devolver controle; publicar objetos a observadores próximos e persistir para reconexão/stream-in.

Se o addon não oferece transação conjunta de inventário e entidades, usar saga com reservas/recibos comprovados e compensação idempotente. Não executar `inventory -= custo; spawn(); save()` e chamar isso de transacional. Falha de spawn depois do débito fica em recuperação, sem novo débito ou item grátis por retry.

## Migração do sistema de acampamento

Auditar revisão pública do SkyTents/SkySocial antes de alterar. Preservar IDs de grupo/projeto, donos e referências colocadas, ocupação de cama, tendas montadas, móveis, inventários e permissões. Converter catálogo antigo para receitas do novo menu, mantendo materiais governados; receitas não levantadas ficam desativadas. Não apagar todos os acampamentos para fazer o menu parecer vazio.

Fluxo Grupo -> Acampamento e tecla L usam a mesma factory de sessões e o mesmo commit. O líder continua responsável pela estrutura de grupo. Jogador sem grupo pode abrir L para receitas independentes, como Sacramento, mas a opção de acampamento mostra bloqueio e não permite confirmação. Desmontagem respeita ocupantes/inventários e política de devolução já vigente; não inventar refund integral repetível.

O índice de terreno depende da ordem/versão dos plugins; reconstruir por checksum quando a instalação muda. Preservar verificações de colisão, navmesh e stream-out. Não chamar `SetPosition`/destroy de objetos utilizados/ocupados em hooks de animação; enfileirar em update seguro. Itens decorativos do ritual não herdam automaticamente direitos de cama/repouso de tenda.

## Dados e adaptação

Persistir `constructionId`, `recipeVersion`, `ownerCharacterId`, `groupId` opcional, transform, world/cell/instance, estado, lista de referências, debitReceipt e timestamps. Autorização de retirar/mover deve considerar dono/grupo atual, não apenas quem tem o painel aberto. Auditar criar/mover/desmontar/compensar.

`placement()` da referência verifica grupo, duplicidade de custos, material e resultado de validação de local fornecidos por fonte confiável. **Não é validador de geometria nem executor de inventário**. O adapter de Tendas fornece o resultado de local e o journal faz o commit.

## Testes obrigatórios

Sem grupo -> acampamento negado por L e por pacote forjado. Grupo desfeito entre seleção e confirmação -> negado sem custo. Faltou material após trade -> negado. Repetir requestId -> um conjunto e um débito. Dois clientes veem mesma rotação; reconectar/atravessar célula/reiniciar preserva. Cancelar prévia não cria nada nem cobra. Esc, livro, inventário e L não deixam câmera, mouse ou movimento presos. Terrain index antigo falha explicitamente e não desliga a validação de posição.
