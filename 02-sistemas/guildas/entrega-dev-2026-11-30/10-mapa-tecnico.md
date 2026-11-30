---
titulo: Mapa técnico de fontes, materiais e referências
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Mapa técnico de fontes, materiais e referências

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Alcance da conferência

Consulta de materiais realizada em 30/11/2026 no addon real, em processo isolado, sem mundo de jogadores e sem clientes humanos. Catálogos de portas/baús vêm das fontes e da instalação R32 auditada. **Validar novamente no load order público**: descriptor estável é localFormID:plugin, não prefixo dinâmico de carga. EDIDs podem refletir overrides de mods; FULL localizado não foi interpretado como string livre.

## Materiais consultados

| Chave | Descriptor | Tipo vencedor | EDID vencedor |
|---|---|---|---|
| paper | `33761:Skyrim.esm` | MISC | PaperRoll |
| charcoal | `33760:Skyrim.esm` | MISC | MAG_Charcoal |
| septim | `f:Skyrim.esm` | MISC | Gold001 |
| ironOre | `71cf3:Skyrim.esm` | MISC | OreIron |
| lockpick | `a:Skyrim.esm` | MISC | Lockpick |
| skull | `af5fd:Skyrim.esm` | MISC | BoneHumanSkullFull |
| boneMeal | `34cdd:Skyrim.esm` | INGR | MAG_BoneMeal |
| humanFlesh | `1016b3:Skyrim.esm` | INGR | MAG_HumanFlesh |
| humanHeart | `b18cd:Skyrim.esm` | INGR | MAG_HumanHeart |
| nightshade | `2f44c:Skyrim.esm` | INGR | MAG_Nightshade |
| ironDagger | `1397e:Skyrim.esm` | WEAP | IronDagger |

Farinha de ossos é INGR, não osso humano físico. A inspeção do Skyrim.esm encontrou crânio humano MISC e os demais BoneHuman consultados como STAT; a lista não certifica todos os possíveis ossos de todos os mods. A receita de ritual usa uma substituição declarada; não exigir STAT no inventário.

## Insígnias

Plugin Vision of Skyrim II.esp; Elemental Vision II, variante Mondstadt. Não distribuído no pacote.

| Escola | Insígnia | Elemento visual |
|---|---|---|
| alteration | `8ae:Vision of Skyrim II.esp` | Geo |
| conjuration | `8a7:Vision of Skyrim II.esp` | Electro |
| destruction | `8bc:Vision of Skyrim II.esp` | Pyro |
| illusion | `892:Vision of Skyrim II.esp` | Anemo |
| restoration | `8b5:Vision of Skyrim II.esp` | Hydro |

## Origem do filtro de classes

https://github.com/mercurius17/AetheriusGameplayCore; commit `efe7e4c145715a474b2fa50ec245274e6f948a46`; arquivo `modules/class-system/config/classes-config.json`; SHA-256 `aff1a5417ab31aa3edb350717568d923f8ae5828b0c3cda72d21d71c855efd15`. São 103 descritores SPEL distintos listados e 12 classes nesta política local. Regerar/conferir contra a release pública; não consultar a main flutuante a cada fabricação nem abrir todos os BOOK se um plugin faltar.

## Fontes por responsabilidade

| Arquivo/módulo | Responsabilidade |
|---|---|
| bootstrap.cjs / src/compatibility.js | Resolver configuração, preflight nativo e instalar sem aceitação silenciosa de dependências faltantes |
| src/system.js / store.js / audit.js | Filiação, funções, escola, permissões e persistência/auditoria |
| src/admin-panel.js / classes.js | Pontes Staff e keyword de Classes |
| src/index.js / client.js / ui.js / theme.css | Sessões, intenções, transporte e apresentação |
| src/doors.js / client-doors.js | Colégio e aplicação segura no cliente |
| src/hall.js / client-hall.js | Sedes generalizadas, trancas e ponte |
| src/sanctuaries.js / site-chests.js | Portas Negras, Mãe Noite e contêiner dinâmico persistido |
| src/room-vaults.js / shared-chest-audit.js / office-chest-labels.js | CONT físicos, autorização e movimentos confirmados; nome legado não significa quartos ativos |
| src/housing-retirement.js | Retirada das propriedades/abas/regras de quartos antigos |
| src/books.js / client-book.js / native/SkyGuildBooks.cpp | Documentos/cópias e editor BookMenu |
| src/catalog.js / panel-catalog.js / spell-* / crafting*.js | Descoberta, filtro, tradução e fabricação de tomos |
| src/medallions.js | Entrega/retenção/reconciliação de insígnias |
| src/schedule.js | Cronograma das escolas |
| src/forge.js | Só ponte de autorização Ferreiro + Companions, sem fabricação |
| src/extension-rules.js | Regras de referência novas, sem runtime/adapter registrado |

