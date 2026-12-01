---
titulo: Entrega de Casas R23 para integração pública
tipo: referencia
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-01
tags: [governos, entrega, skymp]
relacionados: [README.md, validacao-paineis-2026-12-01.md]
---

# Entrega de Casas R23 para integração pública

## Resumo

Dois ZIPs separados, um do privado e outro de continuidade pública, com código, guias e evidências. Somente esta documentação foi enviada ao Acervo; código e arquivos compactados não foram publicados aqui nem instalados no oficial.

## Identificação dos pacotes

| Arquivo | Bytes | SHA-256 |
|---|---:|---|
| Casas-Privado-2026.12.01-r23.zip | 13094426 | `626f003e5da3d2beed0dfed87caad6199d763a777778508ddc6d848589e5d7f8` |
| SkyPaineis-Publico-2026.12.01-r12.zip | 22314344 | `fa1c9d1698dc432ce40f9d5a70639142d902bf533094f0157c70529834ce3440` |

Distribuídos pelo dev fora do Acervo. O pacote privado contém `systems/sky-houses`; o público contém `modules/sky-houses` e os módulos independentes da suíte SkyPaineis. Começar por `NORTHSTAR-R23.txt`, pelo README e pelos guias existentes no pacote; evidência vigente em `evidence/r23`.

## Instalação pelo dev público

1. Solicitar o ZIP público acima e conferir o SHA-256 antes de extrair. Trabalhar em cópia isolada da instalação oficial.
2. Ler o README de Casas, integrar `src/index.js` e `src/runtime.js` no host autenticado e preservar os demais sistemas. O servidor decide Profile_ID, cargo, agência, sessão, proximidade e valor; não confiar em perfil ou tesouro enviado pelo navegador.
3. Conectar o módulo de Casas ao SDK Northstar existente. Instalar o renderizador de `integrations/northstar/client/ui-core/modules/house/house-render.js` com o cliente fechado. A base Northstar compartilhada deve ser compatível; não substituir o modpack oficial inteiro pelo ambiente privado.
4. Preservar configurações oficiais, estado, diários financeiros, mundo e inventários. Nenhum save ou banco do privado serve como configuração pública. As agências públicas ficam desabilitadas até conferência dos Form_IDs, células, cofres e locais.
5. Conectar a ponte de reconhecimento administrativo de Casas e a autorização staff de Cyrodiil. Usar a API autenticada de reconhecimento para sucessão; trocar apenas o campo leader manualmente não incrementa o mandato do Lorde.
6. Homologar Residências com o adaptador do lado de Casas, sem modificar o store upstream. Sete dias de cidadania precisam ser rechecados na confirmação da compra. IPTU e sanções de guildas continuam dependências externas, sem promessa de ativação automática.
7. Executar `node tools/test.cjs` na raiz da distribuição pública. Esperado: 462 aprovações, zero falhas e cinco pulos opcionais. A comparação de SHA-256 é feita pelo manifest; não excluir entradas para mascarar divergência.
8. Reiniciar o servidor isolado, conferir o registro de Casas no host e executar o [aceite](validacao-paineis-2026-12-01.md) com dois clientes reais. Somente depois planejar a implantação pública.

## Migração de locais e conteúdo

O banco mantém a agência alocada, inclusive quando muda o Rei. A primeira alocação exige confirmação; não existe botão de remoção ou movimentação posterior. Pontos antigos autenticados contam como já alocados.

O baú do Lorde usa uma reserva por Casa, com acesso público/privado. A revisão de mandato é persistida somente na troca efetiva de líder. Dados antigos sem revisão equivalem ao mandato zero. A sucessão libera uma realocação do mesmo descritor e inventário; não cria reserva vazia em cima da antiga. Renomear a Casa e tentativas recusadas não alteram o conteúdo.

## Backup e reversão

Antes da instalação, parar o servidor e copiar código/configurações, renderizador e estado consistente de Casas, bancos e diários de inventário. Fechar o cliente antes da troca de arquivos de interface. Registrar o hash da versão anterior.

Para reverter, parar o servidor e restaurar o conjunto consistente. Voltar somente o código após transações econômicas pode perder a capacidade de reconciliar recibos novos; não refazer depósitos, salários ou saques manualmente. Validar primeiro a recuperação em cópia.

## Estado privado

R23 instalada com backup; oito arquivos substituídos, 972 arquivos protegidos sem alteração durante a instalação, sem gravação de inventário, mundo ou configuração pelo instalador. Casas/Northstar/HTTP inicializaram. O mundo antigo tem erros preexistentes de ator ausente e não foi restaurado. O cliente Skyrim não concluiu a inicialização; não confundir boot de módulos com aceite do jogador.

## Contratos ainda abertos

A candidata permite empréstimo ao Rei atual sem o gate ADM adicional descrito no planejamento de expansão; essa divergência precisa ser resolvida antes da integração pública. A integração staff de Cyrodiil requer `houses.cyrodiil.fee`; ser Rei ou administrador de Casas não concede essa permissão externa. Não há publicação de código no repositório oficial nesta entrega.
