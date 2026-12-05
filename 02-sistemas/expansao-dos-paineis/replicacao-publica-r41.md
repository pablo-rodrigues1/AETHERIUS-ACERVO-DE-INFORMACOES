---
titulo: Aetherius SkyMP R41 - instalação, integração e homologação
tipo: processo
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [dev, instalacao, skymp, rollback, homologacao]
relacionados: [regras-e-integracao-r41.md, replicacao-publica-r40.md, ../guildas/replicacao-publica-r39.md]
---

# Passo a passo para o desenvolvedor do servidor público

O Acervo recebe documentação Markdown. Código, brasões e imagens estão no pacote local **Aetherius-Paineis-R41-Dev.zip**, entregue separadamente. Nenhum push neste Acervo instala código no SkyMP público. Esta revisão não substitui a base oficial nem habilita automaticamente física 3D.

## 1. Ler e separar as entregas

1. Ler [regras atuais R41](regras-e-integracao-r41.md), [R40](replicacao-publica-r40.md) e [Sacramento/avisos R39](../guildas/replicacao-publica-r39.md).
2. O pacote contém fontes de referência dos módulos próprios, recursos CEF e guias. Não contém Skyrim, mods comerciais, saves, banco de dados, inventários de jogadores, credenciais, ferramenta de administração privada ou DLL experimental.
3. O pacote é para integrar à versão vigente do servidor. Não copiar a pasta do laboratório sobre a produção. Residências oficial permanece no repositório do Miraak; Comércios é derivação independente com tabelas/recibos próprios.
4. Excluir da comparação operacional PIDs, portas locais, perfis fictícios, ofertas de teste e referências dinâmicas da máquina do laboratório.

## 2. Fazer backup e preparar homologação

1. Congelar uma revisão identificada de servidor, cliente e launcher.
2. Fazer backup coordenado do cadastro de Casas/funções, registros, banco/tesouro/empréstimos, cidadania/juramentos, pontos de banco/baús e propriedade dos imóveis.
3. Guardar journal de inventário, recibos de pagamento/coleta e outbox SQL no mesmo marco de recuperação. Não restaurar um inventário antigo isoladamente.
4. Criar ambiente de homologação com dados de teste novos; habilitar apenas os administradores desse ambiente.
5. Confirmar os contratos do fork: `makeProperty`, eventos autenticados, Profile_ID oficial, mundos/células, `InventoryJournal`, native UI bridge e identidade de sessão. Se faltarem, implementar o adaptador; não simular confirmação financeira.

## 3. Integrar Casas e persistência

1. Comparar `sky-houses/src` com a versão oficial. Preservar a instalação única e seus hooks de inventário, morte, negociação, construção e acesso a portas.
2. Incorporar `system.js`, `allegiance.js`, `records.js`, `runtime.js` e `core-bridge.js` com os novos módulos `commerce-territory.js` e `standard-war-zones.js`, além dos módulos de estandartes R40. Não omitir os cabeçalhos/importações dependentes.
3. Manter `state.version=1`; dados novos são aditivos. Não recriar Casas existentes.
4. `house.panelDisplay` ausente mostra a cidade; ao confirmar, guardar `{name,at,by}`. Somente o líder atual pode executar `panel-name-set`; validar nome, uma alteração por Casa e gravação atômica. Troca de líder não limpa esse campo.
5. `house.allegiance={hold,at,by}` usa o relógio do servidor. O cooldown é `15*86400000` milissegundos desde a última mudança. Repetir o mesmo juramento não reinicia o prazo. Aceitar somente os nove IDs canônicos.
6. Preservar as distinções: `house.hold/city` são a localização física; `allegiance.hold` é a lealdade. Uma operação fiscal nunca deriva seu alcance da lealdade.
7. Manter um Responsável da Moeda por Casa, incluindo Menores, sem permitir acumular Mão/Juramentado. Membro normal não ganha edição fiscal por ter um cargo criado.

## 4. Ligar território ao sistema de Comércios

Usar `connectCommerceTerritory(houses, adapter)` do módulo `commerce-territory.js`. É uma integração somente de leitura, independente da compra e do estoque.

O adaptador oferece `snapshot()` síncrono sobre cache autoritativo já mantido pelo sistema comercial. Cada item contém `id`, `name`, `city`, `hold`, `ownerProfile` e `purchased`. Não preencher esses campos a partir do navegador. O cadastro canônico da Staff e o vínculo municipal do comércio devem concordar.

1. Montar o cache após carregar o sistema de Comércios. Atualizá-lo após compra, venda, perda de proprietário e vínculo municipal.
2. Enquanto há mutação pendente, cache vencido ou serviço indisponível, retornar lista vazia. Não mostrar um antigo proprietário como atual.
3. Filtrar na Casa por cidade **e hold** físicas e por propriedade efetivamente adquirida. O modelo expõe `purchasedCommerces`; a UI não usa bancadas de `assets` nessa seção.
4. Retornar apenas identificação do estabelecimento e do proprietário. Não enviar estoque, funcionários, débitos ou dados de conta nessa lista.
5. No privado, o conector usa `state.available()` e `state.get()` do adaptador comercial, `tax_city_id` e os vínculos aprovados. No público, adaptar aos nomes reais do seu serviço; não copiar o host privado.
6. Não consultar SQL por jogador a cada tick. Um snapshot/cache compartilhado serve todos os painéis; revogar o conector ao desligar o módulo.

