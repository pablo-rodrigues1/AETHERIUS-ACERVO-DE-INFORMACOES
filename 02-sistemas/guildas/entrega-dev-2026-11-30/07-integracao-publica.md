---
titulo: "Integração no SkyMP público: instalação, contratos e recuperação"
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Integração no SkyMP público: instalação, contratos e recuperação

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Dependências reais

| Capacidade | Integração exigida | Falta implica |
|---|---|---|
| SkyMP `mp` servidor e Skyrim Platform cliente | Propriedades/eventos, consulta ESPM, hooks de inventário/ativação e transporte confiáveis | Não instalar o módulo |
| Identidade | ID público -> identidade persistente -> actor conectado, com instância | Não convidar/nomear/transferir |
| Staff | Callback autenticado do painel administrativo | Não permitir nomeação de líderes |
| Classes/GameplayCore | Keyword dinâmica e catálogo real da release | Não liberar classe/tomo por boolean do cliente |
| Inventário/journal | Recibos, serialização, recovery, metadados completos | Desativar fabricação, cofre, lavagem e tributo |
| Morte | Retenção da insígnia vinculada em todos os fluxos | Não declarar insígnia inviolável pronta |
| Northstar | Foco, UI/IPC, inventário/BookMenu e projeção de roubo | Não chamar CEF de inventário nativo |
| Profissões | Ferreiro/grau/estação/receita/workflow reais | Skyforge especial negada por padrão |
| Reis/Guarda | Guarda atual e Hold de origem, sem permissões implícitas de banco | Tributos externos negados |
| Tendas/Grupo | Grupo/líder atuais, colocação/terreno/spawn/persistência | Acampamento não migra só com menu L |
| Teleporte/VFX | Transferência de instância, chão seguro, esfera replicada, prazo/ACK | Portais/ritual desativados |
| Crime/roubo | Marca por unidade e origem preservada em todo transporte | Lavagem não deve entrar em produção |

Referência técnica já auditada do SkyMP: commit `2849e676fe008925384b26f34476e382a30bd877`, não “última versão garantida”. Revalidar as APIs no fork exato do Aetherius público. Não usar `require('skyrimPlatform')` dentro do Node do servidor.

O `skySocialReceipt-v1` é extensão do inventário nativo usada pelo journal privado: **não está no SkyMP padrão daquela referência**. A checagem exige recibo real do addon exato ou relatório isolado com seu SHA-256. Isso não fornece o binário nem prova por si só recuperação após crash. Nunca remover a checagem para declarar compatível.

## Instalação da base entregue

1. Criar homologação isolada, sem banco/mundo vivo. Fixar revisões de SkyMP, GameplayCore, Northstar, Grupo/Tendas, economia e morte. Salvar configuração e manifesto de assets, plugin order e hashes de cliente/servidor.
2. Extrair ZIP e verificar `SHA256.json`; não sobrescrever cliente aberto. Fontes base vão em `systems/sky-guilds`; documentação pode ficar separada. Usar Node compatível com o addon; testes JS exigem >=20, o addon privado consultado usa Node 22.23.3. Não carregar `.node` de outro ABI.
3. Executar `npm install`, instalar Microsoft Edge para a suíte UI atual e `npm test`. Os testes headless usam Playwright/Edge; testes locais não usam conta/servidor público. Se empregar outro navegador, adaptar a configuração e registrar essa diferença.
4. Copiar `config/skymp-full.example.json` para um arquivo de operação fora da distribuição; definir caminhos relativos ao serverRoot para estado/catálogo/recibos/addon. As referências configuradas descrevem a instalação privada modded, não Skyrim vanilla universal. Preflight deve falhar se mods/ref faltam, sem “corrigir” substituindo por IDs de outro load order.
5. Confirmar assets e versões nos dois lados: JK's College/The Great City usados nos Magos, Elemental Vision II, Ghostshelf Keep e patch. Obter mods por seus canais/licenças; não estão no ZIP. Resolver localFormID + plugin via API do host, sem gravar prefixo de load order como identidade.
6. Registrar catálogo com ferramentas abaixo, manter filtro de Classes e tradução. O catálogo é derivado localmente dos plugins reais; não distribuir JSON do mundo privado como verdade do público.
7. Carregar journal/SkySocial, morte e dependências **antes** de Guildas. Conectar Staff e Classes por adaptadores explícitos. Conferir que Guildas não redefine `mp`/hooks e perde handlers de outro sistema: encadear e restaurar em dispose.
8. Rodar `bootstrap.check`. Não instalar parte do módulo ao detectar erro. O perfil `panel` é diagnóstico de gestão e **não certifica livros, insígnias ou cofres completos**.
9. Livros autorais estão **desligados no exemplo por segurança de integração**. Para cumprir a demanda completa, gerar `SkyGuilds.esp`, compilar o editor C++ contra o runtime cliente compatível e configurar `features.authoredBooks=true`, `books.blankBook`, `books.nativeLibrary` e os pontos de produção. O ZIP traz fontes; não entrega um addon binário compatível com qualquer Skyrim.
10. Rodar ensaios nativos e dois clientes da homologação; somente depois migrar produção com backup e janela controlada. A entrega H1 não executou essa implantação.