## Pontos físicos e estoques

| Guilda | Coletivo | Líder |
|---|---|---|
| Magos | `ff172:JK's College of Winterhold.esp` | `77d7e:Skyrim.esm` |
| alchemists | `907cf4:EnemyModsGhostshelfKeep.esp` | `90ce2f:EnemyModsGhostshelfKeep.esp` |
| companions | `cd42b:Skyrim.esm` | `795d9:Skyrim.esm` |
| Irmandade Falkreath | Spawn persistido por chave brotherhood-falkreath-shared, modelo CONT c2a04:Skyrim.esm | `639f5:Skyrim.esm` |
| Irmandade Dawnstar | `84b1c:Skyrim.esm` | `c88d7:Skyrim.esm` |

O novo coletivo Falkreath usa âncora `650fc:Skyrim.esm`, ponto [1850, -900, -715] da configuração e registry de referência dinâmica; resolver/reusar, nunca criar outro em cada boot. O descriptor numérico dinâmico observado em um sandbox **não é identidade portátil**. Não usar estoque de comerciante.

Baú do Arquimago mantém referência e conteúdo, posição preparada na lateral da sala (transform privado de referência [-270, 440, 0]); não mover contêiner frio no boot com handles inválidos. Blip Biblioteca: `13810:Skyrim.esm`, posição de referência [-384.5366516113281, 387.3555908203125, 0], raio150; validar layout público. Skyforge física: `1ad6e:Skyrim.esm`; pertence à autoridade da profissão, sem menu Guilds.

## Ponte Ghostshelf

- id: "drawbridge"
- name: "Ponte elevadiça"
- defaultRaised: false
- worldOrCell: "3c:Skyrim.esm"
- raised: "95939a:EnemyModsGhostshelfKeep.esp"
- lowered: "9593d6:EnemyModsGhostshelfKeep.esp"
- controls: ["96da62:EnemyModsGhostshelfKeep.esp","96da63:EnemyModsGhostshelfKeep.esp"]
- maxDistance: 220

## Sedes da Irmandade

| Sede | Célula interna | Ativador externo | Porta externa | Porta interna | Pergunta / resposta |
|---|---|---|---|---|---|
| falkreath | ad5a1:Skyrim.esm | 2b83b:Skyrim.esm | 25c00:Skyrim.esm | 25bff:Skyrim.esm | Qual é a música da vida? / Silêncio, meu irmão. |
| dawnstar | 193ee:Skyrim.esm | 19517:Skyrim.esm | 1951a:Skyrim.esm | 19518:Skyrim.esm | Qual é a maior ilusão da vida? / Inocência, meu irmão. |

Essas duas portas externas são clientOnly na configuração: não exigir MpObjectReference inexistente. A autoridade de destino/tranca continua no servidor. Sarcófagos:

- mother-falkreath: 50fe4:Skyrim.esm, ad5a1:Skyrim.esm, [-290.34356689453125,290.8983459472656,-641.1626586914062].
- mother-dawnstar: 92e62:Skyrim.esm, 193ee:Skyrim.esm, [2680.7802734375,3830.9580078125,5337.47119140625].

## Inventário completo de passagens cadastradas

Tabela agrupa os dois lados por passagem. Bases e XTEL correspondentes estão nos JSONs de configuração. Referências duplicadas entre passagem/serviço devem ser conciliadas antes de instalar, não sobrescritas por último handler.

### college-doors

68 passagens, 86 referências cadastradas.

