---
titulo: Integração de Governos, Bancos, Murais e Estandartes R67
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-14
tags: [governos, skymp, bancos, murais, estandartes]
relacionados: [README.md, validacao-r67.md, ../../03-decisoes/ADR-0083-banco-por-mandato-r67.md]
---

# Governos, Bancos, Murais e Estandartes no Aetherius RP

Entrega R67 de 14/12/2026. Responsável pelo sistema no Acervo — Melekyy. O pacote integra nove Casas Maiores, 34 Casas Menores, controles de entradas, bancos, murais e estandartes. A instalação de referência é o SkyMP privado. O checklist de homologação deve ser executado na réplica do servidor público com o launcher oficial.

## 1. Conteúdo e ordem de integração

| Caminho | Uso |
| --- | --- |
| `server/systems/sky-houses` | Regras de Casas, administração, vínculos, governo, portas, bancos, baú de Lorde, impostos, estandartes e mapa. |
| `server/systems/sky-notices` | Murais nativos, publicação, conteúdo, taxas, sessões e interação cliente. |
| `install-governos.cjs` | Entrada para o bootstrap existente. Expõe `preflight`, `install`, `prepareSocialClient` e `prepareClients`. |
| `client/northstar` | Módulo `house` e seus recursos. As propriedades SkyMP enviam os demais componentes e as rotinas de mundo. |
| `client/Data` | Recursos do projeto para o mastro, estandarte de costas e personalização das guardas. O cliente deve receber todos os arquivos pelo manifesto aprovado. |
| `native/standards` e `tools/estandartes` | Fontes nativas e scripts de criação/compatibilidade. |
| `validacao` | Matriz por cidade e entrada, cobertura, evidências e sequência de QA. |
| `SHA256.json` | Inventário de caminhos, tamanhos e hashes. |

Para executar o conjunto portátil no pacote extraído, abra `server/systems/sky-houses` e rode `npm test` com Node 20 ou superior. Os arquivos de journal sob `tests/fixture-inventory` servem ao teste isolado. Em produção, ligue o journal efetivo do fork. Para repetir a auditoria de referências no addon da réplica, execute `node tools/audit-governments.cjs <pasta-do-servidor> server/systems/sky-houses server/systems/sky-notices validacao/governos-replica.json` com o Node da mesma ABI do addon. O auditor abre outra instância com porta 17889 e sem storage do mundo.

1. Abra uma réplica do público. Registre a versão do Skyrim, SKSE, Skyrim Platform, SkyMP/Node, Northstar, FSMP, esqueleto e ordem de plugins de servidor e launcher. Garanta uma conta de Staff e duas contas de teste autenticadas.
2. Faça backup consistente do código, manifesto, configurações, estado de Casas/Murais, reservas, journal de inventário e banco de dados de Residências/Comércios. Registre os IDs históricos das nove agências. Preserve a pasta de estado original, registros de cofres e recibos. Não reutilize os IDs de um banco desativado em outra cidade.
3. Integre o módulo por meio do bootstrap existente. Em um fork que já registra Casas e Murais, escolha uma única implementação para cada propriedade, evento e rota. Pare o servidor para carregar o conjunto novo numa inicialização limpa.
4. Disponibilize o journal do sistema de inventário como `mp.__skySocial.journal`. O fork precisa suportar `commit`, `transactions`, `locked` e o recibo persistente `private.skySocialReceipt`, além da política de bloqueios em `isLocked`. Preserve as interfaces de morte e de outros menus. Quando o host usa os módulos legados de foco compatíveis, rode `prepareSocialClient(socialClient)` e `prepareClients(clientModules)` antes do registro dos callbacks. No host oficial com árbitro próprio, conecte a mesma prioridade e recuperação de foco ao fechar.
5. Copie `client/northstar/modules/house` no diretório `modules` do aetheriusui oficial. Registre o módulo no manifesto existente e carregue `standards.js`, `house-render.js`, `house-module.js` e os estilos da revisão. Preserve os demais slots e telas. A integração usa o slot radial 10 se estiver livre no host. Confirme no manifesto a tecla/modal que o painel público já usa.
6. Instale `SkyHouseStandards.esp` no servidor e clientes. Use o mesmo índice pleno no launcher de todos os clientes. `SkyHouseSentinel.esp` é um patch opcional da guarda e precisa das dependências Sentinel correspondentes, adquiridas na distribuição autorizada. Distribua modelos, texturas, XML e os componentes SKSE do projeto pelo launcher. Regere ou recompile para o Skyrim/SKSE/ABI efetivo se ele diferir da versão privada. O compilador de `native/standards` exige CMake, MSVC em C++23 e CommonLibSSE-NG. Valide o FSMP e o esqueleto instalado. O material do mastro usa textura gerada no cliente; garanta permissão de escrita no destino do adaptador. Material de referência e plugins originais do Missives/Sentinel são dependências externas.
7. Revise `config/banks.json` e `config/boards.json` da candidata nas pastas dos módulos. O exemplo dos bancos começa com `enabled: false` e `validated: false`. Para cada capital, confirme célula/mundo, posição, raio, `vaultAnchor`, `vaultBase` e, quando existir, mobiliário. Mantenha o ID compatível com o estado público. Só habilite após caminhar até o ponto numa réplica. Para um ponto sem mesa, use `interaction: proximity`. Para atendimento em referência, confirme tipo, célula e alcance do alvo. O ponto fixado pelo Rei sobrepõe a configuração inicial.
8. Instale a versão de Missives do launcher e confirme cada referência de mural/vão de Open Cities e os acionadores antigos no catálogo. O pré-voo exige os nove murais e valida todas as referências fornecidas. Remova do catálogo de produção as variantes ausentes do seu load order, mantendo ao menos uma entrada funcional por capital.
9. Com o servidor da réplica carregando o mundo e o journal, rode `preflight` e `install`. Registre a integração antes de abrir acesso externo. Aponte o painel ADM para a mesma instância de `Houses`, usando a identidade autenticada da Staff. A rota oficial de nomeação deve chamar `houses.recognize` com o ID da Casa existente em uma sucessão, para manter o mandato, frações e registros. Revalide a política de Staff do fork antes da chamada. Resolva o ID apresentado no jogo para `profileId` no servidor.

