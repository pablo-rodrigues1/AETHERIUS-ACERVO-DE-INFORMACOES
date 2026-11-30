---
titulo: Estado auditado e decisões que prevalecem
tipo: guia
status: ativo
responsaveis: [Melekyy, kdu]
atualizado: 2026-11-30
tags: [guildas, skymp, continuidade]
relacionados: [../README.md]
---

# Estado auditado e decisões que prevalecem

## Resumo

Parte da entrega H1 de 30/11 para continuidade no Aetherius público. Distingue requisitos, código disponível, decisões técnicas propostas e integrações ainda pendentes.


## Fotografia de 30/11/2026

| Parte | Evidência | Situação |
|---|---|---|
| Privado | pacote 1.3.0 / apresentação R32, instalação registrada em 24/11 | Consultado sem modificar nem iniciar o servidor principal/Skyrim |
| Candidato entregue | pacote 1.4.0 / H1 | Retira Forja própria, mantém ponte de autorização e acrescenta regras de referência |
| Quatro guildas | `config/guilds.json`: Magos, Alquimistas, Companions, Irmandade | Código presente; Ladrões ainda não integra esse cadastro ativo |
| R32 nativa histórica | quatro bots; 296 ativações, 37 referências nativas + duas entradas ocultas tratadas no cliente | Relatório de 24/11 aprovado; não equivale a humanos nem revalida automaticamente H1 |
| Carga conjunta histórica | cópia isolada de oito serviços, reconexão e baú físico depositar/reabrir/retirar; originais preservados | Relatório de 24/11 aprovado; arquivo histórico chama-se `r31-full-startup-sandbox.json`, mas inclui ensaio R32 |
| Forja antiga | 12 receitas testadas na R32 | Prova histórica de um protótipo agora retirado; **não é a integração de profissões** |
| Material novo | consulta ao addon real, 30/11, sem mundo de jogadores | Papel, carvão, ouro, minério, gazua, crânio, ingredientes e adaga existem; tabela no mapa técnico |
| H1 automatizada | resultado em `VALIDATION.json` do ZIP e relatório de testes | Conferir números do pacote; não confundir com ensaio nativo histórico |
| Público | sem instalação ou duas sessões humanas nesta entrega | Homologação pendente |

O código instalado no privado continua diferente do candidato. A auditoria detectou diferenças nos módulos `compatibility`, `forge`, `index`, `ui` e o novo `extension-rules`; não houve aplicação silenciosa desses arquivos ao privado. O dev deve migrar deliberadamente a versão que for testar.

Limite técnico já presente nos rascunhos: até 2.000 caracteres por página validada, sem teto fixo de quantidade de páginas no modelo. “Páginas infinitas” é a regra de uso, não memória/pacote infinito; a integração precisa paginar e preservar esse limite de payload. O exemplo distribuído mantém o editor autoral desativado até compilar/conectar seu addon. A UI CEF existente também não representa, sozinha, uma integração Northstar pronta.

## Conciliação de pedidos antigos

| Tema | Regra final desta demanda | O que não deve voltar por engano |
|---|---|---|
| Quartos dos Magos | Sistema de quartos retirado; preservar conteúdo antigo e os dois baús mantidos | Aba, matrícula de quartos, donos e permissão especial de quarto |
| Portas dos Magos | Controle geral/individual **somente Arquimago** | Professores com painel global de portas |
| Livros comuns | Reativados para todos os atuais membros, na bancada/Biblioteca física | Livro no painel de gestão, prévia, botão Nova página |
| Magia da Biblioteca | Só bibliotecários veem classes/tomos e fabricam | Arquimago/professor ganharem catálogo por serem chefia |
| Bibliotecários | Vários; professor e bibliotecário incompatíveis; não acumulam liderança/cargos personalizados | Um único slot impedir vários nomeados |
| Companions | Sem aba Forja; profissão Ferreiro + filiação atual para receitas especiais | Fabricar só por ser membro, ou outra economia/catálogo no painel |
| Conjuração | Serviço separado; nenhuma lógica de summons no pacote | Misturar controle de criaturas nos eventos de Guildas |
| Saída | Membro comum não sai sozinho; líder o remove | Botão Sair da guilda com remoção unilateral |
| Nomeação/convite | Usuário informa ID do jogador, resolvido pelo servidor | Pedir ou confiar no profileId digitado pelo cliente |
| Títulos | Lore nos cargos fixos; cargos personalizados intocados | Renomear cargos criados por jogadores |
| Tributo | Guarda da Hold paga na porta; exato, semanal e acumulativo | Banco, coletor de Lorde ou outra cobrança debitarem o mesmo período |

## Call de 27/11 e pedido atual

A call registrada em 28/11 no acervo acrescentou Stendarr, Dawnguard, roubo de jogadores com mãos erguidas, remuneração 10/5/2 pelo depósito roubado, greve das três guildas e carroça de sanções escoltada. O pedido atual especifica em detalhe portais/ritual, cofre/lavagem, gazuas e depósito na porta.

Para evitar mudança econômica implícita: **esta implementação-alvo usa a porta como canal de pagamento e não paga recompensa por depositar roubados**. Carroça, assalto, greve, salários e recompensa por qualidade permanecem backlog explícito para decisão, sem apagar o registro da call. Se a carroça retornar, deve quitar as mesmas faturas e chaves idempotentes, nunca abrir outro ciclo de dívida.

Stendarr/Dawnguard continuam demandas registradas, mas sem novos locais/regras autorizados em detalhe nesta sessão. Preparar o padrão simples de membros/portas/baús como tarefa futura, sem afirmar existência de painéis implementados.

## Definição das decisões técnicas adotadas

Os parâmetros não definidos pelo usuário são **defaults técnicos propostos**, identificados em cada capítulo: calendário UTC de sete dias reais; primeira fatura após sete dias; quitação exata de toda dívida vencida; chamado de ritual com expiração de cinco minutos; materiais por ritual em uma unidade; adaga como ferramenta não consumida; ossos representados por farinha de ossos; portal único seletor em cada sede. O próximo dev pode parametrizá-los, documentando qualquer mudança antes da liberação. Não atribuir esses números à imagem ou à call.