| Passagem | Área/nome | Referências |
|---|---|---|
| college-0c6a2ba414f7a4 | Aposentos do Arquimago / Aposentos do Arquimago ↔ Arcanaeum | `109680:Skyrim.esm`, `10967f:Skyrim.esm` |
| college-5dde99cc127b61 | Aposentos do Arquimago / Aposentos do Arquimago ↔ Exterior do Colégio | `109686:Skyrim.esm`, `107f02:Skyrim.esm` |
| college-18246d09edd67f | Aposentos do Arquimago / Aposentos do Arquimago ↔ Exterior do Colégio · acesso 2 | `109685:Skyrim.esm`, `107f03:Skyrim.esm` |
| college-b0795d2edd967c | Aposentos do Arquimago / Aposentos do Arquimago ↔ Salão dos Elementos | `cc821:Skyrim.esm`, `cc81c:Skyrim.esm` |
| college-0fd19f67bc4dce | Aposentos do Arquimago / Porta interna 01 · Aposentos do Arquimago | `1189e7:JK's College of Winterhold.esp` |
| college-029ec8ab224785 | Arcanaeum / Arcanaeum ↔ Exterior do Colégio | `109684:Skyrim.esm`, `107f00:Skyrim.esm` |
| college-703fe47bfea667 | Arcanaeum / Arcanaeum ↔ Exterior do Colégio · acesso 2 | `109683:Skyrim.esm`, `107f01:Skyrim.esm` |
| college-cef5beea10df3b | Entrada do Colégio / Portão principal do Colégio | `37a7d:Skyrim.esm` |
| college-d3342937c6cc38 | Exterior do Colégio / Portão externo 1 · duas folhas | `42aae:JK's College of Winterhold.esp`, `42ab1:JK's College of Winterhold.esp` |
| college-670ed831039d1c | Exterior do Colégio / Portão externo 2 · duas folhas | `42a88:JK's College of Winterhold.esp`, `42a8c:JK's College of Winterhold.esp` |
| college-a9479a604b90fb | Midden / Grade 02 · Midden | `b2108:Skyrim.esm` |
| college-bbd2453a10d575 | Midden / Grade 04 · Midden | `6cd90:Skyrim.esm` |
| college-d4fd975a7eda55 | Midden / Grade 05 · Midden | `eaaa6:JK's College of Winterhold.esp` |
| college-4efb3165710bc8 | Midden / Grade 06 · Midden | `eaacd:JK's College of Winterhold.esp` |
| college-6e1d727ec363ce | Midden / Grade 07 · Midden | `eaacb:JK's College of Winterhold.esp` |
| college-204d14397681c8 | Midden / Grade 08 · Midden | `e598e:JK's College of Winterhold.esp` |
| college-c7b35359159ba9 | Midden / Grade 09 · Midden | `d13f2:JK's College of Winterhold.esp` |
| college-9388dfb0a393f6 | Midden / Grade 10 · Midden | `11dc07:JK's College of Winterhold.esp` |
| college-4ec5bf8f620e65 | Midden / Midden ↔ Exterior do Colégio | `55da5:Skyrim.esm`, `58244:Skyrim.esm` |
| college-12cade630e226f | Midden / Midden ↔ Midden Sombrio | `afc36:Skyrim.esm`, `afc2f:Skyrim.esm` |
| college-bc2600a9c3d7be | Midden / Midden ↔ Salão do Semblante | `d13c8:JK's College of Winterhold.esp`, `c717c:JK's College of Winterhold.esp` |
| college-45ced189d27c04 | Midden / Porta interna 01 · Midden | `2bce5:Skyrim.esm` |
| college-3b33be22764bc0 | Midden / Porta interna 03 · Midden | `b2118:Skyrim.esm` |
| college-5811376917c2a3 | Midden Sombrio / Midden Sombrio ↔ Exterior do Colégio | `aebac:Skyrim.esm`, `58245:Skyrim.esm` |
| college-f55fd210fc441e | Midden Sombrio / Porta interna 01 · Midden Sombrio | `7284d:Skyrim.esm` |
| college-ea39f487573746 | Midden Sombrio / Porta interna 02 · Midden Sombrio | `cf040:Skyrim.esm` |
| college-e429ecc72e0d42 | Salão da Conquista / Porta interna 01 · Salão da Conquista | `84ec3:JK's College of Winterhold.esp` |
| college-5667f500a13b32 | Salão da Conquista / Porta interna 02 · Salão da Conquista | `75a7d:JK's College of Winterhold.esp` |
| college-6ef51076f5ec99 | Salão da Conquista / Porta interna 03 · Salão da Conquista | `832ac:Skyrim.esm` |
| college-18c800e97cffc6 | Salão da Conquista / Porta interna 04 · Salão da Conquista | `831f9:Skyrim.esm` |
| college-7348c417a3ae77 | Salão da Conquista / Porta interna 05 · Salão da Conquista | `831f1:Skyrim.esm` |
| college-6ba8a194eaef67 | Salão da Conquista / Porta interna 06 · Salão da Conquista | `4ccfa:JK's College of Winterhold.esp` |
| college-699bdfb71f26ac | Salão da Conquista / Porta interna 07 · Salão da Conquista | `4ccf8:JK's College of Winterhold.esp` |
| college-d83d8cf4adc840 | Salão da Conquista / Porta interna 08 · Salão da Conquista | `831fc:Skyrim.esm` |
| college-79c7a55a010223 | Salão da Conquista / Porta interna 09 · Salão da Conquista | `83200:Skyrim.esm` |
| college-4d41e70226a6b2 | Salão da Conquista / Porta interna 10 · Salão da Conquista | `831f2:Skyrim.esm` |
| college-dfa4eb808bb6d6 | Salão da Conquista / Porta interna 11 · Salão da Conquista | `831fb:Skyrim.esm` |
| college-3e4fa25286f7d8 | Salão da Conquista / Porta interna 12 · Salão da Conquista | `831f8:Skyrim.esm` |
| college-17c69f57829f13 | Salão da Conquista / Porta interna 13 · Salão da Conquista | `47bb2:JK's College of Winterhold.esp` |
| college-daefbcabc04a52 | Salão da Conquista / Porta interna 14 · Salão da Conquista | `831fa:Skyrim.esm` |
| college-b306b90522cbdc | Salão da Conquista / Porta interna 15 · Salão da Conquista | `51e35:JK's College of Winterhold.esp` |
| college-1c151a73349f45 | Salão da Conquista / Porta interna 16 · Salão da Conquista | `51e36:JK's College of Winterhold.esp` |
| college-0a5fa4bd0dcb5f | Salão da Conquista / Salão da Conquista ↔ Exterior do Colégio | `cc81b:Skyrim.esm`, `177f1:Skyrim.esm` |
| college-491e9873e57c95 | Salão da Conquista / Salão da Conquista ↔ Exterior do Colégio · acesso 2 | `83197:Skyrim.esm`, `83929:Skyrim.esm` |
| college-2f918a962d3301 | Salão do Semblante / Alçapão 05 · Salão do Semblante | `2bce6:Skyrim.esm` |
| college-d8b3a18d7b22a0 | Salão do Semblante / Porta interna 01 · Salão do Semblante | `7ac61:JK's College of Winterhold.esp` |
| college-16c5d51bbee913 | Salão do Semblante / Porta interna 02 · Salão do Semblante | `7ac6b:JK's College of Winterhold.esp` |
| college-3dd8e3f86ea013 | Salão do Semblante / Porta interna 03 · Salão do Semblante | `7ac6e:JK's College of Winterhold.esp` |
| college-6a889f767ac101 | Salão do Semblante / Porta interna 04 · Salão do Semblante | `61498:JK's College of Winterhold.esp` |
| college-159946aadb4453 | Salão do Semblante / Porta interna 06 · Salão do Semblante | `6149e:JK's College of Winterhold.esp` |
| college-67952553027ae8 | Salão do Semblante / Porta interna 07 · Salão do Semblante | `6149b:JK's College of Winterhold.esp` |
| college-f9b5f2f3c5227e | Salão do Semblante / Porta interna 08 · Salão do Semblante | `6149d:JK's College of Winterhold.esp` |
| college-e05001a812af53 | Salão do Semblante / Porta interna 09 · Salão do Semblante | `6149f:JK's College of Winterhold.esp` |
| college-f8c14dfbdd6951 | Salão do Semblante / Porta interna 10 · Salão do Semblante | `614da:JK's College of Winterhold.esp` |
| college-ee39d17b8c4c88 | Salão do Semblante / Porta interna 11 · Salão do Semblante | `614db:JK's College of Winterhold.esp` |
| college-0a6facae62118e | Salão do Semblante / Porta interna 12 · Salão do Semblante | `614dd:JK's College of Winterhold.esp` |
| college-8188a4eb396acf | Salão do Semblante / Porta interna 13 · Salão do Semblante | `614dc:JK's College of Winterhold.esp` |
| college-71c3fcfd43a5f9 | Salão do Semblante / Porta interna 14 · Salão do Semblante | `6b801:JK's College of Winterhold.esp` |
| college-c8906ff9462da6 | Salão do Semblante / Porta interna 15 · Salão do Semblante | `6b7ff:JK's College of Winterhold.esp` |
| college-09b69fe3a71549 | Salão do Semblante / Porta interna 16 · Salão do Semblante | `6b800:JK's College of Winterhold.esp` |
| college-67a63a7833f896 | Salão do Semblante / Porta interna 17 · Salão do Semblante | `6b7fc:JK's College of Winterhold.esp` |
| college-aef9db0c147762 | Salão do Semblante / Porta interna 18 · Salão do Semblante | `6b7fe:JK's College of Winterhold.esp` |
| college-5a786b6326d0d7 | Salão do Semblante / Porta interna 19 · Salão do Semblante | `6b7fd:JK's College of Winterhold.esp` |
| college-8e445f3bb36af3 | Salão do Semblante / Salão do Semblante ↔ Exterior do Colégio | `175ed:Skyrim.esm`, `177f3:Skyrim.esm` |
| college-7c16ecacf527eb | Salão do Semblante / Salão do Semblante ↔ Exterior do Colégio · acesso 2 | `83199:Skyrim.esm`, `8392e:Skyrim.esm` |
| college-5475993ca1413c | Salão dos Elementos / Portão 01 · Salão dos Elementos | `27d1e:Skyrim.esm` |
| college-f281e22b13ad10 | Salão dos Elementos / Salão dos Elementos ↔ Arcanaeum | `175dd:Skyrim.esm`, `46bec:Skyrim.esm` |
| college-311ffb0f03d77d | Salão dos Elementos / Salão dos Elementos ↔ Exterior do Colégio | `175ef:Skyrim.esm`, `177f9:Skyrim.esm` |