## 5. Integrar IPTU sem modificar Residências

1. Manter o contrato `aetherius-residence-city-taxes-v1` no adaptador de Casas e o contrato transacional oficial do backend.
2. Configurar cidades e propriedades com IDs estáveis e localização aprovada pela Staff. Nunca aceitar do jogador uma cidade livre.
3. Na autorização, validar identidade oficial da sessão, presença online, Casa atual, função atual, cidade e hold físicas da propriedade.
4. Permitir líder, Mão ou Responsável da Moeda dessa cidade. Negar Juramentado, guarda, membro, outra cidade da mesma hold e cidade aliada.
5. Travar a autoridade/vínculo na mesma transação SQL do recolhimento. Revalidar após operações assíncronas e antes do crédito.
6. Entregar ao inventário autenticado do coletor usando outbox durável e journal idempotente. Não lançar o mesmo crédito diretamente no tesouro.
7. Usar uma chave de operação única e persistida. Repetição/reconexão recupera o recibo; não paga novamente.
8. Comércios traduz o contrato para `commerce.collectTax`, com recibos comerciais independentes. Residências e Comércios não devem disputar o mesmo registro global do adaptador.
9. A coleta é na porta pelo E nativo. Autoridade fiscal não dá chave de entrada, estoque, permissão de venda nem acesso ao baú.

## 6. Preservar banco, dívida e calendário

1. Revisar as nove agências no cadastro público. O pacote inclui somente exemplo desabilitado; referências/células do laboratório não são autorização para produção.
2. Manter cada conta pessoal indexada por agência e jogador. Testar depósito em A e leitura em B sem saldo compartilhado.
3. Resolver a Casa Maior daquela agência para o tesouro. Validar permissão e atendimento presencial em cada saque/depósito; manter tokens/recibos.
4. Preservar o relógio/cursor financeiro durável. Taxas do reino e Cyrodiil vencem a cada 24 horas reais, inclusive após reinício. Nunca usar um dia do jogo ou reiniciar o prazo a cada login.
5. Cyrodiil debita o tesouro mesmo abaixo de zero. Depósito e arrecadação do banco entram no mesmo saldo, abatendo a dívida. Não criar uma conta de destino de jogador para a taxa de Cyrodiil.
6. Guardas recebem o valor exato configurado a cada 30 minutos reais pelo fluxo financeiro existente. Sem saldo suficiente, preservar a pendência; não emitir dinheiro fora do journal.
7. Empréstimos: conferir as três propostas e a confirmação no próprio banco, valores, prazos e juros exibidos. A menor começa em 15.000 septims e 14 dias. Não recalcular contratos antigos com uma tabela nova.
8. Preservar a trava definitiva do ponto bancário e a regra de sucessão do baú do Lorde. Não apagar seus registros na troca de líder.

## 7. Instalar o cliente Northstar e os brasões

1. Reconstruir os módulos com `build-standards-r40.cjs` e `build-panel-identities.cjs`; reconstruir Guildas com `build-ui.cjs`. Os nomes dos construtores são históricos, mantidos para compatibilidade.
2. Distribuir `client/aetheriusui` pelo launcher junto da versão de UI compatível. Incluir `shared/panels-r40.css`, `shared/panel-ornaments-r40.js`, módulo House completo e `modules/guilds/heraldry`.
3. Não embutir todos os SVGs na propriedade nativa serializada: respeitar o limite de 100 KiB por fonte. No privado foi usada atualização fragmentada com confirmação de cada parte; isso é ferramenta de operador, não protocolo a copiar para o público.
4. Registrar uma única instância do módulo House no host Northstar. Fechar/atualizar pelo ciclo suportado; não apagar o root do host ou o rascunho de outro sistema.
5. Abrir H: foco/cursor utilizáveis, movimento bloqueado; fechar por Esc restaura apenas os controles pertencentes ao painel e respeita morte/roubo/negociação/bolsa/construção.
6. Confirmar o nome cosmético sem consumir a única escolha de um jogador real. Usar uma Casa descartável de QA.
7. Validar as doze definições de guilda, incluindo Thalmor. Preservar Ouvinte/Oradores, cofres, chamados, portas, bilhetes e permissões. Thalmor não cria uma sede física automaticamente.
8. Tema comum só nos painéis próprios; não substituir inventário, diálogos, TAB ou livro nativo por imitação CEF. Mãe Noite mantém áudio/legenda privados separados dos avisos de HUD.

## 8. Completar a parte física ainda pendente

Esta etapa **não está entregue como funcionalidade pronta**. Não remover o bloqueio de capacidade para fazer os botões aparecerem.

