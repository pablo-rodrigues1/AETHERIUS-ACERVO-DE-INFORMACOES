---
titulo: Estandartes e tema compartilhado R40
tipo: referencia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-12-05
tags: [casas, guildas, ui, estandartes, privado]
relacionados: [replicacao-publica-r40.md, ../../03-decisoes/ADR-0056-estandartes-e-identidade-r40.md]
---

# Estandartes e tema compartilhado R40

## Situação real

Tema, editor e brasões aplicados por atualização suportada no laboratório privado. O cliente confirmou a revisão 40 e a folha compartilhada carregada. Inventário, filiações políticas, filiações anteriores às guildas, saldos e arquivos protegidos foram comparados antes/depois. Jogo e servidor não foram reiniciados. Thalmors é a décima segunda facção de gestão, acrescentada sem substituir as onze anteriores.

**A integração física 3D ainda não está concluída.** Mastro no terreno e estandarte nas costas permanecem desabilitados: falta implementar e homologar o renderizador nativo, os recursos NIF/XML e a entrega dos desenhos aos clientes. Ter `hdtSMP64.dll` instalado não libera esses botões. Não há prova visual com dois clientes humanos nem homologação pública desta revisão.

## Orientação visual vigente

Esta orientação substitui as quinas retas anteriores: painéis pretos com 70% de opacidade, cantos de 16 pixels e contorno branco com 7,5% de opacidade. Controles têm cantos de 8 pixels. Sem filtro de desfoque pesado. Não se aplica opacidade ao texto ou ao painel inteiro, para conservar a legibilidade. A cor fica principalmente nos tecidos dos estandartes; os menus mantêm branco/preto/cinza Northstar.

O tema cobre as interfaces próprias de Casas, Lordes, bancos, guildas, propriedades, ofertas de compra, Social, Roubo, Morte, Construção, mural e escrita do bilhete. Inventário, TAB, livro, baú e diálogo nativos continuam nos recursos próprios do jogo. Não foi trocado o SWF nativo desses menus para acrescentar arredondamento.

## Brasões e padrões