### alchemy-hall

13 passagens, 16 referências cadastradas.

| Passagem | Área/nome | Referências |
|---|---|---|
| passage-01 | Salão e aposentos / Entrada 1 | `88e06c:EnemyModsGhostshelfKeep.esp`, `959431:EnemyModsGhostshelfKeep.esp` |
| passage-02 | Salão e aposentos / Alçapão do laboratório | `879bfc:EnemyModsGhostshelfKeep.esp`, `92b786:EnemyModsGhostshelfKeep.esp` |
| passage-03 | Salão e aposentos / Entrada 3 | `874aec:EnemyModsGhostshelfKeep.esp`, `959430:EnemyModsGhostshelfKeep.esp` |
| passage-04 | Salão e aposentos / Porta 4 | `8e446f:EnemyModsGhostshelfKeep.esp` |
| passage-05 | Salão e aposentos / Porta 5 | `879bfa:EnemyModsGhostshelfKeep.esp` |
| passage-06 | Salão e aposentos / Porta 6 | `8e446e:EnemyModsGhostshelfKeep.esp` |
| passage-07 | Salão e aposentos / Porta 7 | `879bf9:EnemyModsGhostshelfKeep.esp` |
| passage-08 | Salão e aposentos / Porta 8 | `8e4470:EnemyModsGhostshelfKeep.esp` |
| passage-09 | Laboratório inferior / Passagem do laboratório | `93088d:EnemyModsGhostshelfKeep.esp` |
| passage-10 | Laboratório inferior / Porta 10 | `949ffd:EnemyModsGhostshelfKeep.esp` |
| passage-11 | Pátio exterior / Portão do pátio | `95936e:EnemyModsGhostshelfKeep.esp` |
| passage-12 | Pátio exterior / Porta 12 | `9593f7:EnemyModsGhostshelfKeep.esp` |
| passage-13 | Pátio exterior / Porta 13 | `95939d:EnemyModsGhostshelfKeep.esp` |

