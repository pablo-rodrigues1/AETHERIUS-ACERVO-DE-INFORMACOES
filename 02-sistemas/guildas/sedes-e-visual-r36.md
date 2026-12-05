---
titulo: Sedes, identidade visual e interações nativas no privado R36
tipo: sistema
status: ativo
responsaveis: [Melekyy]
atualizado: 2026-12-05
tags: [guildas, privado, northstar, sedes]
relacionados: [../../03-decisoes/ADR-0054-paineis-propriedades-e-sedes-r36.md]
depende_de: [../northstar/README.md, ../sobrenatural/README.md]
---

# Guildas R36 — sedes e apresentação

## Resumo

Sedes, baús e entradas foram configurados no privado com acesso por filiação e liderança atuais. Os painéis receberam identidade própria e a Irmandade usa E nativo, mantendo respostas e vozes; testes passaram, mas a conferência visual no Skyrim permanece pendente.

## Escopo e preservação

Solicitação direta do dev: sedes com armazenamento coletivo e privado do líder, trancas, entrada exclusiva dos Ladrões, E nativo nos santuários e aparência própria por guilda/facção. Aplicado somente no sandbox; onze lideranças, inventários, contratos/vozes, títulos e permissões preservados. Não confere maldições, poderes, profissão ou pelagem. Fonte H1 ampliada; não confundir com o ZIP 1.6.0 de outro desenvolvedor.

## Sedes ativas

| Facção | Sede | Controle | Armazenamento |
|---|---|---|---|
| Dawnguard | Forte Dawnguard | 6 passagens / 11 referências | Coletivo atual e privado do Comandante |
| Vampiros | Castelo Volkihar, salão principal | 37 / 40 | Coletivo novo persistente e baú existente do líder |
| Stendarr | Salão dos Vigilantes | 5 / 6 | Coletivo e privado do Guardião |
| Mão de Prata | Rocha da Forca | 14 / 15 | Armário coletivo e compartimento privado do líder |

Catálogos extraídos dos registros vencedores da instalação. Não usar baús de comerciantes ou de limpeza de missões. O coletivo de Volkihar é criado uma vez, registrado e reutilizado; os recipientes existentes não foram esvaziados. Sucessão troca a autoridade, preservando o estoque. A posição do novo baú ainda precisa da conferência visual no Skyrim. O estado do Salão dos Vigilantes pode mudar com história/mods; não ativar missões/NPCs para contornar isso.

Ladrões: três pares de entrada da Cisterna, todos validados por filiação atual; não membro e expulso não entram, mesmo com tranca geral aberta. Dois registros pertencem ao atalho vanilla inicialmente inativo: continuam inativos, sem forçar missão ou habilitá-los. O cofre mantém autoridade separada de Mestre/Contrabandistas, sem saque aberto ao membro comum.

## Irmandade: E nativo

Com o adaptador nativo habilitado, pontos flutuantes de Porta Negra/Mãe Noite deixam de ser publicados. O caixão/corpo real permite a ativação nativa e a fala é enfileirada sem criar sessão CEF. A aba de conversa não é mostrada nesse modo. Permanecem: perguntas/respostas vanilla condicionadas à filiação, revalidação de proximidade/permissão, fila privada de voz PT-BR e legenda nativa apenas para líder/Ouvinte. Orador não ganha audição. Não foram alterados áudios, missões ou regras de contratos; as APIs de contratos permanecem independentes.

## Identidade visual

Preto/branco Northstar, superfície preta 73%, filetes e cantos retos, Sovngarde e SVGs próprios. Cada facção possui brasão, marca d'água e cor secundária discreta, aplicada a detalhes em vez de botões/textos principais. O dev autorizou essa exceção cromática. Layout e apresentação mudam; cargos, permissões e intenções do cliente continuam sob autoridade do servidor. TAB/SWF e binários de terceiros não foram substituídos. Fonte visual: [guia Northstar](https://github.com/pablo-rodrigues1/AetheriusUI_Northstar/blob/main/docs/DESIGN.md), que documenta [Norden UI](https://www.nexusmods.com/skyrimspecialedition/mods/166086) como referência; a página Nexus bloqueou a leitura direta nesta execução.

## Validação e instalação

199 testes da suíte completa de Guildas passaram; regressão adicional de foco Northstar e verificações dirigidas também passaram. Transporte com livros segue abaixo de 100 KiB: 102.308 bytes; CSS/comentários são compactados ao serializar, sem elevar o limite nativo. Preflight nativo validou 290 referências. Dois bots no servidor ativo confirmaram coletivo por filiação, exclusividade do líder, estoque preservado, bloqueio das entradas, fala nativa enfileirada e painel CEF fechado no caixão. Não é prova de som ouvido ou de travessia por dois humanos.

Atualização com backups, sem reiniciar servidor, trocar ESP/bundle ou instalações oficiais. Cliente estava fechado. Aceite visual no Skyrim, posição final do novo baú e homologação pública continuam pendentes. Galeria local reúne 19 capturas com dados fictícios; binários/capturas/estado privado não foram enviados ao Acervo.
