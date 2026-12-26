---
titulo: Diário do Launcher Aetherius Roleplay
tipo: historico
status: ativo
responsaveis: [Sol]
atualizado: 2026-12-26
tags: [diario]
relacionados: [README.md]
---

# Diário do Launcher Aetherius Roleplay

## 2026-12-26 — v0.56.0 no ar (Claude Opus 5.6)

- Servidor `b0f2f2b`, cliente `62547b2`, cinco mods e manifesto de segurança com 394 hashes.
- **Mods:** Refino FX 1.0.0 e Arrow Sync 1.0.0 (novos), Northstar UI 1.1.7, Roda de Animações 2.4.0 e Sobrenatural 1.2.1.
- **Índice do R2:** o launcher 1.0.9 baixa só do R2 e o índice usa o formato 2. O `migrar.py` foi ajustado para gravar esse formato.
- **No ar:** servidor oficial trocado e índice publicado, com 616 mods e todos os arquivos conferidos.
- **Próximo passo:** teste da staff pelo launcher.

## 2026-12-24, publicação (Claude Opus 5.6)

- **No ar:** launcher 1.0.8, cliente v0.55.0 e 614 mods no índice do R2.
- O 1.0.8 saiu sem a credencial de reserva do GitHub. Se o R2 cair, os downloads param até ele voltar.
- **Próximo passo:** launcher 1.0.9 com domínio próprio no R2 antes de abrir ao público, porque o endereço atual limita acessos.

## 2026-12-24, noite (Claude Opus 5.6) — Quarentena e Creation Club no 1.0.8

- **Quarentena:** um arquivo em uso interrompia a conferência inteira. Agora um clique move todos, e o que ficar aparece com o motivo.
- **Creation Club:** só dez arquivos ficam na pasta Data (`_ResourcePack`, Fish, AdvDSGS, Curios e SurvivalMode). Os outros vão para `AetheriusLauncherBackups`, sem apagar. O NecroArts saiu da lista permitida, porque vem de um mod do pacote.
- **Testes:** `tsc` e 38 testes Rust passam. Publicado como 1.0.8 em 24/12/2026.

## Resumo

Registro cronológico do desenvolvimento.

## 2026-12-24 (Claude Opus 5.6) — Mudança gráfica preparada para o oficial, sem publicar

- **Decisão do diretor:** o ENB no Qualidade, a geração de quadros e a luz corrigida no Performance vão para o oficial na mesma atualização das próximas correções de bugs.
- **Pronto:** 13 pacotes de mods, perfis do Mod Organizer, manifesto de segurança e código do launcher 1.0.8.
- **Saem do pacote:** Open Shaders, Dynamic Cubemaps, os dois Display Tweaks, Auto Resolution, o preset antigo do Rudy e os recursos do Vagabond.
- **Ordem de carregamento:** não muda, e nenhum ESP foi alterado.
- **Falta:** compilar o launcher com o token de distribuição da equipe e publicar. O servidor precisa receber o mesmo manifesto de segurança.
- **Validação:** 38 testes do launcher passaram, e todas as DLLs dos pacotes estão no manifesto.
- **Em aberto:** conferir em jogo o tom da neve de dia no Performance.

## 2026-12-24 (Claude Opus 5.6) — Geração de quadros nos dois perfis, em teste local

- **Pedido do diretor:** ter a geração de quadros também no Performance, sem ENB, com o mesmo botão do launcher.
- **Feito, sem publicar:** DLL própria com AMD FSR 3.1, sem menus. O launcher liga a do ENB no Qualidade e a nossa no Performance, conforme o perfil do jogador.
- **Por que uma DLL própria:** o mod pronto que testamos funcionou, mas o jogo travou ou fechou quando usado junto com o Native Mesh Light Flicker Fix.
- **Requisitos:** placa com DirectX 12 e monitor de 120 Hz ou mais. Usa o TAA do jogo, ligado automaticamente.
- **Validação:** fora do jogo, 61 quadros reais viraram 122 mostrados, com a interface intacta.
- **Teste em jogo (01:05): pausado.** O jogo fechou ao entrar no mundo e a DLL não chegou a gerar quadros. O relatório aponta os scripts do jogo (Papyrus) e é igual ao de uma queda de 26/11, anterior a esta DLL e ao mod de luz. Por isso, o conflito entre os dois mods deixou de ser conclusão e voltou a ser hipótese.
- **Corrigido (09:05):** a DLL lia a câmera de um lugar errado e por isso não gerava. Em 4 entradas automáticas no mundo, com o mod de luz ligado, foram 61 quadros reais e cerca de 122 mostrados, sem queda.
- **Em aberto:** a queda nos scripts do jogo é intermitente e ainda não tem causa conhecida.
- **Neve estourada no Performance:** o Obsidian Weathers usa um sol mais forte que o do Skyrim original, e sem o ENB a neve virava branco puro. A nossa DLL de FPS agora reduz essa força só no Performance, sem mudar ESP. Falta o diretor aprovar o tom.
- **Próximo:** teste do diretor jogando de verdade.
- **Licença:** o código deriva de projetos GPL-3.0. Ao distribuir a DLL, o código-fonte dela precisa ser publicado.

## 2026-12-23 (Claude Opus 5.6) — ENB no Qualidade e novas opções, em teste local