```powershell
# Rodar a partir do servidor de homologação, com o Node compatível instalado.
node systems/sky-guilds/tools/catalog.cjs C:/ServidorHomologacao
node systems/sky-guilds/tools/preflight.cjs --server C:/ServidorHomologacao --config C:/ServidorHomologacao/config/guilds.json --output C:/ServidorHomologacao/data/sky-guilds/preflight.json
node systems/sky-guilds/tools/native-receipt-check.cjs --server C:/ServidorHomologacao --output C:/ServidorHomologacao/data/sky-guilds/native-receipts.json
node systems/sky-guilds/tools/build-plugin.cjs C:/ServidorHomologacao C:/BuildGuildas/assets
```

As ferramentas nativas de probe têm portas temporárias próprias e devem ser lidas/configuradas antes de executar. Não iniciar dois processos na mesma porta nem apontar banco de teste para o mundo vivo. `script-archives.cjs` valida BSA de scripts: **BSA só de textura não entra na lista de fontes de Papyrus**. A falha privada anterior era nesse carregador; manter textura no cliente, sem desativar validações ou NPCs para esconder o erro.

### Bootstrap de exemplo (base existente)

```js
const bootstrap = require('./systems/sky-guilds/bootstrap.cjs');
const params = {
  serverRoot: __dirname,
  configFile: require('node:path').join(__dirname, 'config/guilds.json'),
  journal: mp.__skySocial.journal,
  authorizeStaff: ({ actorId, profile, permission, guild }) =>
    staff.authorizeCurrentSession(actorId, profile, permission, guild)
};
const result = bootstrap.check(mp, params);
if (!result.report.ready) throw Error(JSON.stringify(result.report.errors));
const guilds = bootstrap.install(mp, params);
```

`staff` é seu adapter real, não uma API que este pacote instala. O bootstrap não conecta sozinho todos os sistemas listados. Configurar autoridade depois de instalar não pode deixar um intervalo de acesso aberto. Nunca enviar segredo ou lista de administradores ao navegador.

## Integração de ID: pendência de fronteira importante

`Guilds` e a API administrativa legada usam o campo interno `profile`; os testes sintéticos não tornam isso o ID público. Antes de despachar `invite`, `appoint`, `teacher-add`, `school-set` e nomeação administrativa, o adapter público deve resolver o ID digitado numa identidade persistente autorizada. Fazer isso no servidor, manter o texto da UI “ID do jogador”, e auditar o ID público congelado. Não reinterpretar índices de conexão após desconexão. Sem resolver offline confiável, informar indisponível, não criar membro com número arbitrário.

## Ponte de profissões incluída

`guilds.forge` foi mantido como nome de API para compatibilidade, mas não produz itens, não registra onActivate, não fornece receitas e não tem aba. `permissions.forge` legado indica só filiação; **não é autorização suficiente de craft**.

```js
const stopProfessionGate = guilds.forge.connect({
  authorize({ actorId, profile, recipeId, stationId, phase, profession }) {
    // Operação síncrona do serviço REAL, sem aceitar profissão do cliente.
    return professions.authorizeCurrentCraft({
      actorId, profile, recipeId, stationId, phase,
      requiredProfession: profession // blacksmith
    }) === true;
  }
});
// No filtro de receitas ESPECIAIS e de novo imediatamente antes do commit:
const allowed = guilds.forge.canSpecial(actorId, {
  recipeId, stationId, phase: 'commit' // list / begin / commit
});
// allowed=false => não entregar/cobrar a receita especial.
// Desinstalar o adapter: stopProfessionGate();
```

`professions.authorizeCurrentCraft` é pseudônimo de adapter a implementar na API atual do Core. Deve conferir Ferreiro, grau, receita marcada como especial no catálogo confiável, estação real/distância, bloqueios e workflow. Receita comum não passa por esse gate e continua sob o sistema de profissões. Função que retorna Promise é recusada: dados assíncronos devem ser atualizados antes e revalidados sincronamente na transação final. A ponte checa sessão/filiação de novo depois do callback, inclusive revogação/reentrada.

## Contratos novos a implementar

