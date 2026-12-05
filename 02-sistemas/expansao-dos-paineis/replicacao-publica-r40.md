---
titulo: Replicação pública dos painéis e estandartes R40
tipo: processo
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [dev, skymp, ui, sincronizacao, privado]
relacionados: [estandartes-e-tema-r40.md, ../guildas/replicacao-publica-r39.md]
---

# Replicação pública dos painéis e estandartes R40

## Alcance da entrega

O Acervo recebe apenas esta documentação Markdown. Código, recursos, imagens e pacotes permanecem na entrega local para transferência controlada ao desenvolvedor. Nenhum servidor público foi modificado. Esta revisão é um complemento dos módulos existentes; não substitui Cadastros, Residências, Construção, transações, guildas ou interfaces nativas da base Northstar.

**Liberável para homologação de interface:** tema comum, brasões, editor e entrada de Construção. **Ainda não liberável como funcionalidade 3D:** posicionar mastro e usar nas costas com FSMP. O contrato está implementado e testado, mas o provedor gráfico nativo não foi entregue/homologado. Não trocar o estado de capacidade para verdadeiro para contornar esse bloqueio.

## 1. Preparar uma cópia de homologação

1. Partir da versão vigente de [Casas/Governo](../governos/README.md), Guildas, Construção e Northstar. Ler também a [R39](../guildas/replicacao-publica-r39.md) para não retirar Sacramento, voz, livros e avisos nativos.
2. Fazer backup do cadastro de Casas, registros, estado financeiro, cidadania, lealdade, pontos de banco e baús, guildas e journal de inventário. Não copiar personagens ou configurações do laboratório privado para produção.
3. Verificar os hooks reais do fork público: propriedades, eventos autenticados, distribuição de recursos, foco Northstar e seleção do personagem. Não substituir essas integrações por IDs do laboratório.
4. Manter o cliente público, os plugins e a ordem de carregamento atuais intactos até existir um pacote revisável. UI/CSS admite atualização suportada; novos ESP/SWF/DLL exigem a janela de atualização da instalação.

## 2. Integrar Casas

O código de referência está no módulo local Sistema de Casas. Incorporar as alterações de `src/system.js`, `src/runtime.js`, `src/core-bridge.js` e `src/records.js`, preservando todas as outras operações. Acrescentar `standards.js`, `standards-catalog.js`, `standards-runtime.js`, `standards-client.js`, `standards-browser.js`, `standards.css` e `panel-theme-client.js`.

Dados novos, sem substituição do cadastro anterior:

- `house.standard`: revisão, desenho validado, data e autor da última alteração; ausência usa o padrão da capital ou preto da Casa Menor.
- `state.standardEquipment`: versão 1, usuários com estandarte de costas e um registro de mastro por Casa. Inicialização vazia não inventa referência no mundo.
- O desenho permanece na Casa quando muda o líder. Membros, funções, saldos, empréstimos, taxas e local dos bancos/baús não são reescritos por essa migração.

Ações: `standard-save`, `standard-wear`, `standard-place-begin` e `house-construction`. O evento de posicionamento recebe somente confirmar/cancelar; autentica o ator e valida o token gerado pelo servidor. Não aceitar Profile_ID enviado pelo cliente como identidade. Testar revogação do Mão, saída/remoção de membro e troca de líder com o editor/posicionamento já aberto.

## 3. Instalar recursos de interface

Dentro da árvore `Data/Platform/UI/aetheriusui` do cliente:

| Destino | Conteúdo |
|---|---|
| `shared/panels-r40.css` | Tema comum e contornos |
| `shared/panel-ornaments-r40.js` | Cantoneiras, runas e distinção de identidade |
| `modules/house/house-render.js` | Renderizador de Casas e bancos |
| `modules/house/house-module.js` | Ponte de ações e entrega de foco para Construção |
| `modules/house/standards.js` | Catálogo UMD + editor no navegador |
| `modules/house/standards.css` | Estilo do editor e estandartes |
| `modules/house/standard-assets/holds/*.svg` | Nove identidades limpas |
| `modules/house/standard-assets/reference/*.svg` | 73 símbolos escolhidos nas imagens |
| `modules/house/standard-assets/nordic-trim.svg` | Ornamento comum das Casas |
| `modules/guilds/heraldry/*.svg` | Identidades das guildas/facções |

O desenho do editor usa o catálogo e carrega as imagens vetoriais institucionais por caminho controlado. Não incorporar a coleção inteira no código nativo serializado. Usar o construtor `build-standards-r40.cjs`, depois `build-panel-identities.cjs`, e reconstruir a UI compilada de Guildas com `build-ui.cjs` quando seu código mudar. A coleção de 2048 pixels serve para revisão/uso externo; não deve virar uma carga enviada por quadro.