1. Produzir os NIFs de mastro/tecido e costas, XML de física, pesos e texturas. O desenho deve corresponder ao catálogo e usar cache por hash/revisão; não materializar todas as combinações possíveis.
2. Implementar provedor nativo compatível com o FSMP real instalado. Verificar versão/API/assinaturas antes de criar sistemas de tecido. Nenhum ponteiro de uma compilação diferente deve ser forçado. Referência de pesquisa: [Banner Physics](https://github.com/jpsteel/skyrim-hdt-banners); eventual reutilização exige respeitar sua licença.
3. Preencher o contrato `mp.__skyStandardsNative` e o renderer do cliente descritos na [R40](replicacao-publica-r40.md). Remoção deve ser idempotente, inclusive após falha de gravação/recuperação.
4. Salvar costas com `at/expiresAt=at+1800000`; expirar mesmo offline. O chão não recebe vencimento. No evento `_skyHouseStandardPlacement`, implementar `remove-begin`, `remove-pulse` e `remove-cancel` com token, mundo, distância, alvo atual, intervalo de pulsos e dez segundos medidos no servidor.
5. Replicar o snapshot `skyHouseStandardZones` ao renderer do mapa. Usar círculo local de `standard-war-zones.js`, cor `design.field`, revisão e nome da Casa. Não traduzir para a lista antiga de holds inteiras em guerra.
6. Desenhar somente na camada Guerra, calibrando coordenadas do mundo contra o mapa Northstar real. Validar centro, escala, inversão Y, bordas e dois pontos conhecidos. Hover deve consultar distância exata, mundo e precedência, sem mostrar nomes de outra camada.
7. Aplicar limites locais: oito tecidos próximos combinados, descarte fora de alcance e quando o ator sai da célula. O orçamento inicial de 20 ossos/tecido e textura 512 é meta de projeto, ainda não uma medição de recursos homologados.
8. Testar equipe/inimigo, segurar/soltar E, afastar-se, morte, stream-out, reconexão, remoção, 30 minutos reais, sobreposição, troca de cor e dois clientes observando o mesmo mastro/costas.
9. Somente depois registrar `groundVerified/backVerified/fsmpVerified` verdadeiros com evidência da compilação exata e habilitar o recurso para os jogadores.

## 9. Executar os testes e a aceitação pública

Executar `node --test tests/*.test.js` em cada módulo próprio que contém esses testes. O snapshot desta entrega registrou Casas 230, Guildas 213 e Construção 136 aprovados. Executar também os testes da base oficial de Residências/Comércios ao adaptar os contratos reais.

| Cenário entre contas reais A/B/C | Resultado esperado |
|---|---|
| Rei/Lorde e Mão gerenciam sua Casa | Ações válidas aceitas; troca de sessão/cargo revoga imediatamente |
| Nome cosmético | Líder muda uma vez; Mão/membro não; sucessão não reinicia |
| Lealdade | Nove escolhas; antes de 15 dias recusa; fronteira exata aceita |
| Território | Cidade leal no Rei correto; comércio comprado só na própria cidade; nenhuma bancada |
| IPTU | Líder/Mão/Moeda recolhem na própria porta; outra cidade e Juramentado recusados |
| Inventário/tesouro | Coleta uma vez no inventário; depósito posterior no banco; sem duplicação na reconexão |
| Banco | Agências pessoais independentes; dívida abaixo de zero; taxa de 24h e salários de 30min sem duplicidade |
| Imóveis | Cidadania de sete dias; um residencial e um comércio; cinco funcionários |
| UI e controles | Scroll dos tributos, foco, cursor, Esc e controles funcionam com os demais sistemas |
| Guildas e Mãe Noite | Filiação e permissões corretas; só líder/Ouvinte ouvem/leem; pendência no login; recusa definitiva |
| Parte 3D | Bloqueada até a etapa 8; depois validada em dois clientes reais |

Não alterar o relógio de produção para antecipar impostos/salários. Usar relógio injetado em testes isolados ou registros de QA específicos na homologação.

## 10. Publicar e recuperar

1. Assinar/conferir o manifesto SHA-256 da entrega e registrar a revisão de servidor e launcher.
2. Liberar primeiro as partes homologadas; o 3D continua desligado enquanto a etapa 8 não passar.
3. Instalar novos binários/ESP/SWF com a janela de manutenção e clientes fechados; não sobrescrever um bundle ativo.
4. Observar erros de sessão, recibos pendentes, rejeições territoriais e custo de rede. O estado idêntico das zonas não deve ser retransmitido continuamente.
5. Rollback: desligar o novo módulo/renderer, voltar ao pacote anterior coordenado de servidor/cliente e reconciliar journal/outbox antes de reabrir operações financeiras.
6. Nunca restaurar apenas saldos, apenas inventário ou apenas SQL para tentar apagar uma operação que já entregou dinheiro. Conciliar pelo recibo durável.

O pacote e esta documentação não afirmam homologação pública. Registrar os resultados reais da equipe no Acervo após a implantação de homologação.