- Casas Maiores: emblema reconhecível da capital/hold por padrão. As nove identidades seguem a referência visual fornecida, isoladas do tecido, limpas e vetoriais.
- Casas Menores: símbolo de povoado uniforme e estandarte com tecido inicialmente preto e sem brasão, com a borda nórdica comum. O símbolo do povoado não obriga desenhar um brasão no tecido preto.
- Guildas: Mão Negra para a Irmandade, olho do Colégio para Magos, identidade de Companions conforme a referência, marca dos Ladrões, motivos de Dawnguard/Stendarr e Volkihar. As ordens sem emblema próprio definido usam desenhos autorais coerentes.
- Coleção do editor: **73 símbolos das três imagens fornecidas** (25 brasões, 33 runas e 15 símbolos), com 20 cores. São 83 escolhas contando nove Holds e sem brasão. A coleção autoral anterior foi retirada das escolhas. IDs retirados já salvos são apresentados sem emblema até a próxima gravação, preservando os demais fatores.
- Entrega visual local: SVG e PNG transparente de 2048 × 2048, em quatro variantes: original, branca, preta e dourada. Esses PNGs de revisão não são texturas a transmitir em cada atualização do jogo.
- Referência indicada pelo solicitante: [Brasões Skyrim em HD](https://chatgpt.com/share/6b144054-6cd4-83e8-951a-7c5a2832aa8a). Trata-se de referência visual; o chat também distingue recriações de fãs de imagens do jogo. A R40 limpa/recria as silhuetas sem alterar as permissões.

## Editor dentro de Rei e Lorde

Clique no estandarte do cabeçalho para abrir o editor dentro do próprio painel. Apenas Rei/Lorde e Mão podem salvar. Membros visualizam/usam o estandarte; cargo criado, Responsável da Moeda ou Juramentado não concede edição do desenho por si só. Os vínculos e o limite de 20 integrantes continuam valendo.

| Fator | Escolhas |
|---|---:|
| Formato do tecido | 24 |
| Cores predefinidas | 20, além do seletor de cor |
| Brasão | 83, incluindo sem brasão |
| Divisão do campo | 24 |
| Borda | 24 |
| Mastro/acabamento | 24 |
| Ponteira | 24 |

Há prévia ao vivo, voltar, restaurar padrão e salvar. Atualizações do relógio não apagam o rascunho. O servidor valida campos, cores hexadecimais, escolhas e revisão; não recebe SVG, caminho de arquivo, URL ou material arbitrário enviado pelo jogador. Duas gravações sobre a mesma revisão não se sobrepõem silenciosamente. O estandarte pertence à Casa e persiste na sucessão da liderança. Alteração, uso e posicionamento têm descrições previstas em Registros.

## Construção e uso físico

Montar acampamento entrega o controle ao editor de Construção existente. Exige vínculo atual com a Casa, personagem disponível e painel aberto. Uma edição já iniciada não é descartada automaticamente.

O contrato do uso físico, já validado em testes de serviço/transporte, prevê um mastro reutilizável por Casa, posicionado apenas pelo Rei/Lorde; um estandarte de costas por membro da Casa; retirada do vínculo ao sair. Mão edita o desenho, mas não recebe posicionamento de mastro no chão por isso. Guardas continuam separados da Casa, salvo a exceção existente do Juramentado.

Essas são as regras de integração; a renderização com física ainda não foi instalada. As duas imagens 3D da galeria estão marcadas como conceitos pendentes, sem serem apresentadas como capturas do Skyrim.

## Limites e sincronização

Desenho com versão e revisão, hash estável de 24 caracteres hexadecimais e coordenadas validadas no servidor. Alterações de estado são enviadas por diferença. Não há envio de vértices, ossos ou quadros de tecido. A física deverá rodar em cada cliente, usando a base FSMP dos cabelos/capas.

Orçamento definido para o adaptador: distância próxima de 2.800 unidades, máximo global de oito tecidos físicos visíveis, até 20 ossos de tecido e textura de 512 pixels por desenho. São limites de projeto, não medições de um renderizador já entregue. O mastro abre uma sessão de 120 segundos; confirmação verifica token, líder atual, revisão, mundo, terreno e distância de até 3.000 unidades tanto da origem quanto do personagem. Aceita apenas mastro vertical e contato com o terreno dentro de oito unidades. O token não pode ser reaplicado.

## Evidências e limites

- Casas: 215 testes aprovados, incluindo nove novos cenários de estandarte/integração.
- Guildas: 213 testes aprovados; Construção: 136 aprovados.
- Navegador: sete fatores, permissões de líder/Mão/membro, rascunho preservado, salvar na demonstração e larguras de 1600, 1280, 800 e 520 pixels.
- Galeria: 100 imagens individuais, sem erro de página ou captura na execução registrada. Dados fictícios e diagramas são identificados.
- Cliente privado: revisão 40, 83 opções e cantos de 16 pixels confirmados pelo próprio CEF. Casas bloqueou movimento ao abrir e restaurou ao fechar. O painel Thalmor mostrou 12 seletores, título, liderança, tecido e brasão correto no cliente real. Isso não substitui aceite visual humano ou dois clientes.
- Não foram criados atores de QA sobre o personagem humano nem alterados os inventários para testar aparência.
- Pendente: NIF/XML, renderizador e distribuição de desenhos 3D, testes de vento/movimento, entrar/sair de área, reconexão e dois clientes humanos. Não habilitar o público com base apenas nos testes unitários.

Veja o [passo a passo de replicação](replicacao-publica-r40.md).

## Atualizações finais de símbolos e Thalmors

Lobisomens, Mão de Prata e Vigilantes de Stendarr usam os brasões individuais enviados pelo solicitante. Bruxas usa a última runa enviada em 05/12, substituindo a referência lunar anterior. Fundo transparente; símbolos brancos no painel e variantes pretas para exportação. Todos os estandartes de Casas recebem o ornamento nórdico fornecido, acompanhado da cor de borda escolhida.

Thalmors: Primeiro Emissário, Justiciários nomeados e Agentes Thalmor; convites com aceite, membros, cargos personalizados, descrição e registros. A liderança gerencia e nomeia; Justiciar e cargo personalizado não concedem liderança. A filiação não concede poderes sobrenaturais. Cofre pessoal desativado; controle físico da Embaixada não foi acrescentado neste pedido de painel. A Staff usa o adaptador genérico de Guildas existente, com o identificador `thalmor` e vínculo `MembroThalmor`.

## Molduras nórdicas finais

Os painéis próprios usam cantoneiras entrelaçadas, faixas de runas, contorno com interrupções discretas e marcas distintas para Rei, Lorde, banco, propriedade e cada facção. Desenhos vetoriais novos seguem as referências de bordas enviadas; não usam fotografias nem marcas de banco de imagens como textura. Mantidos preto translúcido, cantos de 16 pixels e cores secundárias discretas. O ornamento dos painéis é separado da borda dos estandartes.

Uma camada decorativa por painel, sem captura de mouse/teclado, sem botões, foco ou ações do servidor. Observador único por documento agrupa mudanças e evita duplicações; versões compactas cobrem caixas menores e HUD próprios. Não altera janelas SWF nativas. Dez identidades foram verificadas em teste de navegador com cliques, três larguras e 20 reaplicações sem duplicação; o cliente real confirmou a moldura em Casas e restauração do movimento.
