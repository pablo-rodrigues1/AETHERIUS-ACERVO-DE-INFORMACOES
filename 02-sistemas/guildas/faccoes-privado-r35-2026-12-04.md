---
titulo: Sete painéis de facções e cofre dos Ladrões no privado R35
tipo: sistema
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-04
tags: [guildas, faccoes, ladroes, cofre, privado]
relacionados: [README.md, diario.md, entrega-dev-2026-11-30/05-ladroes.md, ../../03-decisoes/ADR-0053-faccoes-e-cofre-privado-r35.md]
---

# Sete painéis adicionais — privado R35

Base H1 existente ampliada para onze painéis, preservando os quatro IDs e vínculos anteriores. Os sete novos são Ladrões, Stendarr, Dawnguard, Mão de Prata, Vampiros, Bruxas e Lobisomens. O padrão visual permanece Northstar/Norden em preto, branco e cinza, com emblemas próprios e lista lateral rolável.

## Gestão

- Líder nomeado pela autoridade de staff existente; convida por ID, remove membros, cria/atribui/exclui cargos, nomeia/revoga oficiais e consulta registros.
- Membro comum consulta membros e informações; cargos personalizados não concedem gestão.
- Contrabandistas são múltiplos e nomeados pelo Mestre dos Ladrões. A função permite o cofre e não permite gerenciar a guilda.
- Filiação simultânea é suportada no privado. O personagem de teste mantém os quatro vínculos anteriores e recebe liderança dos sete novos.
- Vampiros, Bruxas e Lobisomens são cadastros de facção nesta entrega. Não concedem maldição, profissão, XP, poder, transformação, cargo Alfa de RP ou pelagem. As telas pessoais do módulo Sobrenatural não foram importadas: seu código não está disponível na máquina nem acessível pelo repositório registrado.

## Sedes

Catálogos gerados dos registros vencedores da instalação privada, incluindo o par XTEL das portas. Stendarr: Salão dos Vigilantes (5 passagens, 6 referências). Dawnguard: Forte Dawnguard (6/11). Mão de Prata: Rocha da Forca (14/15). Ladrões: Cisterna em Riften (3/6), com o cofre sob controle independente.

Só o líder controla trancas; baús coletivos exigem filiação atual, baú do líder exige liderança atual. Não limpar inventários nem ativar NPCs/missões para reutilizar a sede. O Salão dos Vigilantes pode ser afetado pela história vanilla ou por mods: conferir o estado no jogo antes de liberar em outro servidor.

## Cofre dos Ladrões

Configuração em `config/thieves-vault.json`: interação na porta fechada para entrega e ponto interno na tesouraria para retirada. Estoque único em referência persistente protegida, sem inventário duplicado no painel. Apenas Mestre e Contrabandistas podem abrir a porta e retirar; os demais membros só entregam itens roubados elegíveis. Uma tranca geral destrancada não libera o cofre. Menu aberto não conserva permissão após revogação.

Cada linha identifica variante e quantidade; há confirmação antes da operação. Usar exclusivamente o InventoryJournal do SkySocial, com recibos nativos atômicos, nonce de sessão e revalidação de função/proximidade. Não recompensar o depósito com dinheiro. Retirada lava exatamente a quantidade confirmada, sem alterar encantamento, melhoria, nome ou carga. Restante permanece roubado. Eventos de entrega/retirada, origem e recibo são auditados; o registro pode ser refeito do journal após falha de gravação.

`src/stolen.js` mantém uma projeção recuperável do journal, não um segundo estoque. Roubo marca só unidades recebidas; transferências posteriores levam primeiro unidades roubadas. As transferências nativas com marcas usam o mesmo journal; variantes ambíguas são negadas. A marca do dono é fornecida em `skyStolenMarks`, sem fingir ícone nativo. Neste host não existe referência de retorno para rastrear largar/recolher: largar item marcado é bloqueado para evitar lavagem por esse caminho. Integrar um rastreador de referência antes de liberar essa operação. Itens equipados, livros próprios, insígnias e flags de quest/vínculo conhecidos são filtrados; `protectedItem(actor, entry)` permite ampliar a proteção por outros sistemas. Não anunciar certificação universal de itens de missão sem adaptador autoritativo.

## Instalação e rollback

`tools/deploy-factions-private.cjs` exige o caminho exato do sandbox e recusa inventário ocupado/fabricação/fala em andamento. Faz backup de fontes, configuração e estado, executa preflight e substitui somente o módulo do servidor com atualização do evento/renderer no cliente. Reutiliza propriedades nativas, preserva as filiações e compara o inventário antes/depois. Não toca Steam/Aetherius, ESP, bundle, ordem de carregamento ou servidor público. Em falha de instalação, repõe fontes e reinstala a base anterior; transações duráveis sempre se recuperam para frente, nunca restaurar inventário de jogador por cópia cega.

Para validar: `node --test tests/*.test.js`. Os operadores `tools/test-factions-live.cjs` e `tools/open-factions-example-live.cjs` são exclusivamente privados. O primeiro cria três clientes automatizados e itens identificados de QA, testa recibos/permissões/replay/lavagem, remove somente os itens de QA pelo journal e preserva o estoque anterior e o personagem humano. Não copiar estado, dados privados, backups ou operadores com caminhos pessoais para produção.

## Evidência e limites

196 testes automatizados aprovados; preflight com 247 referências e 104 tomos autorizado. Teste no servidor ativo com três bots confirmou depósito, lavagem parcial, preservação de variante, bloqueio de não membro/membro sem função/revogação, replay negado e recibos atômicos. Cliente real reconheceu `sky-guilds-y-r35-factions` e confirmou renderização visível com título Guilda dos Ladrões; diário sem transações pendentes. Prévia de cada novo painel conferida em 1280×720, com rolagem lateral e controles por função. Inventário humano e estoque preservados.

Conferência visual manual no Skyrim e teste com dois humanos continuam pendentes. Jogo minimizado; a restauração pelo controle do Windows falhou com `system cursor manager did not become ready`. O crash anterior de transição não é declarado resolvido por esta atualização. Público não homologado. Esta R35 não equivale ao ZIP 1.6.0 de outro desenvolvedor, que foi documentado no Acervo mas não localizado localmente.
