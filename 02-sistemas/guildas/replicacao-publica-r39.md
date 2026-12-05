---
titulo: Replicação pública da revisão R39 de painéis e Sacramento Negro
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [guildas, instalacao, skymp, northstar, integracao]
relacionados: [ritual-bilhetes-e-estandartes-r39.md, ../../03-decisoes/ADR-0055-sacramento-bilhetes-e-avisos-nativos.md]
depende_de: [../northstar/README.md, ../residencias/README.md, ../governos/README.md]
---

# Como replicar a R39 no Aetherius público

## Resumo

Este guia orienta o desenvolvedor a integrar as fontes privadas R39 ao host público sem copiar contas, mundo ou configuração do sandbox. A publicação documental não instala o sistema público e não substitui a homologação do addon/cliente oficial.

## 1. Identificar a base e salvar o estado

1. Consultar o [escopo atual](ritual-bilhetes-e-estandartes-r39.md), os guias H1, Northstar e as versões oficiais de Governos/Residências. Coordenar com kdu os painéis e Melekyy a integração privada; origem de Residências: Mirak.
2. Obter as fontes desta revisão com o responsável. Ainda não há URL pública configurada para o código de SkyGuilds; não tentar instalar os Markdown como se fossem um módulo.
3. Identificar versões do Skyrim, Skyrim Platform, addon SkyMP, Northstar, plugin de portas e leitor nativo. Fazer backup dos módulos, configuração, estado de Guildas e bancos, SQL e journal de inventário.
4. Confirmar que não há transferência/craft/assinatura em andamento. Nunca restaurar um inventário humano antigo para esconder recibo pendente; concluir a operação para a frente usando o journal.

## 2. Pré-requisitos reais

| Componente | Responsabilidade |
|---|---|
| SkyGuilds + bootstrap | Sessões, cargos, persistência, eventos e preflight de referências |
| Inventário com recibos atômicos | Confirmar antes/depois de autor e testemunha; impedir débito duplicado |
| Construção pessoal | Catálogo, sessão de edição, posição e descarte de prévia |
| Book Menu + adaptador de livros | Abrir livro somente leitura, páginas, ações e bloqueio de controles |
| Voz/HUD nativos | Som local privado, legenda nativa e fila Debug.notification |
| Northstar e recursos licenciados | Fonte Sovngarde, emblemas detalhados e estrutura CEF atual |

O sandbox usa adaptador nativo de livros v11; validar ABI e métodos no build público. Não instalar binário privado sem compatibilidade comprovada. A gravação PT-BR e os descritores SOUN precisam existir na instalação de destino. Portas continuam sem missão técnica: manter a condição nativa por filiação e revalidação no servidor.

## 3. Integrar as fontes de Guildas

Arquivos novos/afetados, relativos ao projeto de Guildas:

- `src/rituals.js`, `src/rituals-client.js`, `src/contract-note.js`: consumo, pedido assinado, sessão privada e leitura nativa.
- `src/mother-contracts.js`, `src/client-mother-voice.js`, `src/client.js`, `src/index.js`: fila, confirmação de reprodução, conexão autenticada e instalação.
- `src/client-book.js`: não disputar o Book Menu enquanto o bilhete ritual estiver ativo.
- `src/client-notifications.js`, `src/client-native-hud.js`, `src/crafting-client.js`: fila nativa e encaminhamento dos avisos.
- `src/ui.js`, `src/theme.css`, `src/heraldry.js`, `src/heraldry-assets/`, `src/audit.js`: apresentação, estandartes e auditoria.
- `tools/build-ui.cjs` e `src/ui-compiled.json`: serialização do renderer dentro do limite nativo.

Habilitar `ritual.enabled: true` somente depois de authoredBooks, motherContracts, inventário atômico e os santuários passarem no preflight. Preservar estado, lideranças e propriedade de painel existentes. O preset mínimo de painel não deve fingir que possui esses serviços.

Executar `npm run build:ui` no ambiente de build. O Terser é ferramenta de desenvolvimento; a execução carrega código pré-compilado apenas quando o hash bate com o fonte atual. Não elevar o limite nativo de 100 KiB para encobrir um bundle grande; medir o event source completo com livros e ponte de avisos.

## 4. Conectar Construção

No projeto de Tendas/Construção, integrar `src/catalog.js`, `src/editor.js`, `src/client.js`, `src/client-editor.js` e `src/construction-ui.js`. Manter os controles e demais receitas existentes.

Adicionar a peça virtual `black-sacrament`, categoria Rituais, apenas para construção pessoal e quando `mp.__skyGuilds.rituals` estiver disponível. Publicar essa peça chama `rituals.begin` em vez de cobrar uma tenda. Não exigir grupo, madeira ou pedra. Não misturar objetos de acampamento não salvos com a assinatura.

O servidor escolhe os materiais e a assinatura; o navegador envia somente a intenção e os campos limitados. Crânio/farinha/carne/coração/beladona: uma unidade de cada; adaga de ferro permanece. Sessão, localização, inventário ocupado, recibos e limite de pedido pendente devem ser revalidados no momento de confirmar.

## 5. Persistência e recuperação

1. Criar referências e registrar ritual preparado antes de iniciar o débito durável.
2. Journal registra identidades, inventários antes/depois e chave única do ritual. A testemunha não recebe ingredientes ou septins.
3. Só publicar contrato após os recibos exigidos confirmarem a transação. Falha anterior ao commit desabilita referências sem debitar.
4. Em reinício, concluir para a frente o ritual pago; não publicar outro contrato para a mesma chave. Preparado sem transação fica cancelado e desabilitado.
5. Recebimento/recusa usam comparação de status pendente. Conservar tombstone/auditoria da recusa para que reenvio do produtor não recrie o contrato.

