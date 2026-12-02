---
titulo: Pelagens individuais dos lobisomens - demanda tecnica
tipo: sistema
status: rascunho
fase: planejado
responsaveis: [pablo-rodrigues1, kdu]
repositorio: https://github.com/pablo-rodrigues1/Aetherius_Sobrenatural
depende_de: [../lobisomem/README.md, ../ui-core/README.md, ../painel-adm/README.md]
atualizado: 2026-12-01
tags: [sobrenatural, licantropia, pelagens, servidor, ui-core]
relacionados: [README.md, ../../03-decisoes/ADR-0049-pelagens-reservadas-dos-lobisomens.md]
---

# Demanda técnica — Pelagens individuais dos lobisomens

**Data:** 01/12/2026

**Estado:** especificação para desenvolvimento; nenhuma implementação ou teste em jogo foi feito nesta demanda.

**Documentação oficial:** https://github.com/pablo-rodrigues1/AETHERIUS-ACERVO-DE-INFORMACOES/tree/main/02-sistemas/sobrenatural/

**Escopo:** servidor, cliente, UI Sobrenatural, Painel Administrativo e assets da forma de fera.

## 1. Resultado esperado

Cada personagem licantropo escolhe uma pelagem uma única vez na tela **TAB → Sobrenatural**. A escolha fica salva no servidor por personagem e aparece na própria fera, para o dono e para os demais jogadores. Até essa escolha, a fera usa exatamente o modelo e a cor atuais do **Fluffy Apex Werewolf Replacer**. O jogador não pode mudar a pelagem por outra requisição, relog, troca de personagem, novo `grantId` ou manipulação do cliente. A staff pode atribuir ou trocar qualquer pelagem na aba Sobrenatural do Painel Adm, com auditoria.

**Reservas de roleplay:**

| Pelagem | Quem pode receber | Quem atribui | Regra |
|---|---|---|---|
| Branca | Apenas a **Primeira Besta** | Staff, pelo Painel Adm | No máximo um personagem detém a reserva global. Nenhum outro personagem pode receber Branca, mesmo se o titular estiver offline. |
| Preta, **Meia-Noite** | Personagens que ocupam a posição de **Alfa** (líder da matilha) | Staff, pelo Painel Adm | A progressão de XP nunca concede essa pelagem. Ao perder a posição de Alfa, a staff deve substituí-la pelo Painel. |
| Demais pelagens | Qualquer licantropo | Jogador na primeira escolha ou staff | O catálogo aprovado deve aparecer por completo no menu do jogador e no painel. |
| Aparência original do Apex | Licantropo ainda sem escolha | Automática | Estado transitório de apresentação; não é uma forma de obter Branca ou Meia-Noite. |

O catálogo exato das pelagens comuns ainda **não foi fornecido**. Os DEVs devem inventariar/criar as variantes, atribuir IDs estáveis e nomes em português e registrar a lista final, arquivos e hashes antes de fechar a implementação. Não inferir que uma textura existente do Apex já represente uma cor alternativa.

## 2. Base consultada em 01/12/2026

As cópias em `C:\Code\Aetherius - OFICIAL` são espelhos sem metadados Git; por isso os SHA-256 abaixo identificam os arquivos lidos. Reconfirmar integração se o usuário substituir os espelhos.