- **Decisão do diretor:** por desempenho, o perfil Qualidade troca o Open Shaders pelo ENB. O Performance fica sem os dois.
- **Feito, sem publicar:** o launcher põe as DLLs do ENB na pasta do jogo só no Qualidade e as retira no Performance. As três configurações do Skyrim recebem os ajustes exigidos pelo ENB no Qualidade e voltam aos valores anteriores no Performance.
- **Opções novas em Configurações:** resolução, janela ou janela em tela cheia, geração de quadros (só no Qualidade), câmera (Aetherius, Page ou Vagabond) e campo de visão do mundo e das mãos, ambos com padrão 90.
- **Motivo da resolução no launcher:** o Display Tweaks deslocava os nomes dos jogadores em resoluções irregulares e saiu do pacote.
- **Decisões do diretor:** sem EVLaS e sem Water for ENB; limite de 61 FPS nos dois perfis (pelo ENB no Qualidade e por uma DLL própria no Performance); sem as faixas pretas de cinema; câmeras na ordem Aetherius (padrão), Page e Vagabond.
- **Suavização da imagem:** AMD FSR 3.1 por padrão no Qualidade, com nitidez 0,5. O jogador pode trocar para NVIDIA DLAA ou TAA e ajustar a nitidez.
- **Abertura do jogo:** o launcher voltava ao login após 3 minutos, mesmo com o Skyrim carregando. Agora acompanha o processo do jogo e só volta ao login quando ele fecha. Se o jogo não abrir, avisa e mantém a conta.
- **Janela de login:** passou de 380 × 420 para 380 × 520, sem barra de rolagem, mesmo com mensagem de erro.
- **Mod novo nos dois perfis, em teste local:** Native Mesh Light Flicker Fix 1.8, contra luzes que piscam em cenas com muitas fontes de luz.
- **Removido:** o botão Apagar ShaderCache, que era do Community Shaders.
- **Validação:** testes automáticos e ida e volta entre perfis com cópias dos arquivos reais. Falta o teste em jogo.
- **Próximo:** teste do diretor. Depois, manifesto de segurança, perfis oficiais e nova versão do launcher.

## 2026-12-20 — Implantação da v0.54.0 (Codex)

- G1 distribuído com os dois perfis. A transição de J6 aceita 14 hashes antigos. L1 §10 especifica a retirada de resíduos. L2 documenta problemas de foco da janela, sem publicar alteração do launcher.
- Próximo passo — Implementar limpeza reversível, testar atualização interrompida e retirar a permissão temporária antes da próxima versão.
- [Registro da versão](../gameplay-core/README.md#versão-0540)

## 2026-12-07 (Sol) — Tela de abertura do Skyrim

- **Feito:** tela de carregamento Northstar com o rodapé compartilhado, logotipo a 42% da altura, pulso dourado e indicador de progresso indeterminado.
- **Decisão:** escurecer o fundo igual a Configurações e manter a imagem estática durante a abertura. O tema em vídeo usa o pôster integrado.
- **Validação:** no WebView2 em 1280 × 720, o fluxo de teste confirmou música pausada e retorno ao login com game-window-ready. Os comandos nativos de execução e janela em primeiro plano permanecem como estavam.

## 2026-12-07 (Sol) — Integração futura do status

- **Decisão do responsável pelo servidor:** o launcher não consulta o status. O cabeçalho e a altura da linha permanecem, com conteúdo vazio até a integração.
- **Feito:** removida a consulta pública e sua permissão de rede. ServerStatus expõe as props opcionais de estado e jogadores. A configuração ativa do tema aponta para a coroa em vídeo.
- **Validação:** captura nativa em 1280 × 720 com vídeo ativo. A linha fica vazia e com a mesma altura nas duas telas. Nenhuma consulta de status ocorreu no ensaio.
- **Próximo:** o responsável pelo servidor fornecerá os dados ao componente.

## 2026-12-07 (Sol) — Configurações Northstar

- **Início:** adaptação da tela de configurações para a grade do launcher, preservando navegação, preferências e manutenção.
- **Entrega:** preferências em duas colunas com seletores retos, interruptores monocromáticos e rolagem escura. O tema usa véu de 76% e vinheta apenas em Configurações. As capturas nativas registram topo, fim e a prévia de acessibilidade em 1280 × 720.
- **Validação:** respostas de teste do Tauri confirmaram perfil, INIs, voz, física, acessibilidade, remapeamento de atalhos e cancelamento da confirmação de manutenção.

## 2026-12-07 (Sol) — Validação visual

- **Feito:** login compacto nativo em 380 × 420 e transição para 1280 × 720 verificados. Temas estático e animado checados no WebView2 em 1280 × 720, com testes adicionais em 1600 × 900 e 1920 × 1080. A música toca em loop só após login, e o vídeo externo roda mudo em loop.
- **Ajuste final:** sombra de leitura limitada aos textos do centro e do painel de instalação. As capturas estáticas antes e depois confirmaram que a mudança ficou nas duas regiões solicitadas.
- **Próximo:** homologar o ambiente autenticado e a inicialização do Skyrim.
- **Bloqueios:** não foi identificada uma entrada Aetherius na listagem pública SkyMP durante o teste. Login e instalação usaram respostas de teste nas capturas.

## 2026-12-07 (Sol) — Janela e som

- **Feito:** implementado login compacto e mudo com janela sem moldura. A autenticação abre a tela de campanha de 1280 × 720.
- **Decisões:** [ADR-0067](../../03-decisoes/ADR-0067-tema-e-janela-do-launcher.md).
- **Próximo:** registrar evidências das duas variantes na janela Tauri.

## 2026-12-07 (Sol)

- **Feito:** iniciada a reformulação visual na cópia local isolada.
- **Decisões:** arquivos locais junto ao executável, com fallback integrado e escopo de acesso limitado às mídias validadas.
- **Próximo:** validar o pacote nativo, a faixa de áudio e as variantes estática e animada.
- **Bloqueios:** a listagem pública SkyMP respondeu sem uma entrada Aetherius. A interface indica indisponibilidade e aguarda confirmação da fonte operacional.