```js
const path = require('node:path');
const governments = require('./governos/install-governos.cjs');

const options = {
  stateDir: path.resolve(serverDataDirectory),
  adminProfiles: verifiedStaffProfiles,
  bankLocations: validatedBankCatalog,
  boards: validatedBoardCatalog,
  standardClientIndex: launcherManifest.standardFullPluginIndex,
  core: northstarOfficialServer
};

governments.preflight(mp, options);
const { houses, notices, unregisterNorthstar } = governments.install(mp, options);
```

`serverDataDirectory`, `verifiedStaffProfiles`, catálogos, manifesto e `northstarOfficialServer` vêm do host público. `stateDir` deve conter as subpastas `sky-houses` e `sky-notices` correspondentes à implantação atual. O módulo Northstar registra os comandos `snapshot`, `snapshotPart`, `action` e `close` uma vez. Preserve o mecanismo autenticado de entrega do SDK. Em erro de inicialização, descarte o processo de staging, corrija a configuração e inicialize novamente.

## 2. Regras de administração e permissões

| Perfil | Casa e guarda | Portas | Economia |
| --- | --- | --- | --- |
| Staff autorizado | Reconhece a Casa e nomeia o titular | O cargo de Staff não concede controle de portas por si | Valida configuração e migração com os registros da instalação. |
| Rei | Governa uma capital, administra Casa e guarda | Castelo e portões cadastrados da própria capital | Banco pessoal, tesouro da própria cidade e fixação do ponto uma vez por mandato. |
| Mão do Rei | Administração delegada da sua Casa nos termos do painel | Controle de tranca reservado ao Rei | Operações autorizadas do tesouro da sua cidade. Confirmar acesso conforme o cargo e função no servidor. |
| Juramentado ou Guarda | Juramentado gerencia a guarda conforme regras vigentes. Guarda real pode editar avisos oficiais | Interação sujeita à tranca | Cargo militar não autoriza tesouro nem arrecadação de mural. |
| Coletor nomeado da capital | Cargo próprio da sua Casa, separado de Rei, Mão e Juramentado | Interação sujeita à tranca | Coleta taxas do mural local. Ações de banco seguem a permissão da Casa Maior. |
| Lorde | Governa cidade menor reconhecida, mantém membros, Mão e Coletor | Somente salão de sua cidade | Gere o baú da Casa e patrimônio local. |
| Mão ou Coletor do Lorde | Atua na Casa Menor conforme função delegada | Sem controle de tranca | IPTU permitido apenas no território fiscal local. Sem tesouro ou taxa bancária da cidade menor e sem coleta de mural de capital. |
| Integrante ou visitante | Consulta e operações públicas conforme vínculo | Tranca vale para todos em ambos os lados | Conta pessoal em agência pública e baú de Lorde quando aberto ao público. |