| Fonte | Evidência atual |
|---|---|
| `C:\Code\Aetherius - OFICIAL\aetherius-server-main\server\gamemode\werewolf-service.js` (`DD1EAD7FE0A270D8BCA662FEC214E4967E227CFFC8CB8460CF4FADE85A2B3916`) | `BEAST_RACE = 0xCDD84`; `beastAppearance()` usa a raça de fera e remove rosto/tints humanos (linhas 22, 40–44). `becomeBeast()` publica a aparência em `mp.set(..., 'appearance', ...)` (208–247). `finish()` restaura a aparência humana (256–270). Forma, animação e recuperação já são responsabilidade desse serviço. |
| `C:\Code\Aetherius - OFICIAL\aetherius-server-main\server\gamemode\supernatural-service.js` (`4922221ABA7DBE198D3562AB84AA2963A23BD2910B4D858380717E5235391645`) | Registro por personagem em `data/aetherius-supernatural.json`, fila serial por personagem, `revision` e `grantId` (40–81). `grant()` cria licantropia (220–229); `remove()` apaga o registro da maldição (240–254). `request(...,'choose')` só aceita Disciplina de Vampiro ou Vertente de Bruxa e valida `grantId`/`revision` (366–381). **Não há campo nem escolha de pelagem hoje.** |
| `C:\Code\Aetherius - OFICIAL\aetherius-server-main\server\gamemode\admin-panel\supernatural-admin.cjs` (`CF7558E5FED6C5070518419C6606F5CDA54EBDE22CCBA06F1D2BFDBD6F71ECF1`) | Ações administrativas autorizadas em `ACTIONS` (5); não existe ação de pelagem. O executor recebe guard de sessão, alvo e revalidação de autoridade (13–23). |
| `C:\Code\Aetherius - OFICIAL\aetherius-client-main\client\ui-core\modules\supernatural\supernatural-data.js` (`873586E20BF97EC195B50BD0E2C7BD0869CC8571A97A13EE9BFD552D9276D663`) | Os seis nomes de estágio atuais são `Iniciado`, `Ômega`, `Beta`, `Gama`, `Delta`, `Alfa` (13–20). |
| `C:\Code\Aetherius - OFICIAL\aetherius-client-main\client\ui-core\modules\supernatural\supernatural-module.js` | `safeState()` atualmente rejeita `canChoose` em lobisomem e não conhece pelagem (14–45); a tela precisa receber o novo contrato sem aceitar IDs arbitrários como autoridade. |
| MO2 `C:\modOrganizer`, perfil ativo `AETHERIUS - GRAFICO - QUALIDADE` | houseCARL confirmou `Fluffy Apex Werewolf Replacer` ativo e vencedor de `meshes/actors/WerewolfBeast/Character Assets/malebodywerewolf_1.nif` e `textures/actors/character/Apexwerewolf/Apexbody.dds`. O NIF contém formas ApexHead, ApexBody e Apexfur e referências fixas a texturas Apex. Consulta somente leitura; epoch `e2-de6ac74f4b315a6f`. O houseCARL não encontrou `Skyrim.ini` para inventariar BSAs vanilla, limite que não altera a identificação desses dois assets soltos. |

Referências de comportamento: `02-sistemas/lobisomem/README.md`, `02-sistemas/sobrenatural/funcionamento.md`, `03-decisoes/ADR-0003-codigo-prevalece-sobre-planilhas-de-design.md` e `03-decisoes/ADR-0028-sobrenatural-esp-unificado.md` no acervo. O pacote do kdu continua sendo a base da transformação; a entrega de 21/11 do Sobrenatural usa um ESPFE/pasta próprios unificados.

## 3. Contrato funcional e autoridade