### companions-hall

13 passagens, 18 referências cadastradas.

| Passagem | Área/nome | Referências |
|---|---|---|
| companions-01 | Aposentos de Jorrvaskr / Passagem 1 | `794e4:Skyrim.esm`, `77fa2:Skyrim.esm` |
| companions-02 | Aposentos de Jorrvaskr / Porta interna 2 | `a3f6b:Skyrim.esm` |
| companions-03 | Aposentos de Jorrvaskr / Porta interna 3 | `a3f6a:Skyrim.esm` |
| companions-04 | Aposentos de Jorrvaskr / Porta interna 4 | `a3f69:Skyrim.esm` |
| companions-05 | Aposentos de Jorrvaskr / Porta interna 5 | `a3f68:Skyrim.esm` |
| companions-06 | Aposentos de Jorrvaskr / Porta interna 6 | `ce666:Skyrim.esm` |
| companions-07 | Aposentos de Jorrvaskr / Porta interna 7 | `ce667:Skyrim.esm` |
| companions-08 | Aposentos de Jorrvaskr / Porta interna 8 | `d2594:Skyrim.esm` |
| companions-09 | Salão de Jorrvaskr / Porta interna 9 | `a3f67:Skyrim.esm` |
| companions-10 | Salão de Jorrvaskr / Passagem 10 | `165d9:Skyrim.esm`, `41248:Skyrim.esm` |
| companions-11 | Salão de Jorrvaskr / Passagem 11 | `75d6b:Skyrim.esm`, `4816b:Skyrim.esm` |
| companions-12 | Salão de Jorrvaskr / Passagem 12 | `75d6c:Skyrim.esm`, `4816a:Skyrim.esm` |
| companions-13 | Salão de Jorrvaskr / Passagem 13 | `75d7f:Skyrim.esm`, `1a702:Skyrim.esm` |