Casas Maiores e Menores têm até 20 integrantes incluindo o titular e a Mão. Casas Maiores têm corpo de guarda separado de até 60. Nome de cargo criado pelo jogador não concede autoridade. Uma Casa Menor exige Casa Maior reconhecida na Hold geográfica. Lealdade política não desloca a jurisdição do imóvel ou a cidade do salão. A verificação de Residências/Comércios deve usar o mapa fiscal e os adaptadores públicos reais. Ligue esses adaptadores existentes e rode seus testes de integração e migrações PostgreSQL. O ZIP não substitui os módulos de propriedade desses sistemas.

## 3. Portas, blips e replicação SkyMP

- Catálogo de entrada no módulo `castles.js` e em `config/saloes-lordes.json`. Cada referência usa `idLocal:Plugin`. Preserve a cadeia anterior de `onActivate`, `onTakeItem` e `onPutItem`. Uma ativação não consumida deve seguir para o próximo sistema ou para a ação nativa do jogo.
- Para uma entrada nativa de carregamento, valide `REFR`, base `DOOR`, célula e o `XTEL` nos dois sentidos. Portas físicas sem `XTEL` usam estado de abertura nativo. O servidor controla `castleLocks` e envia `skyHouseCastleWorld`; o cliente atualiza referências carregadas, inclusive ao entrar no raio. Envie a destranca como estado explícito e confirme nova ativação em cada sentido.
- `bank-point-place` é disparado pelo botão **Fixar banco aos meus pés**, após confirmação em **Banco do reino**. Servidor confirma o titular atual, obtém a posição do ator autenticado e grava a agência com revisão e mandato. Um segundo pedido do mesmo mandato é recusado. Após sucessão, o novo Rei pode confirmar uma posição. A agência existente permanece disponível enquanto ele não o faz. A confirmação invalida sessões do ponto anterior e replica o novo blip. Cofre, conta, tesouro e histórico continuam com o mesmo ID.
- O painel público deve deixar `positions`, `role`, `profileId` e permissão sob autoridade do servidor. O SDK fragmenta snapshots grandes por identificador e índice. O servidor valida sessão e revisão ao aplicar uma escrita. O editor de brasão aguarda a consulta em andamento, envia a edição uma vez e permite tentar novamente quando houver erro. A revisão atualizada informa sucesso. Erro de rede após o commit exige consultar a revisão antes de repetir.
- O baú da Casa Menor tem reserva persistente. O Lorde escolhe o ponto uma vez por mandato e pode abrir ou fechar o acesso ao público. Novo Lorde pode realocar o mesmo depósito. Preserve a referência e dados de itens com variantes.

## 4. Banco e mural da capital

Cada agência tem um cofre registrado. Interações são por sessão, próximas do ponto, na mesma célula, com revisão e token válidos. O servidor troca o token após operação. A ausência de Rei permite conta pessoal na agência ativa, com tesouro oculto. Operações da tesouraria são independentemente autorizadas por Casa. Não associe a nomeação do Rei à criação de outra agência ou cofre.

O Missives abre mural pela referência em E, com publicação comum e avisos oficiais por cidade. Integre a autoridade de Casas pela `attachGuardNotices`. Os avisos oficiais seguem o vínculo real no servidor e a integração autoriza Rei/Mão da Casa Maior, Juramentado e integrantes da guarda conforme a ação. Perda de função tem efeito no mural aberto. O quadro mantém capacidade independente de 50 anúncios comuns e 20 oficiais por cidade. A publicação comum custa 5 Septins. Somente o Coletor nomeado da capital dona do mural pode recolher a receita. A taxa fica no caixa do mural e segue ao inventário do coletor autorizado. O cofre bancário fornece o testemunho do recibo sem alterar o saldo de conta ou tesouro. Sem journal pronto ou agência válida, a operação de taxa é recusada.

## 5. Estandartes, armaduras e mapa

O servidor guarda a revisão do brasão, a cor, o tecido, a sujeira e os dados de posicionamento. O renderizador v8 gera e identifica as texturas a partir do desenho validado. O mastro usa `skyHouseStandardGround` e a roupa das costas usa `skyHouseStandardBack`, com atualização para proprietário e vizinhos quando aplicável. O equipamento de costas usa o slot 58 e IDs de armadura do plugin. Compare o slot com o conteúdo do launcher. Em caso de conflito, revise o pacote antes de ativar o recurso.