1. **Identidade:** persistir por `characterId`, com vínculo ao estado atual de licantropia e `grantId` para impedir aplicação à sessão ou personagem errado. Definir migração dos personagens já existentes com `pelagem = null` (Apex original), sem escolha automática.
2. **Escolha do jogador:** habilitar somente se o servidor confirmar `curse === 'werewolf'`, nenhuma escolha anterior e `id` no catálogo público. Revalidar dentro da fila serial, com `characterId`, sessão, `grantId` e `revision`; salvar antes de confirmar à UI. Repetição idempotente do mesmo pedido não deve abrir uma troca.
3. **Persistência permanente:** a escolha comum não se perde com XP, transformação, morte, relog ou reinício. A remoção da maldição não pode virar mecanismo de reroll: preservar o histórico da escolha por `characterId` para uma eventual nova concessão. Como `remove()` apaga `db.characters[characterId]`, a escolha permanente e seu histórico devem ficar em armazenamento durável separado desse objeto, com migração e política explícita de exclusão/PD. A staff pode limpar ou trocar explicitamente, em ação auditada.
4. **Staff:** adicionar seletor **Pelagem** à aba Sobrenatural do alvo, com todas as opções comuns, Branca e Meia-Noite, além de ação explícita para restaurar a aparência Apex/estado sem escolha. A autorização administrativa, identidade do alvo, sessão e estado de licantropia devem ser validados novamente no servidor na hora da gravação; a lista renderizada no navegador não concede permissão. Registrar operador, alvo, valor anterior/novo, motivo, horário e resultado, sem expor IDs de jogadores no acervo.
5. **Branca:** reservar de forma atômica e durável para uma única `characterId`, inclusive sob duas ações simultâneas, personagens offline e reinício. A fila atual de `supernatural-service.js` serializa **por personagem** e não protege dois alvos distintos: criar lock/fila global da reserva Branca (ou transação equivalente), manter índice de titular persistido na mesma transação do estado da pelagem e verificar a unicidade na recuperação. Trocar o titular exige revogação/transferência administrativa explícita, com histórico. O painel deve mostrar que a reserva está ocupada sem revelar dados além do permitido à staff. `Primeira Besta` é uma designação de RP conferida pela staff; nome textual do personagem não é prova de elegibilidade.
6. **Meia-Noite:** só uma ação administrativa pode atribuir a pelagem a quem a staff confirmou como Alfa em RP. Não ligar a regra ao sexto estágio de XP. Revogação do cargo exige troca/revogação administrativa; avaliar integração futura com um registro de cargo se existir fonte autoritativa. Uma seleção comum anterior não bloqueia a promoção nem se perde depois da saída: guardar a pelagem comum subjacente para restaurá-la ao revogar a pelagem reservada, salvo outra decisão explícita da staff.
7. **Projeção:** o servidor decide e publica apenas um identificador de apresentação permitido para o personagem/ator, com versão de catálogo, para dono e vizinhos. Nunca enviar keyword privada, campo interno de autorização ou possibilidade de editar estado. Quem entra na área depois e quem reconecta recebem a pelagem vigente. Toda transformação, saída de forma e recuperação após falha usam a mesma seleção persistida.
8. **Falha segura:** se catálogo/asset de uma variante estiver ausente ou inválido, registrar erro e usar o Apex original sem perder a escolha salva. Não permitir que pedido do cliente de raça, textura, asset ou cor altere o registro; restringir o tratamento de `appearance` recebido do cliente para que ele não sobrescreva a forma/pelagem decidida pelo servidor.

**Limite de segurança a demonstrar:** o servidor consegue impedir a troca persistida e o visual replicado aos outros jogadores. Um cliente que substitui arquivos locais pode alterar o que só ele vê; bloquear isso depende da distribuição e verificação de integridade do launcher, não da escolha de pelagem isolada. Os DEVs devem documentar e testar esse limite, sem prometer proteção absoluta do render local.

## 4. Implementação esperada

| Camada | Entrega mínima |
|---|---|
| Assets/Skyrim | Criar variantes completas a partir do Apex, incluindo corpo, cabeça, pelos e camadas shell, com mesh/texturas próprios por opção quando necessário. O Apex original permanece disponível e inalterado. Verificar mesh, UV, shader, normal/specular, transparência, escala, animações, sexo/variação usados no pack e conflito VFS. Como o Apex atual é um replacer de caminho global, **não** sobrescrever `Apexbody.dds` ou o NIF único para selecionar a cor de um jogador: isso mudaria todos. A `appearance` atual não carrega textura por ator: demonstrar um mecanismo por ator, por exemplo raças variantes, skin/equipamento replicado ou extensão nativa equivalente. Se usar raças variantes, centralizar `isBeastRace()` e revisar todos os consumidores que comparam `BEAST_RACE` por igualdade (entrada, readback, recuperação, fim, perks/condições, outros serviços e cliente); se usar equipamento, impedir que o dono o remova ou substitua localmente para alterar a aparência replicada. Preservar Manbeast, combate, perks e animação kdu. Se novos records forem necessários, integrá-los conforme o ADR-0028, documentando FormIDs e masters. |
| Servidor | Catálogo estável; armazenamento por personagem; transação/índice da reserva Branca; validação de escolha comum; operação administrativa; publicação da aparência; recuperação e migração; logs e testes. A forma continua sob `werewolf-service.js`, com extensão localizada para resolver a variante em toda entrada/saída/reconexão. |
| Cliente e UI | Mostrar seleção apenas enquanto a escolha comum está pendente; listar todas as opções comuns com prévia fiel e texto em português; confirmação clara de permanência. Exibir pelagem atual depois da escolha. Receber snapshot do servidor e tratar erro/revisão desatualizada. O cliente aplica somente a variante publicada pelo servidor para o ator correto. |
| Painel Adm | Ação `supernatural.*` nova na aba Sobrenatural, dentro do fluxo existente de guard, autorização e auditoria. Mostrar opções comuns e reservadas, estado atual, reserva Branca e feedback de conflito. Não criar comando público de jogador para alterar pelagem. |
| Operação | Manifesto de assets e hashes, política de atualização do launcher, compatibilidade com MO2 e rollback de código/dados. Revalidar os caminhos de integração nos espelhos oficiais antes de aplicar patches. |

