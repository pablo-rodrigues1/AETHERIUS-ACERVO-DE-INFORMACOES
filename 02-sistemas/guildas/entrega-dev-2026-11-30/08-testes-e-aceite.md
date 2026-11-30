---
titulo: Matriz de testes para liberação
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Matriz de testes para liberação

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Como registrar evidência

Para cada caso: revisão de código/config/addon, ambiente, executor, cargo real, ID sintético ou anonimizado, passos, resultado esperado/obtido, recibo/log e captura quando visual. Separar unitário, UI headless, addon/bots, carga em cópia e **dois clientes humanos**. Teste anterior de R32 não é execução atual de H1. Testes em jogo ficam com o dev/usuário; esta entrega não retomou mouse/teclado nem abriu o Skyrim.

## Permissões por papel

| Caso | Arquimago | Professor | Bibliotecário | Membro comum | Não membro |
|---|---|---|---|---|---|
| Abrir Y/consultar guilda | Sim | Sim | Sim | Sim | Sem dados da guilda |
| Gerenciar membros/cargos/funções | Sim | Não | Não | Não | Não |
| Atribuir escola | Sim | Sim | Não | Não | Não |
| Retirar escola | Sim | Não | Não | Não | Não |
| Editar cronograma | Sim | Não | Não | Não | Não |
| Trancar/destrancar Colégio | Sim | Não | Não | Não | Não |
| Abrir bancada de comuns perto do blip | Sim | Sim | Sim | Sim | Não |
| Receber classes/tomos/craft mágico | Não | Não | Sim | Não | Não |
| Fazer cópia de assinado | Não | Não | Sim | Não | Não |
| Baú do Arquimago | Sim | Não | Não | Não | Não |
| Coletivo | Sim | Sim | Sim | Sim | Não |
| Ler Registros e tesouro da guilda | Sim | Não | Não | Não | Não |
| Sair voluntariamente | Não há fluxo de membro | Não | Não | Não | N/A |

Não atribuir simultaneamente líder/professor/bibliotecário para testar uma combinação proibida. Para as outras guildas, repetir líder/formação/membro/não membro: só líder gerencia portas e baú privado; coletivo todos. Na Irmandade, só Ouvinte conversa com Mãe Noite, mas qualquer membro atual pode viajar/aceitar chamado. Ladrões: só Mestre/Contrabandista abre/retira cofre; membro deposita na porta fechada.

## Base de gestão e painel

- ID público resolvido corretamente e diferente do profile/formId; ID inválido/offline desconhecido recusado. Convite expira, aceite repetido não duplica membro. Staff sem permissão não nomeia líder.
- Cargo personalizado mantém nome/ID; nome parecido com função fixa não dá acesso. Professor e bibliotecário não acumulam cargos/liderança; professor uma cadeira.
- Seletores de aluno, escola, cargo e todos os demais permanecem abertos até escolha; abas não piscam; botões enviam token/revisão atuais após atualização.
- Y abre/fecha, Esc fecha, cursor funciona, câmera não fica presa; depois inventário, H/Casas e Grupo ainda abrem. Repetir em primeira/terceira pessoa, após morte e reconexão.
- Modelo de outro jogador não vaza, registros só ao líder, contagem de bibliotecários no cartão, cronograma no lugar correto. Mudanças de função com painel aberto revogam ação imediatamente.

## Magos e livros

- Na bancada e à distância: comuns só no blip e para todos os membros; magia só bibliotecário. Tentar `tab`, `book-grant`, pesquisa e pacote forjado como Arquimago/professor/comum não vaza tomos.
- Cada escola entrega exatamente a insígnia configurada; não sai por drop/trade/venda/baú/roubo/morte. Reentrar não duplica. Somente Arquimago desvincula, professor não; expulsão remove vínculo/insígnia sem apagar feitiços.
- Comuns: custo exato cinco papéis + carvão; fabricar dois cria duas obras separadas. Primeiro a abrir torna autor; segundo lê. Enter alterna cursor/escrita; M1/M2 e teclas nativas mudam folhas sem sobreposição. Sem Nova página/prévia/painel do livro.
- Nome e texto preservados em fechamento, trade, baú, morte e reinício; assinatura congela também para autor. Título no inventário é o da obra. Fazer cópia cobra cinco folhas + dois septins e mantém edição/autoria; só cópias iguais empilham.
- Cancelar ou perder permissão durante os três segundos não consome; lote simultâneo/nonce repetido não entrega duas vezes. Pedra e papel seguem precedência; variantes especiais não são destruídas sem regra.
- Colocar/girar livro mantém colisão e identidade; outro jogador vê/pega a mesma unidade. Reabrir/fechar repetidamente não trava câmera, digitação, movimento nem causa crash na porta/stream-out.