Não copiar filas ou rituais fictícios do sandbox. A interface mostra somente contratos pendentes.

## 6. Login, áudio e caixão

O cliente envia nonce por conexão no evento ready autenticado. Associar a identidade obtida pelo host, nunca um perfil fornecido pelo navegador. A confirmação de áudio guarda a sessão atual; cada login seguinte volta a avisar se o contrato continuar pendente. Repetir ready na mesma conexão não deve criar outra sessão.

Somente permissões atuais de líder/Ouvinte habilitam o cue privado por proprietário. Também validar destinatário e permissão no cliente, interrompendo ao revogar. Não tocar som num ator compartilhado nem retransmitir legendas aos vizinhos.

O E no caixão real abre o leitor. Abrir não aceita o contrato. E/Enter recebe; R oferece recusa e confirmação nativas. Leitura revalida proximidade/cargo; uma ação concluída fecha os outros leitores. Áudio da Mãe Noite continua separado dos avisos comuns.

## 7. Identidade e avisos comuns

Extrair os emblemas detalhados dos recursos Northstar licenciados da própria instalação; os SVGs extraídos não estão neste acervo. Preservar contrastes internos dos símbolos; transformar todos os preenchimentos em branco perde detalhes. Mão de Prata e identidades institucionais usam desenhos próprios. Hospedar em `aetheriusui/modules/guilds/heraldry/` ou ajustar o endereço de assets ao servidor CEF real.

O estandarte só desenrola na abertura/troca de guilda. Usar largura responsiva e respeitar prefers-reduced-motion. Não reconstruir campos, listas ou botões em cada atualização.

Para novo aviso CEF, usar `window.AetheriusNotify(texto)` ou elemento `data-aetherius-notice`; o cliente encaminha ao canal `sky-standard-notice` e à fila `Debug.notification`. Em código Skyrim Platform pode-se usar `sp.storage.skyStandardNotify(texto, idUnico)`. Não tratar essa ponte como comando autorizado de servidor: é somente apresentação local. Não incluir segredos no texto.

Os seletores legados cobrem painéis conhecidos; qualquer novo módulo deve adotar explicitamente o contrato. Não converter texto de confirmação, corpo de anúncio, instruções ou legenda da Mãe Noite em toast. Conferir a posição no HUD Northstar oficial, que pode diferir da configuração privada.

## 8. Casas, Banco, Propriedades e portas

Integrar as identidades próprias e os estilos gerados, mantendo os controladores atuais. No projeto de Casas: `src/identity-assets/`, `src/northstar-panels.css`, renderer de Casas e `integrations/northstar/private-properties-theme/`; no derivado de Comércios, estilos/controlador de negócios e compra. A revisão visual não altera saldos, juros, IPTU ou permissões.

O novo texto Trancar/Destrancar chama a operação de acesso público já existente, com identidade e revisão no servidor. Não substituir as chaves, o controle de saída ou as restrições fiscais. Não editar o repositório residencial de Mirak para acomodar o fork.

Conferir Responsável da Moeda na porta, pool fiscal recebido uma vez e crédito no inventário do coletor. Depósito no tesouro é outra ação autorizada. O teste privado de 100 septins e proprietário fictício não deve ser importado. Conservar uma residência + um comércio, cinco funcionários, IPTU de quinze dias e elegibilidade por sete dias reais na hold.

## 9. Instalação e retorno

Instalar módulos e assets durante manutenção ou com cliente fechado; backups e hashes antes. Atualização do servidor não comprova que o cliente executou o código novo. No fork privado, envio remoto assinado não confirmou execução: exigir nova conexão e marcador ready da revisão instalada. Não copiar `private-bootstrap`, configuração local, personagens, bancos, portas posicionadas ou banco SQL do laboratório para produção.

Se houver falha, preservar os recibos e estado após operações concluídas, desabilitar somente a entrada do novo ritual e retornar os módulos/cliente compatíveis. Não restaurar snapshot anterior de inventários/SQL sobre dinheiro já entregue. Conferir journal pendente e estado antes de reabrir.

## 10. Homologação obrigatória no destino

- Dois humanos: membro comum não ouve nem lê; líder e Ouvinte ouvem apenas localmente, inclusive após reconectar.
- Contrato pendente offline, primeiro login, segundo destinatário e novo login; receber para todos e cessar o chamado.
- Recusar com Voltar e com Confirmar; reconectar/reiniciar/reenviar produtor sem fazer o recusado voltar.
- Receita exata, adaga preservada, cancelamento sem débito e recuperação após interrupção do journal.
- E nativo nas duas portas e nos dois caixões, leitor nativo, seleção/recusa e devolução de controles.
- Avisos de cada painel, inclusive erro e Livro criado, no canto superior direito; nenhum texto da Mãe Noite nesse canal.
- Estandartes em resoluções diferentes, fonte/emblemas, foco, hover, rolagem e movimento reduzido.
- Portas de residência/comércio e coleta fiscal sem duplicação; demais propriedades e sistemas preservados.

Registrar separadamente testes automatizados, testes nativos com bots e observação real. Só liberar o público após o responsável aceitar esses resultados no runtime oficial.