O carregador usa caminhos absolutos próprios de `file:///Data/Platform/UI/` no CEF e caminho HTTP local equivalente nas prévias. A folha comum também alcança iframes de mesma origem. Não alterar o documento de criação de personagem ou menus vanilla por meio de uma regra CSS global indiscriminada.

## 4. Migrar um cliente já conectado

Preservar a forma suportada de atualização do fork público. No laboratório, o servidor aplicou os módulos e enviou a substituição do renderizador pelo canal de operador já existente, sem substituir o bundle aberto do Skyrim. Isso não autoriza copiar um canal privado de execução de código para o público.

Na migração da revisão 38 para a 40, retirar a função antiga `skyHousesStyleR38` antes de fixar a nova função de Casas e o marcador `skyHousesVisualRevision=40`. A função antiga poderia recolocar o renderizador anterior. Conferir também a lista de chaves do despachante de propriedades de clientes já conectados. Uma propriedade criada no servidor durante a sessão não prova que o cliente passou a executar seu novo renderizador. Exigir confirmação do próprio cliente e repetir a prova após reconectar.

Guildas utiliza a geração de listeners existente para inutilizar callbacks anteriores. Preservar as exceções de foco de Morte, Bolsa, Roubo, Negociação e Construção. Montar acampamento não deve excluir rascunho nem chamar uma liberação global de controles.

## 5. Completar o provedor nativo 3D — pendente

O serviço só habilita o recurso com um provedor explícito em `mp.__skyStandardsNative`, versão 1, com `manifest.fsmpVerified`, `manifest.groundVerified`, `manifest.backVerified`, `ready()`, `place(house, proposal)` e `rollbackPlacement(next, old)`. O resultado de posicionamento deve conter referência estável. Se a gravação do estado falhar, o adaptador precisa restaurar o mastro anterior, não duplicar objetos.

No cliente, `sp.storage.skyHouseStandardNative`, versão 1, deve implementar:

- `setBack(actor, designOrNull, limits)`: aplicar ou retirar o visual de costas do ator indicado; `null` remove o visual e o vínculo local.
- `setGround(rows, limits)`: conciliar o conjunto próximo de mastros; retirar referências que saíram da área.
- `beginPlacement(session, callback)` e `cancelPlacement()`: prévia local e entrega da proposta ao evento autenticado existente.

O callback de confirmação fornece posição e rotação, sempre revalidadas no servidor. Não instalar essas funções como simulações vazias e anunciar o recurso como funcionando.

Trabalho gráfico necessário:

1. Criar NIFs de mastro e de acessório com esqueleto/skin adequados. Modelos estáticos do mundo precisam de um adaptador compatível com FSMP para cenários; o marcador XML sozinho não transforma qualquer STAT em roupa física.
2. Usar o `NiStringExtraData` com nome exato `HDT Skinned Mesh Physics Object` e caminho XML válido. Ancorar o tecido, limitar a 20 ossos, evitar colisão física desnecessária e testar a versão real do FSMP do pacote. Não substituir a DLL de cabelo/capa automaticamente.
3. Implementar cache de desenho por hash, texturas de até 512 pixels e distribuição aos clientes pelo mecanismo homologado do launcher/fork. Rejeitar caminho, URL, tamanho excessivo e checksum errado. Desenho salvo precisa produzir o mesmo visual para observadores tardios.
4. Aplicar o limite **global combinado de oito tecidos** entre costas e mastros; não oito de cada. Fora de 2.800 unidades, suspender física/baixar detalhe; manter o desenho e a posição coerentes sem executar tecido invisível.
5. Não usar NPCs invisíveis como substituição improvisada de mastros. Não transmitir transformações de ossos ou vértices pela rede. A aparência e a posição são compartilhadas; pequenas variações locais do tecido são esperadas.
6. Testar revisão de desenho durante uso, montagem/desmontagem, mudança de área, entrada tardia, morte/reviver, troca de roupa, saída da Casa e reconexão. Só então registrar os indicadores de capacidade reais e habilitar os botões.