Cada mastro é reconstruído para o cliente quando entra na área. A cor de domínio permanente segue a titularidade da região. O mastro pode dar prioridade temporária à Casa que o colocou. Remover o mastro exige cinco minutos no alcance e restaura a apresentação anterior de domínio. As cores das armaduras de guarda acompanham a Casa Maior com os modelos e texturas próprios da instalação. Teste as duas categorias de armadura e escudos no cliente com Sentinel e no perfil vanilla aplicável. Aplique os dados às duas máquinas usando o mesmo manifesto. O servidor fixa o índice de `SkyHouseStandards.esp` recebido do launcher; dados vindos de cada cliente não o alteram no adaptador público.

## 6. Homologação antes de liberar

1. Abra `validacao/governos.json`. Passe por cada uma das nove capitais e 34 cidades menores da matriz. Raven Rock, Skaal Village e Tel Mithryn pertencem ao catálogo de Solstheim e ficam fora das nove Holds. Se o público tiver esses assentos ou localidades novas, cadastre a regra e as referências explicitamente antes de testá-los.
2. Com duas contas reais, teste Rei, Lorde, Mão, Coletor, Guarda, membro e visitante. Para cada entrada da matriz, abra pelo lado A e B, tranque, tente com as duas contas, destranque e atravesse em ambos os sentidos. Repita após reconectar e reiniciar a réplica. Em Falkreath, a porta padrão foi encontrada; três pares exigem o plugin opcional COTN Falkreath. Valide esses pares se a réplica tiver o plugin.
3. Em cada capital, faça depósito, saque pessoal, tentativa de saque no tesouro de outro Rei, depósito no próprio tesouro e reabertura. Confirme que o blip aparece só no alcance esperado. Dê a liderança ao sucessor enquanto a outra conta mantém o banco aberto. Teste o ponto anterior antes da mudança, altere uma vez, tente uma segunda vez, verifique a invalidação da sessão, confirme a posição em ambos os clientes e compare saldos, reserva e recibos após reiniciar.
4. Em cada mural, publique uma carta, confira o débito de 5, publique um aviso com um Guarda, teste edição e revogação enquanto o quadro está aberto. Tente recolher com um Lorde, um Coletor de outra capital e o Coletor local. Confirme isolamento das demais cidades, conservação dos saldos e recusa de repetição. Confira E em um objeto nativo adjacente.
5. Teste baú de Lorde privado e público e mudança de mandato com itens dentro. Teste IPTU de imóvel vizinho, comércios com o adaptador oficial e as restrições de compra/jurisdição. Use a conta sem vínculo como controle em cada caso.
6. Edite o brasão durante uma atualização automática e feche/reabra. Em ambos os clientes, compare versão do tecido, as duas últimas sujeiras, cor e física de mastro e costas; equipe, desequipe, troque de área, reconecte, veja o mastro colocado antes de entrar e tente remover. Confirme tempo de cinco minutos, retomada de mapa e colisão sem travar E, movimento ou câmera. Teste a partir da perspectiva de outro jogador e marque o resultado individualmente.
7. Faça um teste de reinício com snapshot e inventário consistentes. Valide que o journal reaplica uma única vez e que uma falha de gravação não duplica receita, item ou saldo. Só promova o manifesto após essas provas na réplica.

## 7. Reversão e evidências

Pause entradas e ações de economia. Guarde a cópia atual de estado, reservas e journal antes de restaurar o módulo anterior e o manifesto de cliente. A versão anterior pode tratar o novo ponto como fixo; preserve os dados da realocação até a migração explícita. Nunca combine um `world` antigo com um journal novo. Se houver transferência já confirmada, faça o ajuste transacional em vez de restaurar inventário antigo. Reinicie em homologação e confira as mesmas nove agências e murais, ausência de callbacks duplicados, sessão revogada e acesso dos perfis.

Os testes desta entrega usaram o addon nativo, fixture isolada, Chromium e verificação de arquivos. `validacao/RESUMO.json` discrimina os cenários. A aparência, a travessia visual com jogadores reais e a validação do fork público ainda exigem o checklist. Nenhuma promoção ao ambiente público foi executada.

[Matriz da validação de referência](validacao-r67.md).