### 4.1 Contrato ilustrativo, a ajustar aos tipos existentes

```json
{
  "curse": "werewolf",
  "grantId": "<id da concessão vigente>",
  "revision": 42,
  "coat": { "id": "<id comum ou reservado; null antes da escolha>", "canChoose": false, "catalogVersion": 1 }
}
```

O `coat.id` é apresentação. A autoridade é o registro do servidor. O catálogo público da UI exclui `white` e `midnight_black`; o catálogo do Painel inclui ambos. A chave usada no protocolo deve ser validada, não um caminho de arquivo arbitrário. Evitar uma propriedade global de textura que faria todos os atores assumirem a mesma cor.

## 5. Novos nomes dos estágios

Renomear os seis **rótulos de progressão**, sem mudar limiares de XP, ordem de perks ou os identificadores técnicos de estágio. Proposta para os DEVs adotarem ou refinarem:

| Estágio | XP acumulada | Rótulo proposto | Rótulo atual a substituir |
|---|---:|---|---|
| 1 | 0 | Despertar | Iniciado |
| 2 | 20.000 | Instinto | Ômega |
| 3 | 60.000 | Caçada | Beta |
| 4 | 190.000 | Fera | Gama |
| 5 | 610.000 | Lua Sangrenta | Delta |
| 6 | 2.000.000 | Avatar de Hircine | Alfa |

Os nomes tratam da evolução da maldição, não de hierarquia da matilha. Atualizar `supernatural-data.js`, ícones/descrições acessíveis, textos do painel, notificações, guias da staff e documentos que mostrem os nomes. **Não** renomear perks ou poderes `Howl of Rage`/`Hircine's Rage` nem condicionar suas concessões à posição Alfa. O estágio 6 pode pertencer a qualquer licantropo; a pelagem Meia-Noite depende exclusivamente do cargo de RP.

## 6. Casos de teste e aceite

| Caso | Resultado exigido |
|---|---|
| Novo licantropo, sem escolha, transforma e é observado por outro cliente | Ambos veem o Apex original; o menu oferece todas as opções comuns e nenhuma reservada. |
| Escolha comum confirmada, seguida de nova requisição, relog, reinício, morte e nova transformação | A mesma pelagem aparece para dono, vizinhos e observador tardio; o segundo pedido é recusado sem mudar o registro. |
| Cliente envia ID reservado, ID desconhecido, `grantId`/`revision` antigos, ou falsifica aparência | Registro, reserva e visual visto pelos demais não mudam; resposta de erro clara e log. |
| Staff atribui Branca a um alvo e tenta atribuí-la a outro, em paralelo e com o primeiro offline | Apenas um titular persiste; a outra operação falha com conflito auditado. Transferência explícita libera o antigo titular. |
| Staff atribui/revoga Meia-Noite | Só o painel autorizado altera; o menu nunca oferece; a pelagem comum anterior volta após revogação, se não houver troca administrativa. |
| Personagem troca de ator/sessão durante solicitação, remove e recebe licantropia novamente | Nenhuma escrita atinge o personagem errado; a escolha permanente anterior permanece salvo override da staff. |
| Forma forçada, voluntária, botão, saída, queda do servidor durante transformação e recuperação | Todos os caminhos aplicam a mesma pelagem e restauram a aparência humana sem resíduos. |
| Dois lobisomens de cores distintas simultâneos, incluindo Primeira Besta e Alfa | Cada observador vê a variante correta em cada ator; nenhum arquivo global troca a cor dos dois. |
| XP atravessa seis estágios | Os novos nomes aparecem; valores, bônus, perks e poderes conservam o comportamento anterior. |

Executar testes de domínio/serialização e integração do painel, build de cliente/servidor e prova em jogo com **ao menos dois clientes**, observador tardio e perfis MO2 de destino. Relatar resultados, logs relevantes, hashes e limites. Sem esses testes, marcar a entrega como candidata, não homologada.