Fontes técnicas consultadas: [FSMP](https://github.com/DaymareOn/hdtSMP64), [ligação NIF/XML](https://github-wiki-see.page/m/DaymareOn/FSMP-Validator/wiki/27-%E2%80%90-Linking-the-NIF-to-the-XML), [suporte de banners de cenário](https://github.com/jpsteel/skyrim-hdt-banners). São referências de integração, não dependências já instaladas ou uma promessa de compatibilidade binária.

## 6. Provar permissões, economia e persistência

Executar testes de Casas (215), Guildas (213) e Construção (136), além do teste de navegador do editor. Revalidar conforme as versões reais do público. Os testes de estandartes e da ponte cobrem quantidade de escolhas, edição restrita, revisão obsoleta, injeção de dados, limite de equipamento, remoção de vínculo, sucessão, token/replay, terreno e entrada em Construção.

Preservar as regras anteriores: 20 integrantes; guarda separada; banco pessoal por agência; tesouro negativo; taxa de Cyrodiil a cada 24 horas reais; salário de guarda a cada 30 minutos; cidadania mínima de sete dias reais; coleta de IPTU na porta pelos autorizados e valores chegando ao inventário do coletor. A R40 não muda fórmulas nem prazos. Usar o journal para qualquer implementação futura que acrescente item de equipamento; não conceder/remover itens fora dele.

Os testes de navegador verificam escolhas, foco/rascunhos e apresentação, com dados fictícios. O teste do cliente privado confirmou CSS de 16 pixels, 83 opções, bloqueio/restauração de movimento e o painel Thalmor. Não constitui comprovação de física ou aprovação humana. As imagens dos dois acessórios são conceitos; os demais diagramas explicam integrações e também não são capturas de gameplay.

## 7. Homologar e voltar atrás se necessário

1. Fazer teste com dois clientes reais: editor grava, observador vê a revisão correta, novo jogador entra na área e usuário perde o vínculo sem ficar com visual antigo.
2. Medir tempo de quadro, RAM/VRAM, quantidade de físicos ativos e tráfego com 1, 8 e mais de 8 usuários próximos. Comparar com a base anterior. Não confundir limites configurados com desempenho medido.
3. Verificar que abrir/fechar Casas, bancos, Guildas, propriedades e Construção preserva movimento, cursor e outros donos de foco.
4. Publicar o pacote validado pelo fluxo oficial do Aetherius. Este documento não executa esse envio.
5. Em regressão, restaurar os arquivos de interface e módulos do backup correspondente. Desabilitar capacidade 3D primeiro. Preservar cadastros, estado financeiro e journal atuais; rollback visual não restaura inventários antigos nem apaga novas operações legítimas.

## Catálogo final e ponte do TAB

Não incluir os antigos 33 símbolos autorais no seletor ou no pacote ativo. Usar 73 emblemas de referência, nove capitais e sem brasão. Paleta de 20 cores; a cor é um parâmetro, sem criar 20 cópias de textura por usuário. O ornamento é comum a todos os formatos e segue o contorno do tecido. IDs autorais antigos são projetados como sem brasão sem apagar o cadastro.

A lista autorizada de `core-bridge.js` deve conter as quatro ações de estandarte/construção. Nas ações de entrega, validar primeiro, executar a operação e devolver `handoff: true` sem abrir outro snapshot de Casas. O módulo do navegador só libera o foco após essa confirmação. Uma resposta recusada conserva o painel e mostra o aviso. Fechar o Northstar antes de enviar abortava a solicitação e foi corrigido.

## Acrescentar o painel dos Thalmors

1. Mesclar a nova entrada de `config/guilds.json`, mantendo os identificadores e a ordem das onze entradas anteriores. O construtor inicializa apenas a nova facção; não substituir o arquivo de estado.
2. Incorporar `heraldry.js`, `heraldry-assets/thalmor.svg`, UI compilada e cliente da mesma revisão. Registrar `MembroThalmor` no adaptador de filiação utilizado pelo fork, sem tratar o texto do título como permissão.
3. Usar o adaptador administrativo existente para definir o Primeiro Emissário. Não copiar o perfil privado de teste. O líder convida e nomeia Justiciários; aceitação e permissão atual são verificadas no servidor.
4. Verificar a distinção entre membro, Justiciar e líder e os registros de nomeação/revogação. O painel novo não cria NPCs, missões, poderes, baú, nem trancas físicas na Embaixada.

## Recursos novos em uma sessão já aberta

A VFS/CEF do laboratório não indexou automaticamente todos os arquivos recém-criados. A atualização privada entregou os vetores e CSS em fragmentos limitados ao cliente já conectado, guardados em cache uma vez; não por quadro. O cliente confirmou o resultado. No público, distribuir os recursos locais pelo launcher oficial e testar a próxima inicialização/reconexão. Não transportar o canal privado de operador nem dados do laboratório.

## Instalação e verificação das molduras

Distribuir `panel-ornaments-r40.js` ao lado da folha compartilhada. Os carregadores de Casas e avisos de Guildas incluem o script uma vez por documento; ele só atua nos seletores dos painéis próprios. A camada tem `aria-hidden`, `pointer-events: none`, posicionamento absoluto e não acrescenta controles interativos. Muda a identidade ao trocar de facção e usa ornamento compacto nos painéis pequenos. Não executar esse código em um hook nativo de animação; a chamada da bridge parte de `update`.

Repetir cliques, digitação, escolha de cargos, rolagem, redimensionamento e abrir/fechar. Verificar uma única camada por painel após sucessivas atualizações. O cliente serializado de Guildas ficou em 100.379 bytes, abaixo de 102.400; manter as artes fora desse payload e repetir o limite após outras alterações. A entrega privada de recursos confirmou cada fragmento para evitar descarte de uma rajada; no público, usar o distribuidor oficial e cache local.