### brotherhood-hall

18 passagens, 21 referências cadastradas.

| Passagem | Área/nome | Referências |
|---|---|---|
| brotherhood-01 | Dawnstar / Porta interna 1 | `92a7a:Skyrim.esm` |
| brotherhood-02 | Dawnstar / Passagem 2 | `19518:Skyrim.esm`, `1951a:Skyrim.esm` (clientOnly) |
| brotherhood-03 | Dawnstar / Porta interna 3 | `919cf:Skyrim.esm` |
| brotherhood-04 | Dawnstar / Passagem 4 | `5e0d7:Skyrim.esm`, `84b2d:Skyrim.esm` |
| brotherhood-05 | Dawnstar / Porta interna 5 | `88847:Skyrim.esm` |
| brotherhood-06 | Dawnstar / Porta interna 6 | `919c7:Skyrim.esm` |
| brotherhood-07 | Dawnstar / Porta interna 7 | `92e7c:Skyrim.esm` |
| brotherhood-08 | Dawnstar / Porta interna 8 | `751e1:Skyrim.esm` |
| brotherhood-09 | Dawnstar / Porta interna 9 | `751e3:Skyrim.esm` |
| brotherhood-10 | Dawnstar / Porta interna 10 | `84ade:Skyrim.esm` |
| brotherhood-11 | Falkreath / Porta interna 11 | `80e17:Skyrim.esm` |
| brotherhood-12 | Falkreath / Passagem 12 | `25bff:Skyrim.esm`, `25c00:Skyrim.esm` (clientOnly) |
| brotherhood-13 | Falkreath / Porta interna 13 | `b2a2d:Skyrim.esm` |
| brotherhood-14 | Falkreath / Porta interna 14 | `7df2f:Skyrim.esm` |
| brotherhood-15 | Falkreath / Porta interna 15 | `650f8:Skyrim.esm` |
| brotherhood-16 | Falkreath / Porta interna 16 | `63a50:Skyrim.esm` |
| brotherhood-17 | Falkreath / Porta interna 17 | `63a4f:Skyrim.esm` |
| brotherhood-18 | Falkreath / Porta interna 18 | `25bfe:Skyrim.esm` |

## Levantamento ainda obrigatório no público

Portal interno em cada sede; nove pontos externos seguros; esfera exata de evocação e duração/offset; entradas/atalhos/cofre/porta/ponto central dos Ladrões; bancada de gazuas; três pontos de pagamento externo; conversão metros/unidades; APIs de crime e transportes. Esses recursos não receberam IDs fictícios nesta entrega. Usar catálogo aprovado e marcar UNRESOLVED até ensaio, com feature desligada.