## 7. Pacote final obrigatório

Após desenvolvimento, revisão independente e testes, entregar pasta `Entrega_Pelagens_Lobisomem_DD-MM-AAAA/` (a data real da entrega), autossuficiente:

```text
Entrega_Pelagens_Lobisomem_DD-MM-AAAA/
├── LEIA-ME_INTEGRACAO.md
├── docs/                  # arquitetura, contrato, catálogo, decisões, revisão, testes e rollback
├── servidor/              # código completo novo e patches/diffs sobre a base identificada
├── cliente/               # código/UI completos e patches/diffs
├── painel-adm/            # código da aba/ações e patches/diffs
├── mod/                   # ESP/ESL se necessário, meshes, texturas e demais assets necessários
└── manifest.md            # versões, dependências, caminhos, hashes e ordem de instalação
```

O guia deve explicar ponto a ponto como aplicar no oficial sem editar o pacote original do kdu nem perder mudanças posteriores dos espelhos, como atualizar launcher/perfis, como migrar dados existentes, validar em jogo e reverter código, assets e dados. Incluir toda dependência necessária, licença/permissão de cada asset e os modelos originais modificados autorizados pelo dev. Não usar saída gerada de DynDOLOD/Synthesis/Pandora como fonte de patch. O pacote deve funcionar sem depender de caminhos temporários do laboratório.

## 8. Documentação e revisão

- Registrar início, decisões, mudanças de contrato, catálogo/IDs, implementação, resultados de testes, revisão cruzada e entrega no acervo: `02-sistemas/sobrenatural/`, diário, quadro de status, ADRs e CHANGELOG quando couber. Commits diretos em `main` conforme `REGRAS.md` §10.
- Cada proposta e implementação deve passar por **outro modelo**, com revisão honesta e evidência para achados. Documentar revisor, versão revisada, achados aceitos/rejeitados, correções e aprovação final.
- Investigações de bugs descobertos devem ganhar `Sobrenatural/docs/investigacoes/INVESTIGACAO_<DD-MM>_<tema>.md`.
- Se faltar acesso de escrita ao acervo, guardar os `.md` prontos no pacote e avisar o dev imediatamente.

### 8.1 Revisão cruzada desta demanda

- **Autor:** Codex (01/12/2026), versão inicial do documento local e cópia no acervo.
- **Tentativa:** Gemini 4 Neon High via Orca não emitiu parecer por cota individual; despacho encerrado sem revisão.
- **Revisor efetivo:** Claude Opus 5.5 Low via Orca, despacho `ctx_7389d4502fcc`. Parecer: **aprovada a direção geral, com dois achados médios e um baixo**. Conferiu as referências de `werewolf-service.js`, `supernatural-service.js` e `supernatural-admin.cjs`.
- **Médio 1, aceito:** a fila serial atual é por personagem; duas concessões de Branca para alvos diferentes precisam de lock/fila global ou transação, índice persistido e checagem de unicidade. Acrescentado em §3.5.
- **Médio 2, aceito:** `appearance` não oferece textura por ator; se a solução usar raças variantes, checks de `BEAST_RACE` podem falhar. Acrescentadas prova do mecanismo por ator e auditoria de todos os consumidores em §4.
- **Baixo, aceito:** `remove()` apaga o registro atual; a escolha permanente precisa de armazenamento separado. Especificado em §3.3.
- **Versão final após revisão:** esta edição incorpora os três achados. Trata-se de validação da especificação, sem teste de código ou jogo.

## 9. Pontos a fechar pelos DEVs

1. Catálogo final das pelagens comuns, nomes, prévias e mapeamento de cada variante para mesh/texturas. Branca e Meia-Noite devem ser totalmente branca/preta na leitura em jogo, sob as condições de iluminação usadas no servidor.
2. Mecanismo de projeção **por ator** que preserve o comportamento da raça `0xCDD84` e a replicação do SkyMP; provar com dois lobisomens de cores diferentes antes de fechar a arquitetura de assets.
3. Fonte administrativa da condição de RP Primeira Besta/Alfa e procedimento de transferência/revogação, sem confiar em nome de personagem ou estágio.
4. Política de exclusão definitiva de personagem/PD e tratamento do histórico da escolha; política de integridade dos assets distribuídos pelo launcher.