Todos os comandos usam sessão autenticada/nonce, requestId, revisão e rate limit. Identidade, Hold, posição segura, receitas e valor são resolvidos no servidor; campos listados são intenções. Exemplos não representam endpoints já registrados:

| Comando-alvo | Intenção enviada | Resultado privado/durável |
|---|---|---|
| construction.open/list | contexto L/Grupo | Receitas visíveis, custos e restrições |
| construction.preview/commit | recipeId, transform, sessão/revisão | construção/recibo ou recusa sem custo |
| brotherhood.portal.travel/return | portal/rota/tripId | viagem única, outbox VFX/teleporte |
| brotherhood.ritual.request/accept | ritual/callId/revisão | chamado e único vencedor por CAS |
| thieves.vault.deposit | ponto, stack IDs/quantidades, revisão | lote roubado transferido e recibo |
| thieves.vault.withdraw | stack/quantidade, revisão | item limpo preservando variantes |
| thieves.contrabandist.assign/revoke | ID público resolvido | função atual e auditoria |
| thieves.lockpick.craft | bancada e quantidade | débito 5:1 e recibo |
| guild.treasury.policy | guilda, valor/revisão | nova versão futura da taxa |
| guild.tribute.quote/pay | ponto/quoteId/requestId | total calculado, quitação atômica |
| guild.treasury.deposit/withdraw | guilda/quantidade/revisão | saldo/recibo, só líder |

Snapshots privados contêm só o que o cargo pode ver. VFX, portas e objetos usam canais por célula/instância/audience. Reconexão recebe snapshot revisionado, não reexecuta comandos passados. Notificação não deve depender de painel Y aberto.

## Persistência e atomicidade

A base usa JSON version1 para guildas e mundo SkyMP para CONT físicos; não trocar por JSON do pacote em produção. Novas finanças/ritual/construção pedem armazenamento transacional e outbox, com migração versionada e backups coerentes com o inventário. Funções puras de referência não fazem I/O e não substituem isso.

Chaves únicas: filiação `(guild,character)`, fatura `(guild,hold,period)`, recibo `(operation,requestId,actor)`, chamado `callId` e CAS revisão/estado, construção `constructionId`, referência dinâmica `siteId/containerKey`. Quantidade é inteiro positivo; objeto com charge/enchanted/name/book-id/ownership não perde variante. Cotações têm expiração e hash/revisão de custos; mudanças devolvem conflito.

Crash recovery deve reconhecer débito/crédito já aplicado pelo recibo nativo, resolver reservas, publicar outbox sem repetir saldo/item/efeito expirado, e manter operações pendentes inacessíveis até reconciliação. Não deixar um rollback de JSON restaurar uma fatura paga enquanto o mundo já debitou o ouro.

## Fonte C++ dos livros

`native/SkyGuildBooks.cpp` usa CommonLibSSE, APIs GFx/BookMenu e entrada N-API resolvida no processo; foi desenvolvido para um runtime específico. O build privado dependia de PCH/toolchain externos, por isso seu script com caminhos pessoais **não está no ZIP**. Compilar no toolchain oficial com headers, bibliotecas, relocations e runtime de Skyrim corretos, mantendo dependência nlohmann e sua licença. Definir ABI e checksum do addon publicado e revisar os hooks contra Northstar/Norden. Não existe promessa de build universal a partir de um `.cpp` isolado.

O gerador de plugin usa assets/formas da instalação de teste legitimamente obtida; binário de mod terceiro não acompanha. Acrescentar plugin exige mesmo nome, ordem e conteúdo nos clientes e servidor, respeitando limite/light handling do host. Não remover a marca ESL do plugin de produção sem investigação específica.

## Rollout, rollback e proteção

Implantar por capacidade: base/gestão -> portas/baús -> livros/insígnias -> profissão -> L -> Ladrões -> portais/ritual -> tributos. Feature sem adapter válido fica desligada e não afeta outros painéis. Substituir código só com processos apropriados fechados ou hot-update suportado; addons e bundle não devem ser sobrescritos carregados.

Backup coerente: fontes/configuração, estado de Guildas, journal/recibos, banco/mundo SkyMP e dados novos. Guardar checksum e schema. Testar restauração em cópia. Rollback de UI pode ser independente; rollback de estado/financeiro exige compatibilidade e reconciliação. Nunca zerar cofre/baú, excluir itens de jogadores ou trocar liderança para fazer teste parecer passar.

Após rollback: registrar versão ativa e pendências, verificar inventários/saldos e abertura Y/H/Grupo; não declarar todos os painéis recuperados só porque o Node fica aberto. Manter Conjuração separada e preservar Casas, bancos, murais, social, morte, inventário e Tendas.