## Portas, ponte e baús

- Inventário de cada passagem nos dois lados; trancada recusa todos; desbloqueio permite só membros onde a sede exige. Não controlar porta de outra guilda/cidade. Packet spoof de Activate também negado.
- Ponte Ghostshelf: erguer/baixar por líder e controle permitido; outro jogador vê estado/colisão. Entrar depois/reconectar recebe o estado, sem ambas as geometrias. Trancar apenas portão preserva outras portas.
- Cada coletivo: depositar item variante, fechar, outro membro abrir/retirar, reiniciar e conferir saldo. Baú privado: líder apenas; sucessor herda estoque; antigo líder perde acesso inclusive com menu antigo.
- Mãe Noite só Ouvinte perto de cada sarcófago; 200 textos únicos por ciclo, ciclo persistente; nada de lista completa para membro. Portas Negras respostas próprias, ex-membro negado com frase antiga.

## Profissão dos Companions

- Sem aba Forja e sem receitas enviadas pelo painel de guilda.
- Ferreiro sem Companions: receita especial não aparece/não finaliza. Companion sem Ferreiro: igualmente negado. Ferreiro membro com grau/estação/materiais corretos: workflow oficial conclui.
- Expulsão/revogação de profissão no resfriamento nega entrega sem dupla cobrança. Contrato desconectado/Promise/erro falha fechado. Receitas comuns de outras profissões continuam conforme seu próprio serviço.

## Novidades: concorrência e recuperação

| Área | Cenário obrigatório | Aceite |
|---|---|---|
| L/construção | Sem grupo, perder grupo após prévia, materiais transferidos, colisão inválida | Não monta/não cobra |
| L/construção | Duplo clique/retry, queda após débito | Um conjunto, um débito; recuperação idempotente |
| Portais | Duas sedes x nove cidades ida/volta | 18 rotas verificadas, retorno correto e esfera central |
| Portais | Não membro, expulsão durante carga, destino inválido | Sem teleporte, controles restaurados |
| Ritual | Dois assassinos aceitam simultaneamente, em processos diferentes | Um vencedor durável, perdedor bloqueado |
| Ritual | Membro expulso/morto/desconectado após claim | Não chega indevidamente, chamado recuperado/cancelado |
| Ritual | 4,99/5/5,01 m; mesma coordenada em outra instância | Só audiência correta, mensagem exata e 10 s |
| Ritual | Crash antes/depois de chegada/blackout | Sem novo custo, segundo assassino ou 10 s reiniciados |
| Ladrões | Pilhas limpas/roubadas/encantadas misturadas | Marca e extra data preservados até lavagem |
| Ladrões | Comum deposita com porta fechada, sem roubados e não membro | Só primeiro caso elegível deposita, sem entrar |
| Ladrões | Dois retiram último item; cargo revogado com menu aberto | Uma retirada; revogado não retira |
| Gazuas | 4/5/10 minérios, quantidade forjada e distância | 5:1 exato, sem craft remoto |
| Tributos | 27 contas, datas, atraso 2/3 semanas, taxa nova | Dívidas independentes e preço histórico |
| Tributos | 4.999/5.000/5.001, cotação velha, dois guardas | Só total exato uma vez |
| Tesouro | Saques simultâneos/troca de líder/crash | Sem saldo negativo/duplo crédito |

## Verificação com dois clientes humanos

A executa, B observa e tenta o acesso proibido. Alternar dono/host, entrar depois do efeito, mudar interior/exterior e reconectar. Confirmar sphere no centro, duração do blackout, porto de chegada, física de livro, colisão/ponte, porta, nome de baú e inventário. Ter bots conectados prova protocolos, não animação/cursor/som nem percepção de outro humano.

Conjuração não faz parte da instalação Guilds: somente verificar ausência de regressão do serviço independente, sem reativar código arquivado. Verificar H/Casas, Grupo, Trade, inventário, morte e painéis administrativos depois de cada fase; nenhuma regressão é aceitável para “liberar o painel novo”.

## Saída do teste

Remover contas/membros/objetos sintéticos somente na homologação, manter evidências e receipts, restaurar relógio real após injeções de tempo. Nunca deixar relógio/override de Staff/test-bot em produção. Abrir aceite por capacidade com evidência e pendências; somente marcar em produção depois do rollout público observado.
